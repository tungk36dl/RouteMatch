import { create } from "zustand";

interface OrganizationState {
  activeOrgId: string | null;
  revision: number;
  setActiveOrgId: (id: string | null) => void;
  invalidateOrganizations: () => void;
}

export const useOrganizationStore = create<OrganizationState>((set) => ({
  activeOrgId: null,
  revision: 0,
  setActiveOrgId: (activeOrgId) => set({ activeOrgId }),
  invalidateOrganizations: () => set((state) => ({ revision: state.revision + 1 })),
}));
