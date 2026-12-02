"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";
import { useOrganizationStore } from "@/stores/organization-store";
import { Sidebar } from "@/components/layout/sidebar";
import { PageLoading } from "@/components/ui/loading";
import { authService } from "@/services/auth.service";
import type { AuthUser, OrganizationOptions } from "@/types/auth";

const subscribeHydration = (notify: () => void) =>
  useAuthStore.persist?.onFinishHydration(notify) ?? (() => {});
const getHydrationSnapshot = () => useAuthStore.persist?.hasHydrated() ?? true;

const orgTabClaims = new Map<string, Promise<void>>();

function claimOrgTab(storageKey: string): Promise<void> {
  const existingClaim = orgTabClaims.get(storageKey);
  if (existingClaim) return existingClaim;
  const ownerKey = `${storageKey}:tab`;
  const previousId = sessionStorage.getItem(ownerKey);
  let copiedFromOpener = false;
  try {
    copiedFromOpener = !!previousId && window.opener?.sessionStorage.getItem(ownerKey) === previousId;
  } catch {
    // The opener can be on a different origin.
  }
  if (copiedFromOpener) sessionStorage.removeItem(storageKey);
  const tabId = !copiedFromOpener && previousId ? previousId : crypto.randomUUID();
  sessionStorage.setItem(ownerKey, tabId);
  if (!navigator.locks) return Promise.resolve();

  const claimPromise = new Promise<void>((resolve, reject) => {
    const claim = (id: string, copied: boolean) => {
      navigator.locks.request(id, { ifAvailable: true }, (lock) => {
        if (!lock) {
          claim(crypto.randomUUID(), true);
          return;
        }

        sessionStorage.setItem(ownerKey, id);
        if (copied) sessionStorage.removeItem(storageKey);
        resolve();
        // A layout remount in the same document still owns this tab.
        return new Promise<void>((release) => window.addEventListener("pagehide", () => release(), { once: true }));
      }).catch(reject);
    };
    claim(tabId, false);
  }).catch((error) => {
    orgTabClaims.delete(storageKey);
    throw error;
  });
  orgTabClaims.set(storageKey, claimPromise);
  return claimPromise;
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, user } = useAuthStore();
  const router = useRouter();
  const hydrated = useSyncExternalStore(
    subscribeHydration, getHydrationSnapshot, () => false,
  );

  useEffect(() => {
    if (hydrated && !isAuthenticated) {
      document.cookie =
        "auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
      router.replace("/login");
    }
  }, [hydrated, isAuthenticated, router]);

  if (!hydrated || !isAuthenticated) {
    return <PageLoading />;
  }

  if (user?.tenantId) {
    return <TenantDashboard key={`${user.id}:${user.tenantId}`} user={user}>{children}</TenantDashboard>;
  }

  return <DashboardShell>{children}</DashboardShell>;
}

function TenantDashboard({ user, children }: { user: AuthUser; children: React.ReactNode }) {
  const { activeOrgId, setActiveOrgId, revision } = useOrganizationStore();
  const storageKey = `active-org:${user.id}:${user.tenantId}`;
  const [options, setOptions] = useState<OrganizationOptions | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [tabReady, setTabReady] = useState(false);

  useEffect(() => {
    const scope = new AbortController();
    claimOrgTab(storageKey).then(() => {
      if (!scope.signal.aborted) setTabReady(true);
    }).catch(() => {
      if (!scope.signal.aborted) setFailed(true);
    });
    return () => scope.abort();
  }, [attempt, storageKey]);

  useEffect(() => {
    if (!tabReady) return;
    let cancelled = false;
    authService.organizations().then((result) => {
      if (cancelled) return;
      const saved = sessionStorage.getItem(storageKey);
      const fallback = user.isTenantAdmin ? null :
        (result.defaultOrgId ?? localStorage.getItem(storageKey));
      const candidate = saved ?? fallback;
      const selected = result.organizations.some((org) => org.id === candidate) ? candidate : null;
      sessionStorage.setItem(storageKey, selected ?? "");
      setActiveOrgId(selected);
      setOptions(result);
    }).catch(() => {
      if (!cancelled) setFailed(true);
    });
    return () => { cancelled = true; };
  }, [attempt, revision, setActiveOrgId, storageKey, tabReady, user.isTenantAdmin]);

  if (failed) {
    return <DashboardShell>
      <p role="alert" className="mb-3 text-chalk">Could not load organizations.</p>
      <button className="text-gold" onClick={() => { setFailed(false); setAttempt(attempt + 1); }}>
        Try again
      </button>
    </DashboardShell>;
  }
  if (!options) return <PageLoading />;

  function selectOrganization(orgId: string | null) {
    sessionStorage.setItem(storageKey, orgId ?? "");
    setActiveOrgId(orgId);
  }

  const [onlyOrganization] = options.organizations;
  const orgSwitcher = options.organizations.length >= 2 ? (
    <label className="mb-5 flex items-center justify-end gap-3 text-sm text-chalk">
      Organization
      <select
        aria-label="Organization"
        className="max-w-64 border border-rim bg-surface px-3 py-2"
        value={activeOrgId ?? ""}
        onChange={(event) => selectOrganization(event.target.value || null)}
      >
        <option value="">Tenant workspace</option>
        {options.organizations.map((org) => (
          <option key={org.id} value={org.id}>{"  ".repeat(org.level)}{org.name}</option>
        ))}
      </select>
    </label>
  ) : onlyOrganization ? (
    <div className="mb-5 flex justify-end">
      <button type="button" className="border border-rim bg-surface px-3 py-2 text-sm text-chalk"
        onClick={() => selectOrganization(activeOrgId ? null : onlyOrganization.id)}>
        {activeOrgId ? "Open tenant workspace" : `Open ${onlyOrganization.name}`}
      </button>
    </div>
  ) : null;

  return <DashboardShell navigation={orgSwitcher}>
    <div key={activeOrgId ?? "tenant"}>{children}</div>
  </DashboardShell>;
}

function DashboardShell({ children, navigation }: {
  children: React.ReactNode;
  navigation?: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-void">
      <Sidebar />
      <main className="flex-1 px-10 py-8 overflow-auto animate-fade-in">
        {navigation}
        {children}
      </main>
    </div>
  );
}
