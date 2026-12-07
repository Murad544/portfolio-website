import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { Win98Button } from "@/shared/components";
import type {
  IProjectItem,
  ProjectCategory,
  ProjectStatus,
} from "@/shared/types";
import { adminSectionStyles } from "./adminSections.styles";

export interface IProjectsSectionProps {
  projects: IProjectItem[];
  onChange: (next: IProjectItem[]) => void;
}

const CATEGORIES: ProjectCategory[] = ["Creative", "Web", "Enterprise", "Mobile"];
const STATUSES: ProjectStatus[] = ["LIVE", "IN PROGRESS", "ARCHIVED"];
const ICONS = ["brick", "sparkles", "bank", "globe", "smartphone", "truck", "folder"];

export function ProjectsSection({ projects, onChange }: IProjectsSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(projects[0]?.id || "");
  const active = projects.find((p) => p.id === selectedId) || projects[0] || null;

  const updateProject = (id: string, patch: Partial<IProjectItem>) => {
    onChange(projects.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  const addProject = () => {
    const id = `proj-${Date.now()}`;
    const created: IProjectItem = {
      id,
      slug: `new-project-${projects.length + 1}`,
      name: "New Project",
      url: "https://murad-dev.com",
      fallbackUrl: "",
      category: "Web",
      status: "LIVE",
      featured: false,
      year: "2026",
      role: "Full-Stack Engineer",
      shortDescription: "Short project summary.",
      description: "Detailed description of the project architecture and impact.",
      techStack: ["React", "TypeScript"],
      highlights: ["Key milestone or architectural highlight"],
      icon: "globe",
      accentColor: "#000080",
    };
    onChange([created, ...projects]);
    setSelectedId(id);
  };

  const removeProject = (id: string) => {
    const filtered = projects.filter((p) => p.id !== id);
    onChange(filtered);
    if (selectedId === id) {
      setSelectedId(filtered[0]?.id || "");
    }
  };

  const moveProject = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= projects.length) return;
    const copy = [...projects];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    onChange(copy);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
      <div className="lg:col-span-5 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#000080] font-mono-retro">
            Projects ({projects.length})
          </span>
          <Win98Button size="sm" primary onClick={addProject}>
            <Plus className="w-3 h-3" /> Add Project
          </Win98Button>
        </div>

        <div className="win98-sunken bg-white p-1.5 flex flex-col gap-1 max-h-[380px] overflow-y-auto win98-scroll">
          {projects.map((p, idx) => (
            <div
              key={p.id}
              className={`p-2 border text-xs flex items-center justify-between gap-2 cursor-pointer ${
                active?.id === p.id
                  ? "bg-[#000080] text-white border-[#000080]"
                  : "bg-[#f3f1ec] text-black border-[#b5b5b5] hover:bg-[#e8e5dd]"
              }`}
              onClick={() => setSelectedId(p.id)}
            >
              <div className="min-w-0">
                <div className="font-bold truncate">
                  {p.featured ? "★ " : ""}
                  {p.name}
                </div>
                <div className="text-[10px] opacity-80 truncate">{p.url}</div>
              </div>
              <div
                className="flex items-center gap-0.5 shrink-0"
                onClick={(e) => e.stopPropagation()}
              >
                <Win98Button
                  size="sm"
                  onClick={() => moveProject(idx, -1)}
                  disabled={idx === 0}
                  aria-label="Move project up"
                >
                  <ArrowUp className="w-3 h-3" />
                </Win98Button>
                <Win98Button
                  size="sm"
                  onClick={() => moveProject(idx, 1)}
                  disabled={idx === projects.length - 1}
                  aria-label="Move project down"
                >
                  <ArrowDown className="w-3 h-3" />
                </Win98Button>
                <Win98Button
                  size="sm"
                  onClick={() => removeProject(p.id)}
                  aria-label={`Delete ${p.name}`}
                >
                  <Trash2 className="w-3 h-3 text-red-700" />
                </Win98Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-7">
        {active ? (
          <div className={adminSectionStyles.card}>
            <div className="flex items-center justify-between border-b border-[#d4d0c8] pb-1.5">
              <span className="text-xs font-bold text-[#000080] font-mono-retro">
                Editing: {active.name}
              </span>
              <label className="inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={active.featured}
                  onChange={(e) =>
                    updateProject(active.id, { featured: e.target.checked })
                  }
                />
                Featured
              </label>
            </div>

            <div className={adminSectionStyles.fieldGrid}>
              <label className={adminSectionStyles.label}>
                Project Name
                <input
                  type="text"
                  value={active.name}
                  onChange={(e) =>
                    updateProject(active.id, { name: e.target.value })
                  }
                  className={adminSectionStyles.input}
                />
              </label>
              <label className={adminSectionStyles.label}>
                Slug (DOS/Explorer ID)
                <input
                  type="text"
                  value={active.slug}
                  onChange={(e) =>
                    updateProject(active.id, { slug: e.target.value })
                  }
                  className={adminSectionStyles.input}
                />
              </label>
              <label className={adminSectionStyles.label}>
                Primary URL
                <input
                  type="url"
                  value={active.url}
                  onChange={(e) =>
                    updateProject(active.id, { url: e.target.value })
                  }
                  className={adminSectionStyles.input}
                />
              </label>
              <label className={adminSectionStyles.label}>
                Fallback / Workers URL
                <input
                  type="url"
                  value={active.fallbackUrl || ""}
                  onChange={(e) =>
                    updateProject(active.id, { fallbackUrl: e.target.value })
                  }
                  className={adminSectionStyles.input}
                />
              </label>
              <label className={adminSectionStyles.label}>
                Category
                <select
                  value={active.category}
                  onChange={(e) =>
                    updateProject(active.id, {
                      category: e.target.value as ProjectCategory,
                    })
                  }
                  className={adminSectionStyles.select}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
              <label className={adminSectionStyles.label}>
                Status
                <select
                  value={active.status}
                  onChange={(e) =>
                    updateProject(active.id, {
                      status: e.target.value as ProjectStatus,
                    })
                  }
                  className={adminSectionStyles.select}
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
              <label className={adminSectionStyles.label}>
                Role
                <input
                  type="text"
                  value={active.role}
                  onChange={(e) =>
                    updateProject(active.id, { role: e.target.value })
                  }
                  className={adminSectionStyles.input}
                />
              </label>
              <div className="grid grid-cols-2 gap-2">
                <label className={adminSectionStyles.label}>
                  Year
                  <input
                    type="text"
                    value={active.year}
                    onChange={(e) =>
                      updateProject(active.id, { year: e.target.value })
                    }
                    className={adminSectionStyles.input}
                  />
                </label>
                <label className={adminSectionStyles.label}>
                  Icon
                  <select
                    value={active.icon}
                    onChange={(e) =>
                      updateProject(active.id, { icon: e.target.value })
                    }
                    className={adminSectionStyles.select}
                  >
                    {ICONS.map((ic) => (
                      <option key={ic} value={ic}>
                        {ic}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            <label className={adminSectionStyles.label}>
              Short Description
              <input
                type="text"
                value={active.shortDescription}
                onChange={(e) =>
                  updateProject(active.id, { shortDescription: e.target.value })
                }
                className={adminSectionStyles.input}
              />
            </label>

            <label className={adminSectionStyles.label}>
              Full Description
              <textarea
                value={active.description}
                onChange={(e) =>
                  updateProject(active.id, { description: e.target.value })
                }
                className={adminSectionStyles.textarea}
              />
            </label>

            <label className={adminSectionStyles.label}>
              Tech Stack (comma-separated)
              <input
                type="text"
                value={active.techStack.join(", ")}
                onChange={(e) =>
                  updateProject(active.id, {
                    techStack: e.target.value
                      .split(",")
                      .map((t) => t.trim())
                      .filter(Boolean),
                  })
                }
                className={adminSectionStyles.input}
              />
            </label>

            <label className={adminSectionStyles.label}>
              Highlights (one per line)
              <textarea
                value={active.highlights.join("\n")}
                onChange={(e) =>
                  updateProject(active.id, {
                    highlights: e.target.value
                      .split("\n")
                      .map((l) => l.trim())
                      .filter(Boolean),
                  })
                }
                className={adminSectionStyles.textarea}
              />
            </label>
          </div>
        ) : (
          <div className="win98-sunken p-4 bg-white text-xs text-[#555]">
            No projects yet. Click &ldquo;Add Project&rdquo; to create one.
          </div>
        )}
      </div>
    </div>
  );
}
