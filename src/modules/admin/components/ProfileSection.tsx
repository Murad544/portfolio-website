import type { IProfileData } from "@/shared/types";
import { adminSectionStyles } from "./adminSections.styles";

export interface IProfileSectionProps {
  profile: IProfileData;
  onChange: (next: IProfileData) => void;
}

export function ProfileSection({ profile, onChange }: IProfileSectionProps) {
  const updateField = <K extends keyof IProfileData>(
    key: K,
    value: IProfileData[K],
  ) => {
    onChange({ ...profile, [key]: value });
  };

  return (
    <div className={adminSectionStyles.section}>
      <div className={adminSectionStyles.card}>
        <h4 className="text-xs font-bold uppercase text-[#000080] font-mono-retro">
          Identity & Contact Metadata
        </h4>
        <div className={adminSectionStyles.fieldGrid}>
          <label className={adminSectionStyles.label}>
            Full Name
            <input
              type="text"
              value={profile.name}
              onChange={(e) => updateField("name", e.target.value)}
              className={adminSectionStyles.input}
            />
          </label>
          <label className={adminSectionStyles.label}>
            Handle
            <input
              type="text"
              value={profile.handle}
              onChange={(e) => updateField("handle", e.target.value)}
              className={adminSectionStyles.input}
            />
          </label>
          <label className={adminSectionStyles.label}>
            Role / Title
            <input
              type="text"
              value={profile.title}
              onChange={(e) => updateField("title", e.target.value)}
              className={adminSectionStyles.input}
            />
          </label>
          <label className={adminSectionStyles.label}>
            Primary Domain
            <input
              type="text"
              value={profile.domain}
              onChange={(e) => updateField("domain", e.target.value)}
              className={adminSectionStyles.input}
            />
          </label>
          <label className={adminSectionStyles.label}>
            Location
            <input
              type="text"
              value={profile.location}
              onChange={(e) => updateField("location", e.target.value)}
              className={adminSectionStyles.input}
            />
          </label>
          <label className={adminSectionStyles.label}>
            Availability Badge
            <input
              type="text"
              value={profile.availability}
              onChange={(e) => updateField("availability", e.target.value)}
              className={adminSectionStyles.input}
            />
          </label>
          <label className={adminSectionStyles.label}>
            Email
            <input
              type="email"
              value={profile.email}
              onChange={(e) => updateField("email", e.target.value)}
              className={adminSectionStyles.input}
            />
          </label>
          <label className={adminSectionStyles.label}>
            Phone
            <input
              type="text"
              value={profile.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              className={adminSectionStyles.input}
            />
          </label>
          <label className={adminSectionStyles.label}>
            GitHub URL
            <input
              type="url"
              value={profile.github}
              onChange={(e) => updateField("github", e.target.value)}
              className={adminSectionStyles.input}
            />
          </label>
          <label className={adminSectionStyles.label}>
            LinkedIn URL
            <input
              type="url"
              value={profile.linkedin}
              onChange={(e) => updateField("linkedin", e.target.value)}
              className={adminSectionStyles.input}
            />
          </label>
        </div>

        <label className={adminSectionStyles.label}>
          Tagline
          <input
            type="text"
            value={profile.tagline}
            onChange={(e) => updateField("tagline", e.target.value)}
            className={adminSectionStyles.input}
          />
        </label>

        <label className={adminSectionStyles.label}>
          Badge Code (Avatar Label)
          <input
            type="text"
            value={profile.avatarBadge}
            onChange={(e) => updateField("avatarBadge", e.target.value)}
            className={adminSectionStyles.input}
          />
        </label>

        <label className={adminSectionStyles.label}>
          Executive Summary
          <textarea
            value={profile.summary}
            onChange={(e) => updateField("summary", e.target.value)}
            className={adminSectionStyles.textarea}
          />
        </label>
      </div>
    </div>
  );
}
