"use client";

import { Check, Copy, ExternalLink, FolderOpen, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { RetroIcon, Win98Button } from "@/shared/components";
import { ProjectCard } from "../../components/ProjectCard";
import { usePortfolioData } from "../../hooks/usePortfolioData";
import {
  usePortfolioUiStore,
  type ProjectFilter,
} from "../../stores/portfolioUi.store";
import { projectsWindowStyles } from "./projects-window.styles";

const FILTERS: ProjectFilter[] = [
  "All",
  "Featured",
  "Creative",
  "Web",
  "Enterprise",
  "Mobile",
];

export function ProjectsWindow() {
  const { portfolio } = usePortfolioData();
  const projectFilter = usePortfolioUiStore((s) => s.projectFilter);
  const selectedProjectId = usePortfolioUiStore((s) => s.selectedProjectId);
  const searchQuery = usePortfolioUiStore((s) => s.searchQuery);
  const setProjectFilter = usePortfolioUiStore((s) => s.setProjectFilter);
  const setSelectedProjectId = usePortfolioUiStore(
    (s) => s.setSelectedProjectId,
  );
  const setSearchQuery = usePortfolioUiStore((s) => s.setSearchQuery);

  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return portfolio.projects.filter((proj) => {
      const matchesFilter =
        projectFilter === "All"
          ? true
          : projectFilter === "Featured"
            ? proj.featured
            : proj.category === projectFilter;
      if (!matchesFilter) return false;
      if (!q) return true;
      return (
        proj.name.toLowerCase().includes(q) ||
        proj.shortDescription.toLowerCase().includes(q) ||
        proj.techStack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [portfolio.projects, projectFilter, searchQuery]);

  const activeProject = useMemo(() => {
    return (
      filteredProjects.find((p) => p.id === selectedProjectId) ||
      filteredProjects[0] ||
      portfolio.projects[0] ||
      null
    );
  }, [filteredProjects, portfolio.projects, selectedProjectId]);

  const handleCopy = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      setTimeout(() => setCopiedUrl(null), 1600);
    } catch {
      // Clipboard might be unavailable in restricted contexts
    }
  };

  return (
    <div className={projectsWindowStyles.root}>
      <div className={projectsWindowStyles.toolbar}>
        <div className={projectsWindowStyles.addressBar}>
          <FolderOpen className="w-3.5 h-3.5 text-[#854d0e] shrink-0" />
          <span className="truncate">
            C:\MURAD\Projects\{projectFilter}
            {activeProject ? `\\${activeProject.slug}` : ""}
          </span>
        </div>
        <div className="relative flex items-center w-full sm:w-auto">
          <Search className="w-3.5 h-3.5 text-[#555] absolute left-2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter projects..."
            aria-label="Filter projects"
            className={`${projectsWindowStyles.searchInput} pl-7`}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1 shrink-0">
        {FILTERS.map((filter) => (
          <Win98Button
            key={filter}
            size="sm"
            active={projectFilter === filter}
            onClick={() => setProjectFilter(filter)}
          >
            {filter}
          </Win98Button>
        ))}
      </div>

      <div className={projectsWindowStyles.splitPane}>
        <div className={projectsWindowStyles.listPane}>
          {filteredProjects.length === 0 ? (
            <div className="p-4 text-center text-xs text-[#555]">
              No matching projects in C:\Projects.
            </div>
          ) : (
            filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                selected={activeProject?.id === project.id}
                onSelect={(p) => setSelectedProjectId(p.id)}
              />
            ))
          )}
        </div>

        <div className={projectsWindowStyles.detailPane}>
          {activeProject ? (
            <>
              <div className="flex items-start justify-between gap-3 border-b border-[#d4d0c8] pb-3">
                <div className="flex items-start gap-2.5 min-w-0">
                  <RetroIcon name={activeProject.icon} size={36} />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-[#000080]">
                        {activeProject.name}
                      </h3>
                      {activeProject.featured && (
                        <span className="px-1.5 py-0.5 text-[10px] font-mono-retro bg-amber-600 text-white">
                          FEATURED
                        </span>
                      )}
                      <span className="px-1.5 py-0.5 text-[10px] font-mono-retro bg-emerald-700 text-white">
                        {activeProject.status}
                      </span>
                    </div>
                    <div className="text-xs text-[#333] mt-0.5">
                      {activeProject.role} · {activeProject.year} ·{" "}
                      {activeProject.category}
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-[#1a1a1a]">
                {activeProject.description}
              </p>

              <div>
                <div className="text-[11px] font-bold uppercase text-[#000080] font-mono-retro mb-1.5">
                  Architecture & Highlights
                </div>
                <ul className="list-disc pl-4 space-y-1 text-xs text-[#222]">
                  {activeProject.highlights.map((item, idx) => (
                    <li key={`${activeProject.id}-hl-${idx}`}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="text-[11px] font-bold uppercase text-[#000080] font-mono-retro mb-1.5">
                  Tech Stack
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[11px] font-mono-retro bg-[#e4e2dc] border border-[#808080]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="win98-raised-sm p-2.5 bg-[#e6e4de] flex flex-col gap-2 mt-auto">
                <div className="text-[11px] font-bold font-mono-retro text-[#222]">
                  Deployment Endpoints
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={activeProject.url}
                    target="_blank"
                    rel="noreferrer"
                    className="win98-btn px-3 py-1 text-xs font-bold inline-flex items-center gap-1.5 text-[#000080]"
                  >
                    Launch Primary ↗
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <Win98Button
                    size="sm"
                    onClick={() => handleCopy(activeProject.url)}
                  >
                    {copiedUrl === activeProject.url ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-700" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" /> Copy URL
                      </>
                    )}
                  </Win98Button>
                </div>
                <div className="text-[11px] font-mono-retro text-[#333] break-all">
                  Primary: {activeProject.url}
                </div>

                {activeProject.fallbackUrl && (
                  <div className="pt-1 border-t border-[#bdb9b0] flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-mono-retro text-[#333] break-all">
                      Workers Preview: {activeProject.fallbackUrl}
                    </span>
                    <a
                      href={activeProject.fallbackUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="win98-btn px-2 py-0.5 text-[11px] inline-flex items-center gap-1"
                    >
                      Open Workers ↗
                    </a>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="text-xs text-[#555]">Select a project to inspect.</div>
          )}
        </div>
      </div>

      <div className={projectsWindowStyles.statusBar}>
        <span>
          {filteredProjects.length} object(s) · {portfolio.projects.filter((p) => p.featured).length} featured
        </span>
        <span className="text-[#444]">Double-click links to launch</span>
      </div>
    </div>
  );
}
