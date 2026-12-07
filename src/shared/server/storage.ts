import fsPromises from "node:fs/promises";
import path from "node:path";
import seedJson from "../../../shared-data/defaultPortfolio.json";
import type { IContactMessage, IPortfolioData } from "@/shared/types";

export function getDataDir(): string {
  return path.resolve(
    /*turbopackIgnore: true*/
    process.env.DATA_DIR ||
      path.join(/*turbopackIgnore: true*/ process.cwd(), "data"),
  );
}

async function atomicWriteJson(filePath: string, data: unknown): Promise<void> {
  await fsPromises.mkdir(path.dirname(filePath), { recursive: true });
  const tmpPath = `${filePath}.${Date.now()}.tmp`;
  await fsPromises.writeFile(tmpPath, JSON.stringify(data, null, 2), "utf8");
  await fsPromises.rename(tmpPath, filePath);
}

export function getDefaultPortfolio(): IPortfolioData {
  return structuredClone(seedJson) as IPortfolioData;
}

export async function readPortfolio(): Promise<IPortfolioData> {
  const portfolioPath = path.join(getDataDir(), "portfolio.json");
  try {
    const raw = await fsPromises.readFile(portfolioPath, "utf8");
    return JSON.parse(raw) as IPortfolioData;
  } catch {
    const seed = getDefaultPortfolio();
    await atomicWriteJson(portfolioPath, seed);
    return seed;
  }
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
  const portfolioPath = path.join(getDataDir(), "portfolio.json");
  const nextData: IPortfolioData = {
    ...payload,
    updatedAt: new Date().toISOString(),
  };
  await atomicWriteJson(portfolioPath, nextData);
  return nextData;
}

export async function resetPortfolio(): Promise<IPortfolioData> {
  return writePortfolio(getDefaultPortfolio());
}

export async function readMessages(): Promise<IContactMessage[]> {
  const messagesPath = path.join(getDataDir(), "messages.json");
  try {
    const raw = await fsPromises.readFile(messagesPath, "utf8");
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
  const messagesPath = path.join(getDataDir(), "messages.json");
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
  await atomicWriteJson(messagesPath, updated);
  return entry;
}

export async function markMessageRead(
  id: string,
  read: boolean,
): Promise<IContactMessage[]> {
  const messagesPath = path.join(getDataDir(), "messages.json");
  const current = await readMessages();
  const updated = current.map((m) => (m.id === id ? { ...m, read } : m));
  await atomicWriteJson(messagesPath, updated);
  return updated;
}

export async function deleteMessage(id: string): Promise<IContactMessage[]> {
  const messagesPath = path.join(getDataDir(), "messages.json");
  const current = await readMessages();
  const updated = current.filter((m) => m.id !== id);
  await atomicWriteJson(messagesPath, updated);
  return updated;
}
