import seedJson from "../../../shared-data/defaultPortfolio.json";
import type { IContactMessage, IPortfolioData } from "@/shared/types";
import { kvGetText, kvPutText } from "./cloudflareEnv";

const PORTFOLIO_KV_KEY = "murad_os:portfolio";
const MESSAGES_KV_KEY = "murad_os:messages";

export function getDefaultPortfolio(): IPortfolioData {
  return structuredClone(seedJson) as IPortfolioData;
}

export async function readPortfolio(): Promise<IPortfolioData> {
  const raw = await kvGetText(PORTFOLIO_KV_KEY);
  if (raw) {
    try {
      return JSON.parse(raw) as IPortfolioData;
    } catch {
      // Seed cleanly if KV entry is malformed
    }
  }
  const seed = getDefaultPortfolio();
  await kvPutText(PORTFOLIO_KV_KEY, JSON.stringify(seed));
  return seed;
}

export function validatePortfolioPayload(payload: unknown): string | null {
  if (!payload || typeof payload !== "object") {
    return "Payload must be a JSON object.";
  }
  const obj = payload as Record<string, unknown>;
  const requiredKeys = [
    "profile",
    "projects",
    "experiences",
    "education",
    "skillGroups",
    "languages",
    "osConfig",
  ];
  for (const key of requiredKeys) {
    if (!(key in obj)) {
      return `Missing required section: ${key}`;
    }
  }
  if (!Array.isArray(obj.projects)) return "projects must be an array.";
  if (!Array.isArray(obj.experiences)) return "experiences must be an array.";
  if (!Array.isArray(obj.education)) return "education must be an array.";
  if (!Array.isArray(obj.skillGroups)) return "skillGroups must be an array.";
  if (!Array.isArray(obj.languages)) return "languages must be an array.";
  const profile = obj.profile as { name?: unknown } | undefined;
  if (!profile?.name) return "profile.name is required.";
  return null;
}

export async function writePortfolio(
  payload: IPortfolioData,
): Promise<IPortfolioData> {
  const nextData: IPortfolioData = {
    ...payload,
    updatedAt: new Date().toISOString(),
  };
  await kvPutText(PORTFOLIO_KV_KEY, JSON.stringify(nextData));
  return nextData;
}

export async function resetPortfolio(): Promise<IPortfolioData> {
  return writePortfolio(getDefaultPortfolio());
}

export async function readMessages(): Promise<IContactMessage[]> {
  const raw = await kvGetText(MESSAGES_KV_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as IContactMessage[]) : [];
  } catch {
    return [];
  }
}

export async function appendMessage(input: {
  name: string;
  email: string;
  subject?: string;
  body: string;
}): Promise<IContactMessage> {
  const current = await readMessages();
  const entry: IContactMessage = {
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: String(input.name).trim().slice(0, 120),
    email: String(input.email).trim().slice(0, 160),
    subject: String(input.subject || "Portfolio Inquiry").trim().slice(0, 180),
    body: String(input.body).trim().slice(0, 4000),
    read: false,
    createdAt: new Date().toISOString(),
  };
  const updated = [entry, ...current].slice(0, 200);
  await kvPutText(MESSAGES_KV_KEY, JSON.stringify(updated));
  return entry;
}

export async function markMessageRead(
  id: string,
  read: boolean,
): Promise<IContactMessage[]> {
  const current = await readMessages();
  const updated = current.map((m) => (m.id === id ? { ...m, read } : m));
  await kvPutText(MESSAGES_KV_KEY, JSON.stringify(updated));
  return updated;
}

export async function deleteMessage(id: string): Promise<IContactMessage[]> {
  const current = await readMessages();
  const updated = current.filter((m) => m.id !== id);
  await kvPutText(MESSAGES_KV_KEY, JSON.stringify(updated));
  return updated;
}
