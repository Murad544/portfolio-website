import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { Win98Button } from "@/shared/components";
import type { IExperienceItem } from "@/shared/types";
import { adminSectionStyles } from "./adminSections.styles";

export interface IExperienceSectionProps {
  experiences: IExperienceItem[];
  onChange: (next: IExperienceItem[]) => void;
}

export function ExperienceSection({
  experiences,
  onChange,
}: IExperienceSectionProps) {
  const updateItem = (id: string, patch: Partial<IExperienceItem>) => {
    onChange(experiences.map((e) => (e.id === id ? { ...e, ...patch } : e)));
  };

  const addItem = () => {
    const created: IExperienceItem = {
      id: `exp-${Date.now()}`,
      company: "New Company",
      role: "Senior Frontend Engineer",
      period: "2026 - Present",
      location: "Baku, Azerbaijan",
      current: true,
      bullets: ["Delivered high-impact web applications"],
    };
    onChange([created, ...experiences]);
  };

  const removeItem = (id: string) => {
    onChange(experiences.filter((e) => e.id !== id));
  };

  const moveItem = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= experiences.length) return;
    const copy = [...experiences];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    onChange(copy);
  };

  return (
    <div className={adminSectionStyles.section}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-[#000080] font-mono-retro">
          Work Experience ({experiences.length})
        </span>
        <Win98Button size="sm" primary onClick={addItem}>
          <Plus className="w-3 h-3" /> Add Experience
        </Win98Button>
      </div>

      {experiences.map((exp, idx) => (
        <div key={exp.id} className={adminSectionStyles.card}>
          <div className="flex items-center justify-between gap-2 border-b border-[#d4d0c8] pb-1.5">
            <span className="text-xs font-bold text-[#000080] truncate">
              {exp.role} @ {exp.company}
            </span>
            <div className="flex items-center gap-1 shrink-0">
              <Win98Button
                size="sm"
                onClick={() => moveItem(idx, -1)}
                disabled={idx === 0}
              >
                <ArrowUp className="w-3 h-3" />
              </Win98Button>
              <Win98Button
                size="sm"
                onClick={() => moveItem(idx, 1)}
                disabled={idx === experiences.length - 1}
              >
                <ArrowDown className="w-3 h-3" />
              </Win98Button>
              <Win98Button size="sm" onClick={() => removeItem(exp.id)}>
                <Trash2 className="w-3 h-3 text-red-700" />
              </Win98Button>
            </div>
          </div>

          <div className={adminSectionStyles.fieldGrid}>
            <label className={adminSectionStyles.label}>
              Company
              <input
                type="text"
                value={exp.company}
                onChange={(e) => updateItem(exp.id, { company: e.target.value })}
                className={adminSectionStyles.input}
              />
            </label>
            <label className={adminSectionStyles.label}>
              Role
              <input
                type="text"
                value={exp.role}
                onChange={(e) => updateItem(exp.id, { role: e.target.value })}
                className={adminSectionStyles.input}
              />
            </label>
            <label className={adminSectionStyles.label}>
              Period
              <input
                type="text"
                value={exp.period}
                onChange={(e) => updateItem(exp.id, { period: e.target.value })}
                className={adminSectionStyles.input}
              />
            </label>
            <label className={adminSectionStyles.label}>
              Location
              <input
                type="text"
                value={exp.location}
                onChange={(e) =>
                  updateItem(exp.id, { location: e.target.value })
                }
                className={adminSectionStyles.input}
              />
            </label>
          </div>

          <label className={adminSectionStyles.label}>
            Accomplishments (one bullet per line)
            <textarea
              value={exp.bullets.join("\n")}
              onChange={(e) =>
                updateItem(exp.id, {
                  bullets: e.target.value
                    .split("\n")
                    .map((b) => b.trim())
                    .filter(Boolean),
                })
              }
              className={adminSectionStyles.textarea}
            />
          </label>
        </div>
      ))}
    </div>
  );
}
