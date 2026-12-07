# Cost per ruling (CPR) analysis

Detailed figures behind the summary in the [README](../README.md#cost-per-ruling).

Every ruling query triggers two Bedrock calls: one Haiku 4.5 call for card name extraction, and one DeepSeek R1 call for the ruling itself. The breakdown below is from May 2026 (28 rulings, real billing and CloudWatch logs); later months are under [Monthly actuals](#monthly-actuals-maynovember-2026).

### Model pricing (AWS Bedrock cross-region inference profile)

| Model | Input | Output |
|---|---|---|
| DeepSeek R1 | $1.35 / 1M tokens | $5.40 / 1M tokens |
| Claude Haiku 4.5 | ~$1.10 / 1M tokens | ~$5.50 / 1M tokens |

### Average tokens per ruling

| Stage | Model | Avg Input Tokens | Avg Output Tokens | Avg Total |
|---|---|---|---|---|
| Card extraction | Haiku 4.5 | 312 | 22 | 334 |
| Ruling | DeepSeek R1 | 1,070 | 969 | 2,039 |
| **Per ruling total** | | **1,382** | **991** | **2,373** |

The R1 output token count includes internal `<think>` reasoning tokens before the final answer — these are billed but not shown to the user.

### Input token composition (DeepSeek R1 calls)

The 1,070 average input tokens are not the user's question — they are overwhelmingly overhead:

| Component | Tokens | % of input | Notes |
|---|---|---|---|
| System prompt (fixed) | ~942 | ~88% | Judge persona, ruling principles, PSCT edge cases, response format |
| Card context (variable) | ~96 | ~9% | Official card text fetched from YGOPRODeck per card mentioned; range 0–220 tokens (0–3 cards) |
| User query | ~32 | ~3% | Avg 129 chars; range 65–227 chars across observed queries |

**System prompt to user query ratio: ~29:1.** The user's question accounts for roughly 3 cents of every dollar spent on input tokens. The fixed system prompt is the dominant cost driver and is identical on every single call.

### Per-ruling cost breakdown

| Stage | Input cost | Output cost | Subtotal |
|---|---|---|---|
| Haiku 4.5 (extraction) | 312 × $1.10/M = $0.000343 | 22 × $5.50/M = $0.000121 | **$0.000464** |
| DeepSeek R1 (ruling) | 1,070 × $1.35/M = $0.001445 | 969 × $5.40/M = $0.005233 | **$0.006678** |
| **Total CPR** | | | **~$0.0071** |

### Scale projections

| Monthly rulings | Estimated monthly cost |
|---|---|
| 28 (current) | ~$0.20 |
| 500 | ~$3.55 |
| 5,000 | ~$35.50 |
| 14,000 | ~$99.40 |

At current traffic the app costs less than a quarter per day.

### Note on prompt caching

Anthropic's Claude models on Bedrock support prompt caching — repeated identical prompt prefixes are stored server-side and re-read at ~10% of the normal input token cost. Since the system prompt is 88% of every R1 input call and is identical on every request, caching it would cut input costs significantly. However, **DeepSeek R1 on Bedrock does not support prompt caching** — it is an Anthropic-only feature. Switching to Claude Haiku 4.5 for rulings and enabling caching would reduce per-ruling cost to ~$0.0042, but at the expense of R1's superior chain-of-thought reasoning quality. DeepSeek R1 remains the production model.

### Estimate for 1.6.0 (napkin math)

1.6.0 adds input tokens only. Measured against August 2026 (version 1.3.3)'s average R1 input of 1,151 tokens:

| Change | Extra input tokens | When |
|---|---|---|
| Longer system prompt (Ash "includes" rule, Quick Effect windows, activation vs effect negation, Continuous Spells) | ~+315 (945 → 1,260) | Every ruling |
| Card type and monster stats in the card text | ~+10 per monster | Every ruling with monsters |
| Official Q&As | ~150–600, about 250 typical | Only when 2+ cards share a Q&A (5 of the 11 two-card test questions did) |
| Language reminder | ~6 | Non-English only |

Typical new R1 input: about 1,151 + 315 + 20 + ~100 (Q&A, averaged over all rulings) ≈ **1,590 tokens**, so +440 × $1.35/M ≈ **+$0.0006 per ruling**. CPR goes from about $0.0070 to about **$0.0076**. The worst case, with a full Q&A block, is about $0.0083. Output tokens are assumed unchanged. Check the real figure with the monthly billing method under Monthly actuals once 1.6.0 has run for a while.

### Estimate for 1.6.1 (napkin math)

1.6.1 adds each found card's official notes: about 20–150 tokens per card (Effect Veiler ~20, Ash Blossom ~95, Primite Lordly Lode ~105, Sky Striker Ace = Zero ~145 including its Japanese heading; some cards have none in English). Most questions name one or two cards, so about **+120 input tokens** on a typical ruling: 120 × $1.35/M ≈ **+$0.00016**. CPR goes from about $0.0076 to about **$0.0078**. The worst case (3 cards with full notes plus a full Q&A block, about +1,400 tokens over 1.5.0's input) is about $0.0089, still under 1¢.

### Monthly actuals (May–November 2026)

CPR here is measured directly from AWS billing (total Bedrock + tax for the month ÷ ruling count from CloudWatch), which is the ground truth figure — it captures both the Haiku and DeepSeek stages plus tax without relying on averaged token estimates.

| Month | Version(s) live | Rulings | Total AWS cost | **CPR (billing-derived)** |
|---|---|---|---|---|
| May | 1.2.0 (May 1–9), then 1.3.0–1.3.2 from May 10 | 28 | ~$0.20 | ~$0.0071 |
| July | 1.3.3 | 70 | $0.7008 | **$0.0100** |
| August | 1.3.3 | 30 | $0.2100 | **$0.0070** |
| September | 1.3.3 (Sep 1–13), 1.3.4 from Sep 14 | 15 | $0.1028 | **$0.0069** |
| October | 1.3.4 | 57 | $0.5244 | **$0.0092** |
| November | 1.3.4 | 77 | $0.6539 | **$0.0085** |
| **May–November** | | **277** | **$2.3919** | **$0.0086** |

Versions come from `package.json` in the git history (the date each version reached `main`, which Vercel deploys). From May 10 to December 5 every version used the same ruling prompt (`v1_3_1`) and the same models; 1.3.3 and 1.3.4 changed build warnings, dependencies and rate limiting, not rulings. So May (from the 10th) to November are directly comparable, and month-to-month changes in CPR come from answer length (output tokens), not from app changes. 1.4.0–1.6.1 all shipped on December 5–6, so December is the first month that will show the 1.6.x prompt and official rulings.

June is not included (no figures were recorded for it). Total AWS cost is Bedrock (DeepSeek R1) + Claude Haiku 4.5 + tax; September's $0.05 Cost Explorer API charge (from running the cost report) is left out. Rulings are DeepSeek R1 calls in CloudWatch, which also include local test runs against the production AWS account; cached answers and the four canned answers make no calls and are not counted.

> **Methodology note:** the production UI calls `/api/judge-stream`, which issues Bedrock's `InvokeModelWithResponseStreamCommand` — logged under `operation = "InvokeModelWithResponseStream"`, not `"InvokeModel"`. CloudWatch Insights queries that filter on `InvokeModel` alone will silently miss most real rulings (in August, only 2 of 30 rulings were non-streaming — a query scoped to `InvokeModel` would have overstated CPR by ~15×). Always match both operations when querying `yugiai-judge`.

**Average tokens per ruling, by month:**

| Month | Haiku in / out | DeepSeek in / out | Total tokens/ruling |
|---|---|---|---|
| May | 312 / 22 | 1,070 / 969 | 2,373 |
| July | 372 / 25 | 1,219 / 1,315 | 2,931 |
| August | 329 / 15 | 1,151 / 864 | 2,359 |
| September | 331 / 20 | 1,182 / 762 | 2,295 |
| October | 327 / 30 | 1,157 / 1,189 | 2,703 |
| November | 325 / 20 | 1,160 / 1,076 | 2,581 |

July's CPR spike over May/August tracks directly to DeepSeek output tokens: a cluster of complex OCG chain-timing questions (organic traffic, largely in Chinese — see the app's CloudWatch logs for `modelId like "deepseek"`) drove individual rulings as high as 4,600 output tokens, well above the ~900–1,300 token norm, since R1's chain-of-thought reasoning scales with how many chain links and interactions it has to work through. October and November show the same pattern: input stayed flat (~1,160) while average output rose to ~1,100–1,200, with single rulings up to 3,138 (October) and 5,547 (November) output tokens.

September's billing matches the token math exactly: 15 × (1,182 × $1.35/M + 762 × $5.40/M) = $0.0857, the Bedrock line on the bill.

### Updating this page

Run the `yugi-costs` report (Cost Explorer by service, plus a CloudWatch Logs Insights query on `yugiai-judge` matching both `InvokeModel` and `InvokeModelWithResponseStream`), then add a row to both monthly tables.
