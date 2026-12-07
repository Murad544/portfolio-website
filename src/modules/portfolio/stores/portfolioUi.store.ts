import { create } from "zustand";
import type { ProjectCategory } from "@/shared/types";

export type AboutTab = "general" | "experience" | "education" | "skills";
export type ProjectFilter = "All" | "Featured" | ProjectCategory;

export interface IPortfolioUiState {
  aboutTab: AboutTab;
  projectFilter: ProjectFilter;
  selectedProjectId: string | null;
  searchQuery: string;
  setAboutTab: (tab: AboutTab) => void;
  setProjectFilter: (filter: ProjectFilter) => void;
  setSelectedProjectId: (id: string | null) => void;
  setSearchQuery: (query: string) => void;
  reset: () => void;
}

const INITIAL_STATE = {
  aboutTab: "general" as AboutTab,
  projectFilter: "All" as ProjectFilter,
  selectedProjectId: "proj-brick-world" as string | null,
  searchQuery: "",
};

export const usePortfolioUiStore = create<IPortfolioUiState>()((set) => ({
  ...INITIAL_STATE,
  setAboutTab: (aboutTab) => set({ aboutTab }),
  setProjectFilter: (projectFilter) => set({ projectFilter }),
  setSelectedProjectId: (selectedProjectId) => set({ selectedProjectId }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  reset: () => set({ ...INITIAL_STATE }),
}));
