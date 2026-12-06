import { createHash } from "crypto";
import { redis } from "./redis";

const TTL_SECONDS = 60 * 60 * 24; // 1 day
const PREFIX = "yugiai:ruling:v2:"; // bump to retire every cached answer

// Exact-match only. Model and prompts are part of the key, so changing any of them
// stops old answers from being served.
export function rulingCacheKey(modelId: string, prompts: string[], query: string): string {
  const normalized = query.trim().replace(/\s+/g, " ").toLowerCase();
  const hash = createHash("sha256")
    .update(JSON.stringify([modelId, prompts, normalized]))
    .digest("hex");
  return PREFIX + hash;
}

// Cache failures never block a ruling.
export async function getCachedRuling(key: string): Promise<string | null> {
  if (!redis) return null;
  try {
    return await redis.get<string>(key);
  } catch (error) {
    console.error("Ruling cache read failed:", error);
    return null;
  }
}

export async function setCachedRuling(key: string, ruling: string): Promise<void> {
  if (!redis) return;
  try {
    await redis.set(key, ruling, { ex: TTL_SECONDS });
  } catch (error) {
    console.error("Ruling cache write failed:", error);
  }
}
