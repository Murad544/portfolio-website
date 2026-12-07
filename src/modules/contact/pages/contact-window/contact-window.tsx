"use client";

import { Check, Copy, Mail, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { usePortfolioData } from "@/modules/portfolio";
import { portfolioApi } from "@/shared/api-client";
import { Win98Button } from "@/shared/components";
import { contactWindowStyles } from "./contact-window.styles";

export function ContactWindow() {
  const { portfolio } = usePortfolioData();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    try {
      await portfolioApi.sendMessage({ name, email, subject, body });
      setStatus("sent");
      setName("");
      setEmail("");
      setSubject("");
      setBody("");
    } catch (err: unknown) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Could not send message. Try emailing directly.",
      );
    }
  };

  return (
    <div className={contactWindowStyles.root}>
      <div className={contactWindowStyles.headerCard}>
        <div className="flex items-center gap-2 min-w-0">
          <Mail className="w-4 h-4 text-[#000080] shrink-0" />
          <span className="font-mono-retro truncate">
            To: {portfolio.profile.email}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <Win98Button size="sm" onClick={handleCopyEmail}>
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-700" /> Copied
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" /> Copy Email
              </>
            )}
          </Win98Button>
          <a
            href={`mailto:${portfolio.profile.email}`}
            className="win98-btn px-2 py-0.5 text-[11px]"
          >
            Mail App ↗
          </a>
        </div>
      </div>

      <form onSubmit={handleSubmit} className={contactWindowStyles.form}>
        {status === "sent" && (
          <div className="p-2 bg-emerald-50 border border-emerald-700 text-emerald-900 text-xs">
            Signal delivered to {portfolio.profile.name}&apos;s Admin Inbox.
          </div>
        )}
        {status === "error" && (
          <div className="p-2 bg-red-50 border border-red-700 text-red-900 text-xs">
            {errorMsg}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <label className={contactWindowStyles.label}>
            Your Name *
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ada Lovelace"
              className={contactWindowStyles.input}
            />
          </label>
          <label className={contactWindowStyles.label}>
            Your Email *
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ada@analytical.org"
              className={contactWindowStyles.input}
            />
          </label>
        </div>

        <label className={contactWindowStyles.label}>
          Subject
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Project inquiry / Collaboration"
            className={contactWindowStyles.input}
          />
        </label>

        <label className={contactWindowStyles.label}>
          Message *
          <textarea
            required
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Tell Murad about your product, role, or idea..."
            className={contactWindowStyles.textarea}
          />
        </label>

        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="text-[11px] font-mono-retro text-[#555]">
            Phone: {portfolio.profile.phone}
          </span>
          <Win98Button type="submit" primary disabled={status === "sending"}>
            <Send className="w-3.5 h-3.5" />
            {status === "sending" ? "Transmitting..." : "Send Signal"}
          </Win98Button>
        </div>
      </form>
    </div>
  );
}
