import { Download, KeyRound, MailOpen, RotateCcw, Trash2, Upload } from "lucide-react";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { portfolioApi } from "@/shared/api-client";
import { Win98Button } from "@/shared/components";
import type { IContactMessage, IPortfolioData } from "@/shared/types";
import { adminSectionStyles } from "./adminSections.styles";

export interface IInboxSecuritySectionProps {
  draft: IPortfolioData;
  onImportDraft: (imported: IPortfolioData) => void;
  onFactoryReset: () => Promise<void>;
}

export function InboxSecuritySection({
  draft,
  onImportDraft,
  onFactoryReset,
}: IInboxSecuritySectionProps) {
  const [messages, setMessages] = useState<IContactMessage[]>([]);
  const [loadingMsgs, setLoadingMsgs] = useState(false);
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [pwFeedback, setPwFeedback] = useState<string | null>(null);

  const loadMessages = async () => {
    setLoadingMsgs(true);
    try {
      const list = await portfolioApi.getMessages();
      setMessages(list);
    } catch {
      // Ignore when running offline without backend
    } finally {
      setLoadingMsgs(false);
    }
  };

  useEffect(() => {
    void loadMessages();
  }, []);

  const handleToggleRead = async (msg: IContactMessage) => {
    const updated = await portfolioApi.setMessageRead(msg.id, !msg.read);
    setMessages(updated);
  };

  const handleDeleteMsg = async (id: string) => {
    const updated = await portfolioApi.deleteMessage(id);
    setMessages(updated);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `murad-os-portfolio-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as IPortfolioData;
      if (!parsed.profile || !Array.isArray(parsed.projects)) {
        throw new Error("Invalid portfolio JSON format.");
      }
      onImportDraft(parsed);
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed to import JSON.");
    } finally {
      e.target.value = "";
    }
  };

  const handleChangePassword = async (e: FormEvent) => {
    e.preventDefault();
    setPwFeedback(null);
    try {
      await portfolioApi.updatePassword(currentPw, newPw);
      setCurrentPw("");
      setNewPw("");
      setPwFeedback("Administrator password updated successfully.");
    } catch (err: unknown) {
      setPwFeedback(
        err instanceof Error ? err.message : "Failed to update password.",
      );
    }
  };

  return (
    <div className={adminSectionStyles.section}>
      {/* Visitor Inbox */}
      <div className={adminSectionStyles.card}>
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold uppercase text-[#000080] font-mono-retro">
            Visitor Signal Inbox ({messages.length})
          </h4>
          <Win98Button size="sm" onClick={() => void loadMessages()}>
            Refresh
          </Win98Button>
        </div>

        {loadingMsgs ? (
          <div className="text-xs text-[#555]">Loading messages...</div>
        ) : messages.length === 0 ? (
          <div className="text-xs text-[#555] p-2 bg-[#f5f3ef] border border-[#ccc]">
            No visitor messages yet. Messages sent via OUTLOOK98.EXE appear here.
          </div>
        ) : (
          <div className="flex flex-col gap-2 max-h-56 overflow-y-auto win98-scroll">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`p-2 border text-xs flex flex-col gap-1 ${
                  m.read
                    ? "bg-[#f8f7f4] border-[#ccc]"
                    : "bg-[#eff6ff] border-[#1d4ed8]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-bold">{m.name}</span>{" "}
                    <span className="text-[#555] font-mono-retro">
                      &lt;{m.email}&gt;
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Win98Button size="sm" onClick={() => void handleToggleRead(m)}>
                      <MailOpen className="w-3 h-3" />
                      {m.read ? "Mark Unread" : "Mark Read"}
                    </Win98Button>
                    <Win98Button size="sm" onClick={() => void handleDeleteMsg(m.id)}>
                      <Trash2 className="w-3 h-3 text-red-700" />
                    </Win98Button>
                  </div>
                </div>
                <div className="font-semibold text-[#000080]">{m.subject}</div>
                <p className="text-xs text-[#222] whitespace-pre-wrap">{m.body}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Backup / Import / Reset */}
      <div className={adminSectionStyles.card}>
        <h4 className="text-xs font-bold uppercase text-[#000080] font-mono-retro">
          Registry Snapshot & Recovery
        </h4>
        <div className="flex flex-wrap items-center gap-2">
          <Win98Button size="sm" onClick={handleExportJson}>
            <Download className="w-3.5 h-3.5" /> Export portfolio.json
          </Win98Button>
          <label className="win98-btn px-2 py-0.5 text-[11px] inline-flex items-center gap-1.5 cursor-pointer">
            <Upload className="w-3.5 h-3.5" /> Import JSON
            <input
              type="file"
              accept="application/json"
              onChange={(e) => void handleImportJson(e)}
              className="hidden"
            />
          </label>
          <Win98Button
            size="sm"
            onClick={() => {
              if (
                window.confirm(
                  "Reset all portfolio data back to resume defaults?",
                )
              ) {
                void onFactoryReset();
              }
            }}
          >
            <RotateCcw className="w-3.5 h-3.5 text-red-700" /> Factory Reset
          </Win98Button>
        </div>
      </div>

      {/* Password Update */}
      <form onSubmit={handleChangePassword} className={adminSectionStyles.card}>
        <h4 className="text-xs font-bold uppercase text-[#000080] font-mono-retro flex items-center gap-1.5">
          <KeyRound className="w-3.5 h-3.5" /> Change Admin Password
        </h4>
        {pwFeedback && (
          <div className="p-1.5 bg-[#f1f5f9] border border-[#64748b] text-xs">
            {pwFeedback}
          </div>
        )}
        <div className={adminSectionStyles.fieldGrid}>
          <label className={adminSectionStyles.label}>
            Current Password
            <input
              type="password"
              required
              value={currentPw}
              onChange={(e) => setCurrentPw(e.target.value)}
              className={adminSectionStyles.input}
            />
          </label>
          <label className={adminSectionStyles.label}>
            New Password (min 6 chars)
            <input
              type="password"
              required
              minLength={6}
              value={newPw}
              onChange={(e) => setNewPw(e.target.value)}
              className={adminSectionStyles.input}
            />
          </label>
        </div>
        <div>
          <Win98Button type="submit" size="sm" primary>
            Update Password
          </Win98Button>
        </div>
      </form>
    </div>
  );
}
