import { Redis } from "@upstash/redis";

// Vercel's Upstash Redis Marketplace integration injects KV_REST_API_URL /
// KV_REST_API_TOKEN by default (legacy "Vercel KV" naming), not
// UPSTASH_REDIS_REST_URL/TOKEN as @upstash/redis's own docs suggest — Redis.fromEnv()
// looks for the latter and would silently find nothing. Fall back to the
// UPSTASH_-prefixed names too, in case a raw Upstash account is wired in directly.
const restUrl = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const restToken = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

// null when unconfigured; callers must fail open so local dev still works.
export const redis = restUrl && restToken
  ? new Redis({ url: restUrl, token: restToken })
  : null;
