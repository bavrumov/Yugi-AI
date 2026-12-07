import { createHash } from "crypto";
import { redis } from "./redis";
import type { YGOCard } from "./ygoprodeck";
import type { OfficialQa } from "./officialRulings";

const TTL_SECONDS = 60 * 60 * 24; // 1 day
const PREFIX = "yugiai:ruling:v3:"; // bump to retire every cached answer

// The cards are kept so a cached answer can still show what it was based on
export interface CachedRuling {
  ruling: string;
  cards: YGOCard[];
  qas?: OfficialQa[];
}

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
export async function getCachedRuling(key: string): Promise<CachedRuling | null> {
  if (!redis) return null;
  try {
    return await redis.get<CachedRuling>(key);
  } catch (error) {
    console.error("Ruling cache read failed:", error);
    return null;
  }
}

export async function setCachedRuling(key: string, value: CachedRuling): Promise<void> {
  if (!redis) return;
  try {
    await redis.set(key, value, { ex: TTL_SECONDS });
  } catch (error) {
    console.error("Ruling cache write failed:", error);
  }
}
