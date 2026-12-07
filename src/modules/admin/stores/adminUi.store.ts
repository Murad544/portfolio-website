import { create } from "zustand";

export type AdminTab =
  | "profile"
  | "projects"
  | "experience"
  | "eduSkills"
  | "osConfig"
  | "inboxSecurity";

export interface IAdminUiState {
  activeTab: AdminTab;
  authenticated: boolean;
  usingDefaultPassword: boolean;
  setActiveTab: (tab: AdminTab) => void;
  setAuthState: (authenticated: boolean, usingDefaultPassword?: boolean) => void;
  reset: () => void;
}

export const useAdminUiStore = create<IAdminUiState>()((set) => ({
  activeTab: "profile",
  authenticated: false,
  usingDefaultPassword: false,
  setActiveTab: (activeTab) => set({ activeTab }),
  setAuthState: (authenticated, usingDefaultPassword = false) =>
    set({ authenticated, usingDefaultPassword }),
  reset: () =>
    set({
      activeTab: "profile",
      authenticated: false,
      usingDefaultPassword: false,
    }),
}));
