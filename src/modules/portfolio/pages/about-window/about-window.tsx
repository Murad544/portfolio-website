"use client";

import { ExternalLink, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { useWindowManagerStore } from "@/modules/window-manager";
import { RetroIcon, Win98Button, Win98Tabs } from "@/shared/components";
import { usePortfolioData } from "../../hooks/usePortfolioData";
import {
  usePortfolioUiStore,
  type AboutTab,
} from "../../stores/portfolioUi.store";
import { aboutWindowStyles } from "./about-window.styles";

const TABS: Array<{ id: AboutTab; label: string }> = [
  { id: "general", label: "General" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills & Stack" },
];

export function AboutWindow() {
  const { portfolio } = usePortfolioData();
  const aboutTab = usePortfolioUiStore((s) => s.aboutTab);
  const setAboutTab = usePortfolioUiStore((s) => s.setAboutTab);
  const openWindow = useWindowManagerStore((s) => s.openWindow);

  const { profile, experiences, education, skillGroups, languages, projects } =
    portfolio;

  return (
    <div className={aboutWindowStyles.root}>
      <Win98Tabs tabs={TABS} activeTab={aboutTab} onChange={setAboutTab}>
        {aboutTab === "general" && (
          <div className="flex flex-col gap-3">
            <div className={aboutWindowStyles.heroCard}>
              <div className="flex items-start gap-3">
                <div className={aboutWindowStyles.avatarBox}>
                  <RetroIcon name="computer" size={30} />
                  <span className="text-[9px] mt-0.5 tracking-wider">
                    {profile.avatarBadge}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5 selectable-text">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold leading-tight">
                      {profile.name}
                    </h3>
                    <span className="px-1.5 py-0.5 text-[10px] font-mono-retro bg-emerald-700 text-white">
                      {profile.availability}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#000080]">
                    {profile.title} · @{profile.handle}
                  </p>
                  <p className="text-[11px] text-[#333]">{profile.tagline}</p>
                  <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] text-[#444]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {profile.location}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono-retro">
                      🌐 {profile.domain}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className={aboutWindowStyles.statGrid}>
              <div className={aboutWindowStyles.statCell}>
                <span className="text-[10px] uppercase text-[#555] font-mono-retro">
                  Experience
                </span>
                <span className="text-sm font-bold text-[#000080]">
                  ~5 Years
                </span>
                <span className="text-[10px] text-[#444]">React & TS</span>
              </div>
              <div className={aboutWindowStyles.statCell}>
                <span className="text-[10px] uppercase text-[#555] font-mono-retro">
                  Shipped Systems
                </span>
                <span className="text-sm font-bold text-[#000080]">15+ Apps</span>
                <span className="text-[10px] text-[#444]">CRMs, ERPs, Bank</span>
              </div>
              <div className={aboutWindowStyles.statCell}>
                <span className="text-[10px] uppercase text-[#555] font-mono-retro">
                  Education
                </span>
                <span className="text-sm font-bold text-[#000080]">
                  M.Sc. AI
                </span>
                <span className="text-[10px] text-[#444]">SABAH · GPA 89</span>
              </div>
              <div className={aboutWindowStyles.statCell}>
                <span className="text-[10px] uppercase text-[#555] font-mono-retro">
                  Projects Live
                </span>
                <span className="text-sm font-bold text-[#000080]">
                  {projects.length} Listed
                </span>
                <span className="text-[10px] text-[#444]">Web & Mobile</span>
              </div>
            </div>

            <div className={aboutWindowStyles.sectionBox}>
              <div className="text-[11px] font-bold uppercase tracking-wide text-[#000080] font-mono-retro">
                System Summary
              </div>
              <p className="text-xs leading-relaxed text-[#1a1a1a]">
                {profile.summary}
              </p>
            </div>

            <div className={aboutWindowStyles.sectionBox}>
              <div className="text-[11px] font-bold uppercase tracking-wide text-[#000080] font-mono-retro">
                Direct Interfaces
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 text-[#000080] hover:underline truncate"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{profile.email}</span>
                </a>
                <span className="inline-flex items-center gap-1.5 text-[#222]">
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  {profile.phone}
                </span>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#000080] hover:underline"
                >
                  <Github className="w-3.5 h-3.5 shrink-0" />
                  github.com/{profile.handle}
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#000080] hover:underline"
                >
                  <Linkedin className="w-3.5 h-3.5 shrink-0" />
                  LinkedIn Profile
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <Win98Button primary onClick={() => openWindow("projects")}>
                Explore Projects ({projects.length})
              </Win98Button>
              <Win98Button onClick={() => openWindow("terminal")}>
                Open MS-DOS Shell
              </Win98Button>
              <Win98Button onClick={() => openWindow("synth")}>
                Launch Lo-Fi Synth
              </Win98Button>
              <Win98Button onClick={() => openWindow("contact")}>
                Send Message
              </Win98Button>
            </div>
          </div>
        )}

        {aboutTab === "experience" && (
          <div className="flex flex-col gap-2.5">
            {experiences.map((exp) => (
              <article key={exp.id} className={aboutWindowStyles.timelineCard}>
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#d4d0c8] pb-1.5">
                  <div>
                    <h4 className="text-xs font-bold text-[#000080]">
                      {exp.role}
                    </h4>
                    <div className="text-xs font-semibold text-[#111]">
                      {exp.company}
                    </div>
                  </div>
                  <div className="text-right font-mono-retro text-[11px]">
                    <div className="font-semibold text-[#222]">{exp.period}</div>
                    <div className="text-[#555]">{exp.location}</div>
                  </div>
                </div>
                <ul className="list-disc pl-4 space-y-1 text-xs text-[#222]">
                  {exp.bullets.map((b, idx) => (
                    <li key={`${exp.id}-b-${idx}`}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}

        {aboutTab === "education" && (
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-2.5">
              {education.map((edu) => (
                <article
                  key={edu.id}
                  className={aboutWindowStyles.timelineCard}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex-1 min-w-[200px]">
                      <h4 className="text-xs font-bold text-[#000080]">
                        {edu.degree}
                      </h4>
                      <div className="text-xs text-[#111] mt-0.5">
                        {edu.institution}
                      </div>
                    </div>
                    <div className="text-right font-mono-retro text-[11px]">
                      <div className="font-semibold">{edu.period}</div>
                      <div className="text-[#555]">{edu.location}</div>
                    </div>
                  </div>
                  <div className="pt-1">
                    <span className="px-2 py-0.5 text-[11px] font-mono-retro bg-[#000080] text-white">
                      GPA: {edu.gpa}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            <div className={aboutWindowStyles.sectionBox}>
              <h4 className="text-[11px] font-bold uppercase text-[#000080] font-mono-retro">
                Spoken Languages
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {languages.map((lang) => (
                  <div
                    key={lang.id}
                    className="p-2 bg-[#f2f0ec] border border-[#b0b0b0] text-xs"
                  >
                    <div className="font-bold">{lang.name}</div>
                    <div className="text-[11px] text-[#555]">{lang.level}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {aboutTab === "skills" && (
          <div className="flex flex-col gap-3">
            {skillGroups.map((group) => (
              <div key={group.id} className={aboutWindowStyles.sectionBox}>
                <div className="flex items-center justify-between">
                  <h4 className="text-[11px] font-bold uppercase text-[#000080] font-mono-retro">
                    {group.label}
                  </h4>
                  <span className="text-[10px] font-mono-retro text-[#555]">
                    {group.items.length} modules
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span key={item} className={aboutWindowStyles.skillChip}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </Win98Tabs>

      <div className={aboutWindowStyles.footerBar}>
        <span className="font-mono-retro truncate">
          Registered to: {profile.name} ({profile.domain})
        </span>
        <span className="font-mono-retro text-[#555]">
          {portfolio.osConfig.osName} {portfolio.osConfig.version}
        </span>
      </div>
    </div>
  );
}
