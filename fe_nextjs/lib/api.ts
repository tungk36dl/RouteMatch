import axios from "axios";
import { AUTH_STORAGE_KEY, useAuthStore } from "@/stores/auth-store";
import { useOrganizationStore } from "@/stores/organization-store";
import type { ApiResponse } from "@/types/api";
import type { AuthTokens } from "@/types/auth";

declare module "axios" {
  interface AxiosRequestConfig {
    skipOrgScope?: boolean;
    requestScope?: { userId?: string; tenantId?: string | null; orgId: string | null; sessionKey: string | null };
    _retry?: boolean;
  }
}

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: { "Content-Type": "application/json" },
});

function isTokenEndpoint(url?: string) {
  return url === "/api/auth/login" || url === "/api/auth/refresh";
}

api.interceptors.request.use((config) => {
  if (isTokenEndpoint(config.url)) return config;

  const { accessToken, user, sessionKey } = useAuthStore.getState();
  const { activeOrgId } = useOrganizationStore.getState();
  const orgId = user?.tenantId && !config.skipOrgScope && !config.url?.startsWith("/api/auth/")
    ? activeOrgId : null;
  const previousScope = config.requestScope;
  if (previousScope &&
      (previousScope.userId !== user?.id || previousScope.tenantId !== user?.tenantId ||
       previousScope.orgId !== orgId || previousScope.sessionKey !== sessionKey)) {
    throw new axios.CanceledError("The request scope changed");
  }
  config.requestScope = { userId: user?.id, tenantId: user?.tenantId, orgId, sessionKey };
  if (accessToken) config.headers.set("Authorization", `Bearer ${accessToken}`);
  if (orgId) config.headers.set("X-Org-Id", orgId);
  return config;
});

type BrowserSession = { sessionKey: string | null; accessToken: string | null; refreshToken: string | null };

function readSharedSession(): BrowserSession | undefined {
  try {
    const serialized = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!serialized) return undefined;
    const state: Partial<BrowserSession> = JSON.parse(serialized).state;
    return {
      sessionKey: state.sessionKey ?? null,
      accessToken: state.accessToken ?? null,
      refreshToken: state.refreshToken ?? null,
    };
  } catch {
    return undefined;
  }
}

let refreshInFlight: { sessionKey: string | null; promise: Promise<void> } | undefined;

function refreshSession(sessionKey: string | null, rejectedAuthorization: unknown) {
  const refresh = async () => {
    const current = useAuthStore.getState();
    if (current.sessionKey !== sessionKey || !current.accessToken || !current.refreshToken)
      throw new axios.CanceledError("The session changed");

    const shared = readSharedSession();
    if (shared && shared.sessionKey !== sessionKey)
      throw new axios.CanceledError("The session changed in another tab");

    // A request in this tab or another tab may already have rotated the token.
    if (sessionKey && shared?.accessToken && shared.refreshToken &&
        shared.refreshToken !== current.refreshToken) {
      current.setTokens(shared.accessToken, shared.refreshToken);
      return;
    }
    if (rejectedAuthorization !== `Bearer ${current.accessToken}`) return;

    try {
      const { data } = await api.post<ApiResponse<AuthTokens>>("/api/auth/refresh", {
        accessToken: current.accessToken,
        refreshToken: current.refreshToken,
      });
      const latest = readSharedSession();
      if (useAuthStore.getState().sessionKey !== sessionKey || (latest && latest.sessionKey !== sessionKey))
        throw new axios.CanceledError("The session changed");

      current.setTokens(data.data.accessToken, data.data.refreshToken);
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        const latest = readSharedSession();
        if (useAuthStore.getState().sessionKey === sessionKey && (!latest || latest.sessionKey === sessionKey)) {
          if (sessionKey && latest?.accessToken && latest.refreshToken && latest.refreshToken !== current.refreshToken) {
            current.setTokens(latest.accessToken, latest.refreshToken);
            return;
          }
          current.logout();
        }
      }
      throw error;
    }
  };

  if (refreshInFlight?.sessionKey === sessionKey) return refreshInFlight.promise;
  const refreshWithLock = async () => {
    if (typeof navigator !== "undefined" && navigator.locks)
      await navigator.locks.request("projectcore-token-refresh", refresh);
    else
      await refresh();
  };
  const promise = refreshWithLock().finally(() => {
    if (refreshInFlight?.promise === promise) refreshInFlight = undefined;
  });
  refreshInFlight = { sessionKey, promise };
  return promise;
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const request = error.config;
    if (error.response?.status !== 401 || !request || isTokenEndpoint(request.url) ||
        request._retry || !request.requestScope) throw error;

    request._retry = true;
    await refreshSession(request.requestScope.sessionKey, request.headers?.get("Authorization"));
    return api(request);
  },
);

export default api;
