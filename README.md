# YugiAI — Yu-Gi-Oh! TCG Rulings Assistant

YugiAI is a fast, AI-powered rulings assistant for the Yu-Gi-Oh! Trading Card Game. Ask any ruling question — card interactions, chain timing, activation windows, summoning conditions — and get a clear, judge-quality answer in seconds.

No account. No setup. Just rulings.

---

## Features

- **Judge-quality rulings** — powered by DeepSeek R1 via AWS Bedrock, a reasoning model that thinks through chain interactions, timing windows, and PSCT before answering
- **Grounded rulings** — the pipeline first extracts card names from your query (Claude Haiku 4.5), fetches their official text and full card type (e.g. "Continuous Spell", "Level 3 FIRE Zombie") from YGOPRODeck, then injects it into the ruling prompt so the model reasons over ground truth, not recalled training data
- **Official Konami rulings** — from [db.ygoresources.com](https://db.ygoresources.com), the model gets the Konami database's notes on how each found card's effects are treated (e.g. "This is not treated as an effect"), and, when a question names two or more cards, the official Q&As that mention them; each Q&A used appears as a link under the progress steps (see [How a ruling is made](#how-a-ruling-is-made))
- **Opening Hand Calculator** — hypergeometric probability calculator for deck building; shows starter open rates, brick-avoidance odds, the "Golden Zone" (≥85% open rate) and "Danger Zone" thresholds across 40–60 card decks for going-first and going-second hands
- **Player shorthand understood** — ask about "Ash", "Imperm", "D-Shifter", or any other common nickname; the model knows what you mean
- **Multi-model support** — runs on DeepSeek R1 (production), Claude Sonnet, or Gemini via AWS Bedrock; switch models via a single env var
- **Instant answers for common questions** — predefined, verified responses for frequently asked rulings (Pendulum Summon, Ash vs Called by the Grave, Solemn Strike, Mirrorjade) skip the model entirely, ignoring punctuation and capitals. They are stored in every supported language and still show the usual steps and card pills
- **Answer cache** — a repeated question is answered from Upstash Redis for 1 day without calling any model (see [What is stored in Upstash](#what-is-stored-in-upstash))
- **Content filtering** — built-in profanity filtering with a YGO-safe terms allowlist (e.g. "Snatch Steal" is not flagged)
- **Rate limiting** — server-side, IP-based sliding-window limiter (10 requests/60s) backed by Upstash Redis, enforced on both ruling endpoints regardless of how they're called
- **See the cards used** — the names of the detected cards appear with the ruling; hover or tap one to read its official text, type and stats
- **Dark / light mode** — theme toggle with system preference detection
- **Language picker** — page text in 11 languages; rulings are written in the chosen language
- **No account required** — open the app and start asking

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| AI Provider | AWS Bedrock |
| AI Models | Anthropic Claude · DeepSeek R1 · Gemini (via AWS Bedrock) |
| Rate Limiting | Upstash Redis (via `@upstash/ratelimit`) |
| Analytics | Vercel Analytics + Speed Insights |

---

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm
- An AWS account with Bedrock model access enabled

### 1. Clone the repository

```bash
gh repo clone bavrumov/YugiAi
cd YugiAi
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your-access-key-id
AWS_SECRET_ACCESS_KEY=your-secret-access-key
AI_MODEL=arn:aws:bedrock:us-east-1:YOUR_ACCOUNT_ID:inference-profile/us.deepseek.r1-v1:0
```

> **Tip:** The `AI_MODEL` value controls which Bedrock model is used for rulings. DeepSeek R1 is the current production model. Claude Sonnet and Gemini are also supported — see the Supported Models section below.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## How a ruling is made

```
question ──► cache (Upstash) ──hit──► answer
   │ miss
   ▼
1. Card names        Claude Haiku 4.5 reads the question and returns card names
2. Card text         YGOPRODeck: text, card type, monster stats, Konami id
3. Official rulings  db.ygoresources.com: each card's official notes, plus Q&As that 2+ of the cards share
4. Ruling            DeepSeek R1 with the system prompt + card text + notes + Q&As (+ language line)
   │
   ▼
streamed answer ──► cache for 1 day (if it qualifies)
```

**Step 3 in detail** (`src/lib/officialRulings.ts`; Q&As added in 1.6.0, card notes in 1.6.1):

- **Card notes**, for every found card: the Konami database's notes on each effect ("This effect is the effect of this card's Card Activation", "This is not treated as an effect"). English lines are kept. Many headings are Japanese only; a Japanese heading (in 【】, quoting the card text the note is about) is kept when English lines follow it, so "This is not treated as an effect." still says what it refers to. Japanese-only note lines are dropped (Japanese costs about one token per character). Capped at about 150 tokens per card.
- **Q&As**, when 2+ cards were found: each card's record on ygoresources lists the Q&As that mention it. The Q&As listed by two or more of the asked cards are the official answers about those cards together.
- Up to 3 English Q&As are added (about 150–600 tokens). Long "this also applies to" lists are cut down to the lines that name an asked card, and Konami ids in the text are replaced with card names.
- Japanese-only Q&As are skipped.
- Every response is trimmed and cached in Upstash for a day, as the ygoresources API asks. The whole step has a 3-second budget (each request 2 seconds); if the API is slow or down, the ruling goes ahead without notes or Q&As.
- The prompt tells the model the Q&As outrank its general rules, but may describe a different situation.
- The Q&As used are sent to the page as links (`db.ygoresources.com/qa#<id>`), and are stored with a cached answer so a repeat shows them too.

**Language:** for a language other than English, one line is added to the end of the system prompt and a short "(Answer in …)" reminder to the end of the question. DeepSeek R1 follows the question more closely than the system prompt; without the reminder, Japanese answers often came back in English.

---

## Supported Models

YugiAI supports any model available through AWS Bedrock. Set the `AI_MODEL` environment variable to switch:

| Model | Bedrock ID | Notes |
|---|---|---|
| DeepSeek R1 **(production)** | `arn:aws:bedrock:REGION:ACCOUNT_ID:inference-profile/us.deepseek.r1-v1:0` | Reasoning model; best quality-to-cost for rulings |
| Claude 3.7 Sonnet | `us.anthropic.claude-3-7-sonnet-20250219-v1:0` | Strong alternative; ~3× more expensive |
| Gemini | *(Bedrock preview ID)* | Experimental |

Claude Haiku 4.5 is always used for card name extraction regardless of the `AI_MODEL` setting — it is not configurable.

---

## Cost per ruling

A ruling costs about **0.7–1 cent**. Measured from AWS billing, May–November 2026: 277 rulings for $2.39 in total, **$0.0086 per ruling** on average.

- Each new ruling makes two Bedrock calls: Claude Haiku 4.5 reads the card names (~5% of the cost), and DeepSeek R1 writes the ruling (~95%).
- Most of R1's cost is output, including its hidden reasoning, so hard multi-card chain questions cost the most (single rulings have reached 5,500 output tokens).
- Cached repeats and the four canned answers cost nothing.
- 1.6.0 and 1.6.1 add official rulings and a longer system prompt: about +560 input tokens on a typical ruling, an estimated **+0.08¢** (worst case about +0.2¢).

| Monthly rulings | Estimated monthly cost |
|---|---|
| 100 | ~$0.90 |
| 1,000 | ~$9 |
| 10,000 | ~$90 |

Token breakdowns, pricing, month-by-month actuals and the 1.6.x estimates are in [docs/cost-analysis.md](./docs/cost-analysis.md).

---

## Deployment

Build and start a production server:

```bash
npm run build
npm start
```

For full AWS infrastructure setup — IAM user, Bedrock model access, and deployment options (Vercel, Amplify, EC2) — see the [AWS Setup Guide](./AWSSetupGuide.md).

### Rate limiting setup

Both `/api/judge` and `/api/judge-stream` enforce a server-side, IP-based sliding-window limit (10 requests/60s, `src/lib/ratelimit.ts`) backed by Upstash Redis — this closes the gap left by `QueryForm`'s client-side submit cooldown, which only throttles the browser tab and does nothing against direct requests to either endpoint.

To enable it:

1. In the Vercel dashboard, add the **Upstash Redis** integration (Storage tab → Create Database → Upstash → Redis) and connect it to this project.
2. This injects `KV_REST_API_URL` and `KV_REST_API_TOKEN` automatically (Vercel's legacy "Vercel KV" naming, still used by default for Marketplace Upstash Redis) — no manual env var entry needed. Leave the custom prefix blank; `src/lib/ratelimit.ts` reads those exact names (with a fallback to `UPSTASH_REDIS_REST_URL`/`TOKEN` for a raw Upstash account not provisioned through Vercel).
3. For local development, check the **Development** environment box when connecting the integration (this disables the "Sensitive" flag on the token, since sensitive vars can't be pulled to a local `.env` file), then run `vercel env pull .env.local`.

If these env vars aren't set, rate limiting **fails open** (requests are allowed, a warning is logged) rather than breaking the app — so it's safe to deploy before the integration is connected, but the limiter won't actually do anything until it is.

---

## Prompt regression cases

`npm run test:prompts` checks that known questions still reach the right cards. Run it after changing a prompt, the card lookup or the model; cases are listed in [tests/prompt-regression.md](./tests/prompt-regression.md). It uses the AWS credentials in `.env.local` and costs a few cents at most. `npm run test:prompts:full` also prints full rulings and non-English answers from a local dev server for a person to read (about 25¢); use it for minor versions.

---

## What is stored in Upstash

The app uses one Upstash Redis database for three things. Nothing else is written to it.

| Data | Key | Value | Written when | Expires |
|---|---|---|---|---|
| Rate limit counters (`src/lib/ratelimit.ts`) | `yugiai:judge:<IP address>:<time window>` | Request count | Each request to either ruling endpoint | About 2 minutes |
| Cached rulings (`src/lib/cache.ts`) | `yugiai:ruling:v3:<hash>` | Answer text, the cards it used and the official Q&As shown with it | A streamed ruling finishes and qualifies (below) | 1 day |
| Official rulings data (`src/lib/officialRulings.ts`) | `yugiai:ygores:v2:card:<Konami id>`, `yugiai:ygores:v2:qa:<Q&A id>` | A card's English name, official notes and list of Q&A ids; a Q&A's English question and answer | A question names a card with a Konami id | 1 day |

The ruling hash covers the model ID, the ruling and card-extraction prompts, the official notes and Q&A headers, the language line, and the question (capitals and extra spaces ignored; punctuation counts), so changing the model or either prompt stops old answers from being served. The question itself is not stored, though an answer may restate it.

A ruling is cached only when:

- it came from `/api/judge-stream` (`/api/judge` neither reads nor writes the cache)
- the model finished normally
- card name extraction succeeded and text was found for **every** detected card
- every one of those cards appears to be mentioned in the question (it shares a word with it, a word's start, as in "Imperm", or a verb form, as in "Ashed" or "Veilered"). This guards against the extractor swapping in an unrelated card. Some nicknames ("Goth Mommy") and non-English card names fail the check, so those rulings are generated each time

The four predefined answers live in `src/lib/canned/`, not in Upstash. To retire every cached ruling at once, change the version in the key prefix in `src/lib/cache.ts`.

If Upstash is not configured, the cache is skipped and rate limiting is off.

---

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── judge/            # POST /api/judge — non-streaming ruling endpoint (dev/dummy mode)
│   │   └── judge-stream/     # POST /api/judge-stream — SSE streaming endpoint used by the live UI
│   ├── calculator/           # Opening Hand Calculator page
│   ├── judge/                # Judge ruling page
│   ├── sitemap.ts            # Sitemap (home and calculator; /judge is blocked in robots.txt)
│   └── page.tsx              # Landing page
├── components/
│   ├── CardList              # Detected card names with a hover/tap card-text preview
│   ├── AnimatedResponse      # Renders streamed ruling tokens as they arrive over SSE
│   ├── QaLinks               # Links to the official Q&As a ruling used
│   ├── HandCalculator        # Hypergeometric probability UI (Recharts, client-only)
│   ├── HomeQueryForm         # Landing-page query form; navigates to /judge?q=... on submit
│   ├── JudgeContent          # Reads ?q= param, opens the SSE connection to /api/judge-stream, renders response
│   ├── MillenniumBackground  # Decorative rotating Millennium Item background art
│   ├── QueryForm             # Shared ruling input form (client-side submit cooldown only — see note below)
│   ├── StageIndicator        # Shows pipeline stage progress (parse/extract/fetch/official rulings/reason/generate) while streaming
│   ├── ThemeProviderWrapper  # next-themes provider wrapper (system/dark/light)
│   └── ThemeToggle           # Dark/light mode switch
└── lib/
    ├── ai.ts                 # Bedrock client, two-stage pipeline — getJudgeRuling (non-streaming) + streamJudgeRuling (SSE)
    ├── canned/               # The four example answers in every language, with their cards and Q&As
    ├── cache.ts              # 1-day exact-match ruling cache (Upstash)
    ├── constants.ts          # System prompts (v0–v1_6_0), card extraction prompt
    ├── languages.ts          # Language list, prompt line and reminder for the language picker
    ├── officialRulings.ts    # Official Konami card notes and Q&As (db.ygoresources.com), cached in Upstash
    ├── ratelimit.ts          # Per-IP rate limiter (Upstash)
    ├── redis.ts              # Shared Upstash client
    ├── renderWithBold.tsx    # Renders **bold** markdown segments as JSX in ruling text
    ├── theme.ts              # Theme utilities
    ├── util.ts               # Model detection, input sanitisation, profanity filter
    ├── translations.ts       # Page text in 11 languages
    └── ygoprodeck.ts         # YGOPRODeck API client (card text, type, stats and Konami id)
```

> **Note:** `QueryForm`'s submit cooldown (`RATE_LIMIT_MS`) is a client-side, in-memory guard only — it prevents rapid double-submits from the same browser tab but is not enforced by either API route. Anyone calling `/api/judge-stream` or `/api/judge` directly bypasses it entirely.

---

## License

MIT — see [LICENSE](./LICENSE) for details.
