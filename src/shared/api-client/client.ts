import { DEFAULT_PORTFOLIO } from "@/shared/constants";
import type {
  IAuthSession,
  IContactMessage,
  IPortfolioData,
} from "@/shared/types";

const LOCAL_PORTFOLIO_KEY = "murad_os_portfolio_cache_v1";

async function parseJsonResponse<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message =
      typeof data?.error === "string"
        ? data.error
        : `Request failed (${res.status})`;
    throw new Error(message);
  }
  return data as T;
}

export const portfolioApi = {
  async getPortfolio(): Promise<{ data: IPortfolioData; source: "server" | "cache" }> {
    try {
      const res = await fetch("/api/portfolio", {
        credentials: "include",
        cache: "no-store",
      });
      const data = await parseJsonResponse<IPortfolioData>(res);
      try {
        localStorage.setItem(LOCAL_PORTFOLIO_KEY, JSON.stringify(data));
      } catch {
        // Ignore storage quota errors
      }
      return { data, source: "server" };
    } catch {
      try {
        const cached = localStorage.getItem(LOCAL_PORTFOLIO_KEY);
        if (cached) {
          return { data: JSON.parse(cached) as IPortfolioData, source: "cache" };
        }
      } catch {
        // Ignore parse error
      }
      return { data: DEFAULT_PORTFOLIO, source: "cache" };
    }
  },

  async savePortfolio(payload: IPortfolioData): Promise<IPortfolioData> {
    const res = await fetch("/api/portfolio", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(payload),
    });
    const saved = await parseJsonResponse<IPortfolioData>(res);
    try {
      localStorage.setItem(LOCAL_PORTFOLIO_KEY, JSON.stringify(saved));
    } catch {
      // Ignore storage quota errors
    }
    return saved;
  },

  async resetPortfolio(): Promise<IPortfolioData> {
    const res = await fetch("/api/portfolio/reset", {
      method: "POST",
      credentials: "include",
    });
    const saved = await parseJsonResponse<IPortfolioData>(res);
    try {
      localStorage.setItem(LOCAL_PORTFOLIO_KEY, JSON.stringify(saved));
    } catch {
      // Ignore storage quota errors
    }
    return saved;
  },

  async getSession(): Promise<IAuthSession> {
    const res = await fetch("/api/auth/session", {
      credentials: "include",
      cache: "no-store",
    });
    return parseJsonResponse<IAuthSession>(res);
  },

  async login(password: string): Promise<{ ok: boolean; authenticated: boolean }> {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ password }),
    });
    return parseJsonResponse<{ ok: boolean; authenticated: boolean }>(res);
  },

  async logout(): Promise<void> {
    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });
  },

  async updatePassword(currentPassword: string, newPassword: string): Promise<void> {
    const res = await fetch("/api/auth/password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    await parseJsonResponse<{ ok: boolean }>(res);
  },

  async sendMessage(payload: {
    name: string;
    email: string;
    subject: string;
    body: string;
  }): Promise<{ ok: boolean; message: IContactMessage }> {
    const res = await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(payload),
    });
    return parseJsonResponse<{ ok: boolean; message: IContactMessage }>(res);
  },

  async getMessages(): Promise<IContactMessage[]> {
    const res = await fetch("/api/messages", {
      credentials: "include",
      cache: "no-store",
    });
    return parseJsonResponse<IContactMessage[]>(res);
  },

  async setMessageRead(id: string, read: boolean): Promise<IContactMessage[]> {
    const res = await fetch(`/api/messages/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ read }),
    });
    return parseJsonResponse<IContactMessage[]>(res);
  },

  async deleteMessage(id: string): Promise<IContactMessage[]> {
    const res = await fetch(`/api/messages/${encodeURIComponent(id)}`, {
      method: "DELETE",
      credentials: "include",
    });
    return parseJsonResponse<IContactMessage[]>(res);
  },
};
