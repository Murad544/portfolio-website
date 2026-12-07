import { Plus, Trash2 } from "lucide-react";
import { Win98Button } from "@/shared/components";
import type {
  IEducationItem,
  ILanguageItem,
  ISkillGroup,
} from "@/shared/types";
import { adminSectionStyles } from "./adminSections.styles";

export interface IEducationSkillsSectionProps {
  education: IEducationItem[];
  skillGroups: ISkillGroup[];
  languages: ILanguageItem[];
  onChangeEducation: (next: IEducationItem[]) => void;
  onChangeSkillGroups: (next: ISkillGroup[]) => void;
  onChangeLanguages: (next: ILanguageItem[]) => void;
}

export function EducationSkillsSection({
  education,
  skillGroups,
  languages,
  onChangeEducation,
  onChangeSkillGroups,
  onChangeLanguages,
}: IEducationSkillsSectionProps) {
  return (
    <div className={adminSectionStyles.section}>
      {/* Education */}
      <div className={adminSectionStyles.card}>
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold uppercase text-[#000080] font-mono-retro">
            Education ({education.length})
          </h4>
          <Win98Button
            size="sm"
            onClick={() =>
              onChangeEducation([
                ...education,
                {
                  id: `edu-${Date.now()}`,
                  institution: "University Name",
                  degree: "Degree Program",
                  period: "2024 - 2026",
                  location: "Baku, Azerbaijan",
                  gpa: "90",
                },
              ])
            }
          >
            <Plus className="w-3 h-3" /> Add Degree
          </Win98Button>
        </div>

        {education.map((edu) => (
          <div
            key={edu.id}
            className="p-2 bg-[#f5f3ef] border border-[#b5b5b5] flex flex-col gap-2"
          >
            <div className="flex justify-between items-center gap-2">
              <span className="text-xs font-bold truncate">{edu.degree}</span>
              <Win98Button
                size="sm"
                onClick={() =>
                  onChangeEducation(education.filter((x) => x.id !== edu.id))
                }
              >
                <Trash2 className="w-3 h-3 text-red-700" />
              </Win98Button>
            </div>
            <div className={adminSectionStyles.fieldGrid}>
              <label className={adminSectionStyles.label}>
                Institution
                <input
                  type="text"
                  value={edu.institution}
                  onChange={(e) =>
                    onChangeEducation(
                      education.map((x) =>
                        x.id === edu.id
                          ? { ...x, institution: e.target.value }
                          : x,
                      ),
                    )
                  }
                  className={adminSectionStyles.input}
                />
              </label>
              <label className={adminSectionStyles.label}>
                Degree
                <input
                  type="text"
                  value={edu.degree}
                  onChange={(e) =>
                    onChangeEducation(
                      education.map((x) =>
                        x.id === edu.id ? { ...x, degree: e.target.value } : x,
                      ),
                    )
                  }
                  className={adminSectionStyles.input}
                />
              </label>
              <label className={adminSectionStyles.label}>
                Period
                <input
                  type="text"
                  value={edu.period}
                  onChange={(e) =>
                    onChangeEducation(
                      education.map((x) =>
                        x.id === edu.id ? { ...x, period: e.target.value } : x,
                      ),
                    )
                  }
                  className={adminSectionStyles.input}
                />
              </label>
              <label className={adminSectionStyles.label}>
                GPA
                <input
                  type="text"
                  value={edu.gpa}
                  onChange={(e) =>
                    onChangeEducation(
                      education.map((x) =>
                        x.id === edu.id ? { ...x, gpa: e.target.value } : x,
                      ),
                    )
                  }
                  className={adminSectionStyles.input}
                />
              </label>
            </div>
          </div>
        ))}
      </div>

      {/* Skills */}
      <div className={adminSectionStyles.card}>
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold uppercase text-[#000080] font-mono-retro">
            Skill Groups ({skillGroups.length})
          </h4>
          <Win98Button
            size="sm"
            onClick={() =>
              onChangeSkillGroups([
                ...skillGroups,
                {
                  id: `sk-${Date.now()}`,
                  label: "New Category",
                  items: ["Tool 1", "Tool 2"],
                },
              ])
            }
          >
            <Plus className="w-3 h-3" /> Add Group
          </Win98Button>
        </div>

        {skillGroups.map((group) => (
          <div
            key={group.id}
            className="p-2 bg-[#f5f3ef] border border-[#b5b5b5] flex flex-col gap-2"
          >
            <div className="flex items-center justify-between gap-2">
              <input
                type="text"
                value={group.label}
                onChange={(e) =>
                  onChangeSkillGroups(
                    skillGroups.map((g) =>
                      g.id === group.id ? { ...g, label: e.target.value } : g,
                    ),
                  )
                }
                className={`${adminSectionStyles.input} font-bold flex-1`}
              />
              <Win98Button
                size="sm"
                onClick={() =>
                  onChangeSkillGroups(
                    skillGroups.filter((g) => g.id !== group.id),
                  )
                }
              >
                <Trash2 className="w-3 h-3 text-red-700" />
              </Win98Button>
            </div>
            <label className={adminSectionStyles.label}>
              Items (comma-separated)
              <input
                type="text"
                value={group.items.join(", ")}
                onChange={(e) =>
                  onChangeSkillGroups(
                    skillGroups.map((g) =>
                      g.id === group.id
                        ? {
                            ...g,
                            items: e.target.value
                              .split(",")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          }
                        : g,
                    ),
                  )
                }
                className={adminSectionStyles.input}
              />
            </label>
          </div>
        ))}
      </div>

      {/* Languages */}
      <div className={adminSectionStyles.card}>
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold uppercase text-[#000080] font-mono-retro">
            Languages ({languages.length})
          </h4>
          <Win98Button
            size="sm"
            onClick={() =>
              onChangeLanguages([
                ...languages,
                { id: `lang-${Date.now()}`, name: "Language", level: "Fluent" },
              ])
            }
          >
            <Plus className="w-3 h-3" /> Add Language
          </Win98Button>
        </div>

        {languages.map((lang) => (
          <div key={lang.id} className="grid grid-cols-12 gap-2 items-center">
            <input
              type="text"
              value={lang.name}
              onChange={(e) =>
                onChangeLanguages(
                  languages.map((l) =>
                    l.id === lang.id ? { ...l, name: e.target.value } : l,
                  ),
                )
              }
              className={`${adminSectionStyles.input} col-span-5`}
            />
            <input
              type="text"
              value={lang.level}
              onChange={(e) =>
                onChangeLanguages(
                  languages.map((l) =>
                    l.id === lang.id ? { ...l, level: e.target.value } : l,
                  ),
                )
              }
              className={`${adminSectionStyles.input} col-span-5`}
            />
            <div className="col-span-2 flex justify-end">
              <Win98Button
                size="sm"
                onClick={() =>
                  onChangeLanguages(languages.filter((l) => l.id !== lang.id))
                }
              >
                <Trash2 className="w-3 h-3 text-red-700" />
              </Win98Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
