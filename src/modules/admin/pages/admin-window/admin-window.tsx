"use client";

import { Lock, LogOut, Save, Undo2 } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { usePortfolioData } from "@/modules/portfolio";
import { portfolioApi } from "@/shared/api-client";
import { RetroIcon, Win98Button, Win98Tabs } from "@/shared/components";
import type { IPortfolioData } from "@/shared/types";
import { EducationSkillsSection } from "../../components/EducationSkillsSection";
import { ExperienceSection } from "../../components/ExperienceSection";
import { InboxSecuritySection } from "../../components/InboxSecuritySection";
import { OsSettingsSection } from "../../components/OsSettingsSection";
import { ProfileSection } from "../../components/ProfileSection";
import { ProjectsSection } from "../../components/ProjectsSection";
import { useAdminUiStore, type AdminTab } from "../../stores/adminUi.store";
import { adminWindowStyles } from "./admin-window.styles";

const ADMIN_TABS: Array<{ id: AdminTab; label: string }> = [
  { id: "profile", label: "Profile & Links" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "eduSkills", label: "Education & Skills" },
  { id: "osConfig", label: "OS & Theme" },
  { id: "inboxSecurity", label: "Inbox & Security" },
];

export function AdminWindow() {
  const { portfolio, savePortfolio, resetPortfolio } = usePortfolioData();
  const activeTab = useAdminUiStore((s) => s.activeTab);
  const authenticated = useAdminUiStore((s) => s.authenticated);
  const usingDefaultPassword = useAdminUiStore((s) => s.usingDefaultPassword);
  const setActiveTab = useAdminUiStore((s) => s.setActiveTab);
  const setAuthState = useAdminUiStore((s) => s.setAuthState);

  const [draft, setDraft] = useState<IPortfolioData>(portfolio);
  const [dirty, setDirty] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [checkingSession, setCheckingSession] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveBanner, setSaveBanner] = useState<string | null>(null);

  useEffect(() => {
    if (!dirty) {
      setDraft(portfolio);
    }
  }, [dirty, portfolio]);

  useEffect(() => {
    let active = true;
    portfolioApi
      .getSession()
      .then((res) => {
        if (!active) return;
        setAuthState(res.authenticated, Boolean(res.usingDefaultPassword));
      })
      .catch(() => {
        if (!active) return;
        setAuthState(false, false);
      })
      .finally(() => {
        if (active) setCheckingSession(false);
      });
    return () => {
      active = false;
    };
  }, [setAuthState]);

  const updateDraft = (updater: (prev: IPortfolioData) => IPortfolioData) => {
    setDraft((prev) => updater(prev));
    setDirty(true);
    setSaveBanner(null);
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError("");
    try {
      await portfolioApi.login(password);
      const sess = await portfolioApi.getSession().catch(() => ({
        authenticated: true,
        usingDefaultPassword: false,
      }));
      setAuthState(true, Boolean(sess.usingDefaultPassword));
      setPassword("");
    } catch (err: unknown) {
      setAuthError(
        err instanceof Error ? err.message : "Authentication failed.",
      );
    }
  };

  const handleLogout = async () => {
    await portfolioApi.logout();
    setAuthState(false, usingDefaultPassword);
  };

  const handleSave = async () => {
    setSaving(true);
    setSaveBanner(null);
    try {
      const saved = await savePortfolio(draft);
      setDraft(saved);
      setDirty(false);
      setSaveBanner("Saved & published to live portfolio.");
    } catch (err: unknown) {
      setSaveBanner(
        err instanceof Error ? err.message : "Failed to save changes.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleFactoryReset = async () => {
    setSaving(true);
    try {
      const resetData = await resetPortfolio();
      setDraft(resetData);
      setDirty(false);
      setSaveBanner("Portfolio restored to factory resume defaults.");
    } catch (err: unknown) {
      setSaveBanner(
        err instanceof Error ? err.message : "Failed to reset portfolio.",
      );
    } finally {
      setSaving(false);
    }
  };

  if (checkingSession) {
    return (
      <div className={adminWindowStyles.loginWrap}>
        <div className="text-xs font-mono-retro">
          Verifying administrator session...
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className={adminWindowStyles.loginWrap}>
        <form onSubmit={handleLogin} className={adminWindowStyles.loginBox}>
          <div className="flex items-center gap-2.5 border-b border-[#808080] pb-2">
            <RetroIcon name="admin" size={28} />
            <div>
              <h3 className="text-xs font-bold text-[#000080]">
                MURAD-OS Administrator Login
              </h3>
              <p className="text-[11px] text-[#444]">
                Enter registry password to edit live portfolio data.
              </p>
            </div>
          </div>

          {authError && (
            <div className="p-2 bg-red-50 border border-red-700 text-red-900 text-xs">
              {authError}
            </div>
          )}

          {usingDefaultPassword && (
            <div className="p-2 bg-amber-50 border border-amber-700 text-amber-950 text-[11px] font-mono-retro">
              Dev default password active: <strong>murad98</strong> (set{" "}
              <code>ADMIN_PASSWORD</code> in Railway or change in Security tab).
            </div>
          )}

          <label className="flex flex-col gap-1 text-xs font-medium">
            Administrator Password
            <input
              type="password"
              required
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password..."
              className={adminWindowStyles.input}
            />
          </label>

          <div className="flex justify-end pt-1">
            <Win98Button type="submit" primary>
              <Lock className="w-3.5 h-3.5" /> Unlock Control Panel
            </Win98Button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className={adminWindowStyles.root}>
      <div className={adminWindowStyles.topBar}>
        <div className="flex items-center gap-2">
          <RetroIcon name="admin" size={20} />
          <div>
            <div className="text-xs font-bold text-[#000080]">
              Portfolio Registry CMS
            </div>
            <div className="text-[10px] font-mono-retro text-[#333]">
              {dirty ? "● Unsaved draft changes" : "✓ Synced with server"}
              {saveBanner ? ` · ${saveBanner}` : ""}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {dirty && (
            <Win98Button
              size="sm"
              onClick={() => {
                setDraft(portfolio);
                setDirty(false);
                setSaveBanner("Draft discarded.");
              }}
            >
              <Undo2 className="w-3 h-3" /> Discard
            </Win98Button>
          )}
          <Win98Button
            size="sm"
            primary
            disabled={saving || !dirty}
            onClick={() => void handleSave()}
          >
            <Save className="w-3.5 h-3.5" />
            {saving ? "Saving..." : "Save & Publish"}
          </Win98Button>
          <Win98Button size="sm" onClick={() => void handleLogout()}>
            <LogOut className="w-3 h-3" /> Lock
          </Win98Button>
        </div>
      </div>

      <Win98Tabs tabs={ADMIN_TABS} activeTab={activeTab} onChange={setActiveTab}>
        {activeTab === "profile" && (
          <ProfileSection
            profile={draft.profile}
            onChange={(profile) => updateDraft((prev) => ({ ...prev, profile }))}
          />
        )}

        {activeTab === "projects" && (
          <ProjectsSection
            projects={draft.projects}
            onChange={(projects) =>
              updateDraft((prev) => ({ ...prev, projects }))
            }
          />
        )}

        {activeTab === "experience" && (
          <ExperienceSection
            experiences={draft.experiences}
            onChange={(experiences) =>
              updateDraft((prev) => ({ ...prev, experiences }))
            }
          />
        )}

        {activeTab === "eduSkills" && (
          <EducationSkillsSection
            education={draft.education}
            skillGroups={draft.skillGroups}
            languages={draft.languages}
            onChangeEducation={(education) =>
              updateDraft((prev) => ({ ...prev, education }))
            }
            onChangeSkillGroups={(skillGroups) =>
              updateDraft((prev) => ({ ...prev, skillGroups }))
            }
            onChangeLanguages={(languages) =>
              updateDraft((prev) => ({ ...prev, languages }))
            }
          />
        )}

        {activeTab === "osConfig" && (
          <OsSettingsSection
            osConfig={draft.osConfig}
            onChange={(osConfig) =>
              updateDraft((prev) => ({ ...prev, osConfig }))
            }
          />
        )}

        {activeTab === "inboxSecurity" && (
          <InboxSecuritySection
            draft={draft}
            onImportDraft={(imported) => {
              setDraft(imported);
              setDirty(true);
              setSaveBanner("Imported JSON into draft. Click Save & Publish.");
            }}
            onFactoryReset={handleFactoryReset}
          />
        )}
      </Win98Tabs>
    </div>
  );
}
