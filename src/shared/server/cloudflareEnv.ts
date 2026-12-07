import { getCloudflareContext } from "@opennextjs/cloudflare";

type KVStore = {
  get(key: string, type: "text"): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
};

const memoryFallback = new Map<string, string>();

export interface IRuntimeEnv {
  kv: KVStore | null;
  adminPassword: string | undefined;
  authSecret: string | undefined;
}

export async function getRuntimeEnv(): Promise<IRuntimeEnv> {
  try {
    const { env } = await getCloudflareContext({ async: true });
    const envRecord = env as unknown as Record<string, unknown>;
    return {
      kv: (envRecord.PORTFOLIO_KV as KVStore | undefined) ?? null,
      adminPassword:
        (envRecord.ADMIN_PASSWORD as string | undefined) ||
        process.env.ADMIN_PASSWORD,
      authSecret:
        (envRecord.AUTH_SECRET as string | undefined) ||
        process.env.AUTH_SECRET,
    };
  } catch {
    return {
      kv: null,
      adminPassword: process.env.ADMIN_PASSWORD,
      authSecret: process.env.AUTH_SECRET,
    };
  }
}

export async function kvGetText(key: string): Promise<string | null> {
  const { kv } = await getRuntimeEnv();
  if (kv) {
    return kv.get(key, "text");
  }
  return memoryFallback.get(key) ?? null;
}

export async function kvPutText(key: string, value: string): Promise<void> {
  const { kv } = await getRuntimeEnv();
  if (kv) {
    await kv.put(key, value);
    return;
  }
  memoryFallback.set(key, value);
}
