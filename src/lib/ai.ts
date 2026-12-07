import { BedrockRuntimeClient, InvokeModelCommand, InvokeModelWithResponseStreamCommand } from "@aws-sdk/client-bedrock-runtime";
import {
  CARD_EXTRACTION_MODEL,
  CARD_EXTRACTION_PROMPT,
  DEFAULT_CLAUDE_MODEL,
  JUDGE_SYSTEM_PROMPT_v1_6_0,
} from "./constants";
import { CannedRuling, getCannedRuling } from "./canned";
import { languageInstruction, languageReminder } from "./languages";
import { getCachedRuling, rulingCacheKey, setCachedRuling } from "./cache";
import { expandNicknames, fetchMultipleCards, YGOCard } from "./ygoprodeck";
import { fetchOfficialQas, OFFICIAL_NOTES_HEADER, OFFICIAL_QA_HEADER, OfficialQa } from "./officialRulings";
import { isClaudeModel, isDeepseekModel, isGeminiModel } from "./util";

export const JUDGE_SYSTEM_PROMPT = JUDGE_SYSTEM_PROMPT_v1_6_0;

// Initialize the AWS Bedrock client
const bedrockClient = new BedrockRuntimeClient({
  region: process.env.AWS_REGION || "us-east-1",
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
  },
});

// Helper function to prepare model-specific payload
const prepareModelPayload = (modelId: string, systemPrompt: string, query: string) => {
  // Format for Claude models
  if (isClaudeModel()) {
    return JSON.stringify({
      anthropic_version: "bedrock-2023-05-31",
      max_tokens: 1500,
      temperature: 0.1, // Add this line to lower output randomness and increase correctness, perfect for /judge
      top_p: 0.9,
      system: systemPrompt,
      messages: [{ role: "user", content: query }]
    });
  }
  // Format for DeepSeek models
  else if (isDeepseekModel()) {
    return JSON.stringify({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: query }
      ],
      max_tokens: 8000, // R1 burns tokens on chain-of-thought before producing content
      temperature: 0.1 // Lowers output randomness and increase correctness, perfect for /judge
    });
  }
  // Format for Google Gemini models, UNUSED
  else if (isGeminiModel()) {
    return JSON.stringify({
      contents: [
        { role: "system", parts: [{ text: systemPrompt }] },
        { role: "user", parts: [{ text: query }] }
      ],
      generation_config: {
        max_output_tokens: 1000,
        temperature: 0.2
      }
    });
  }
  
  throw new Error(`Unsupported model: ${modelId}`);
};

// Extract text from model-specific response
const extractResponseText = (modelId: string, responseBody: any) => {
  try {
    if (isClaudeModel()) {
      return JSON.parse(responseBody).content[0].text;
    } else if (isGeminiModel()) {
      return JSON.parse(responseBody).candidates[0].content.parts[0].text;
    } else if (isDeepseekModel()) {
      const msg = JSON.parse(responseBody).choices[0].message;
      return msg.content ?? msg.reasoning_content ?? null;
    }
    
    throw new Error(`Unsupported model response format: ${modelId}`);
  } catch (error) {
    console.error("Error extracting response text:", error);
    return "Sorry, I couldn't process your request. Please try again.";
  }
};

// Stage 1: Extract canonical card names from the user query via Haiku
// Returns null when extraction itself fails, as opposed to finding no cards
export async function extractCardNames(query: string): Promise<string[] | null> {
  try {
    const payload = JSON.stringify({
      anthropic_version: "bedrock-2023-05-31",
      max_tokens: 200,
      temperature: 0,
      system: CARD_EXTRACTION_PROMPT,
      messages: [{ role: "user", content: query }]
    });

    const command = new InvokeModelCommand({
      modelId: CARD_EXTRACTION_MODEL,
      contentType: "application/json",
      accept: "application/json",
      body: payload
    });

    const response = await bedrockClient.send(command);
    const responseBody = new TextDecoder().decode(response.body);
    const raw = JSON.parse(responseBody).content[0].text.trim();
    const text = raw.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
    const cardNames = JSON.parse(text);
    if (!Array.isArray(cardNames)) return null;
    console.log("Extracted card names:", cardNames);
    return cardNames;
  } catch (error) {
    console.error("Error extracting card names:", error);
    return null; // Graceful fallback — ruling call proceeds without injection
  }
}

// Get ruling from AI model
export async function getJudgeRuling(query: string, lang?: string): Promise<string> {
  // The four example questions have stored answers
  const canned = getCannedRuling(query, lang);
  if (canned) return canned.ruling;
  // Otherwise, get the ruling from the model
  try {
    // Stage 1: Extract card names via Haiku
    const question = expandNicknames(query);
    const cardNames = await extractCardNames(question);

    // Stage 2: Fetch card text from YGOPRODeck (parallel)
    const { context: cardContext, cards } = await fetchMultipleCards(cardNames ?? [], question);
    const { context: officialQas } = await fetchOfficialQas(cards);

    // Stage 3: Build augmented system prompt and call the ruling model
    const modelId = process.env.AI_MODEL || DEFAULT_CLAUDE_MODEL;
    const augmentedSystemPrompt = [JUDGE_SYSTEM_PROMPT, cardContext, officialQas, languageInstruction(lang)]
      .filter(Boolean)
      .join("\n\n");

    const payload = prepareModelPayload(modelId, augmentedSystemPrompt, [question, languageReminder(lang)].filter(Boolean).join('\n\n'));

    const command = new InvokeModelCommand({
      modelId: modelId,
      contentType: "application/json",
      accept: "application/json",
      body: payload
    });

    const response = await bedrockClient.send(command);

    // Convert the UInt8Array to string
    const responseBody = new TextDecoder().decode(response.body);
    console.log("Model response (first 300 chars):", responseBody.substring(0, 300));

    return extractResponseText(modelId, responseBody);
  } catch (error) {
    console.error("Error getting ruling:", error);
    return "Sorry, I couldn't process your request. Please try again.";
  }

}

export type StreamEvent =
  | { type: 'stage'; stage: string; message: string }
  | { type: 'token'; content: string }
  | { type: 'cards'; cards: YGOCard[]; missing: string[] }
  | { type: 'qas'; qas: OfficialQa[] }
  | { type: 'complete' }
  | { type: 'error'; message: string };

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Plays a stored answer through the same steps a real ruling shows, with short pauses
// so each one is visible, then sends the text in small pieces like the model would
async function* replayCannedRuling({ ruling, cards, qas }: CannedRuling): AsyncGenerator<StreamEvent> {
  yield { type: 'stage', stage: 'parse_query', message: 'Understanding question...' };
  await pause(500);
  const cardMsg = cards.length > 0
    ? `Detected ${cards.length} card${cards.length !== 1 ? 's' : ''}...`
    : 'Parsing card context...';
  yield { type: 'stage', stage: 'extract_cards', message: cardMsg };
  await pause(400);
  if (cards.length > 0) yield { type: 'cards', cards, missing: [] };
  yield { type: 'stage', stage: 'fetch_cards', message: 'Fetching official card text...' };
  await pause(400);
  if (cards.some((c) => c.konamiId)) {
    yield { type: 'stage', stage: 'official_qa', message: 'Checking official rulings...' };
    await pause(400);
    if (qas.length > 0) yield { type: 'qas', qas };
  }
  yield { type: 'stage', stage: 'reasoning', message: 'Applying PSCT logic...' };
  await pause(700);
  yield { type: 'stage', stage: 'generate', message: 'Generating ruling...' };
  // Array.from splits by character, so Japanese, Chinese and Korean text isn't cut mid-character
  const chars = Array.from(ruling);
  for (let i = 0; i < chars.length; i += 12) {
    yield { type: 'token', content: chars.slice(i, i + 12).join('') };
    await pause(15);
  }
  yield { type: 'complete' };
}

export async function* streamJudgeRuling(query: string, lang?: string): AsyncGenerator<StreamEvent> {
  const canned = getCannedRuling(query, lang);
  if (canned) {
    yield* replayCannedRuling(canned);
    return;
  }

  const question = expandNicknames(query);
  const modelId = process.env.AI_MODEL || DEFAULT_CLAUDE_MODEL;
  const cacheKey = rulingCacheKey(modelId, [JUDGE_SYSTEM_PROMPT, CARD_EXTRACTION_PROMPT, OFFICIAL_NOTES_HEADER, OFFICIAL_QA_HEADER, languageInstruction(lang)].filter(Boolean), question);
  const cached = await getCachedRuling(cacheKey);
  if (cached) {
    console.log('[judge-stream] cache hit');
    if (cached.cards.length > 0) yield { type: 'cards', cards: cached.cards, missing: [] };
    if (cached.qas?.length) yield { type: 'qas', qas: cached.qas };
    yield { type: 'token', content: cached.ruling };
    yield { type: 'complete' };
    return;
  }

  try {
    yield { type: 'stage', stage: 'parse_query', message: 'Understanding question...' };

    const extractedNames = await extractCardNames(question);
    const cardNames = extractedNames ?? [];
    const cardMsg = cardNames.length > 0
      ? `Detected ${cardNames.length} card${cardNames.length !== 1 ? 's' : ''}...`
      : 'Parsing card context...';
    yield { type: 'stage', stage: 'extract_cards', message: cardMsg };

    const { context: cardContext, cards, missing, unmentioned } = await fetchMultipleCards(cardNames, question);
    if (cards.length > 0 || missing.length > 0) yield { type: 'cards', cards, missing };
    yield { type: 'stage', stage: 'fetch_cards', message: 'Fetching official card text...' };

    // Card notes need one card with a Konami id; Q&As need two (handled in the lookup)
    let officialQas = '';
    let qas: OfficialQa[] = [];
    if (cards.some((c) => c.konamiId)) {
      yield { type: 'stage', stage: 'official_qa', message: 'Checking official rulings...' };
      ({ context: officialQas, qas } = await fetchOfficialQas(cards));
      if (qas.length > 0) {
        console.log('[judge-stream] official Q&As:', qas.map((q) => q.id).join(', '));
        yield { type: 'qas', qas };
      }
      if (officialQas) console.log('[judge-stream] official notes + Q&A chars:', officialQas.length);
    }

    const augmentedSystemPrompt = [JUDGE_SYSTEM_PROMPT, cardContext, officialQas, languageInstruction(lang)]
      .filter(Boolean)
      .join("\n\n");

    const payload = prepareModelPayload(modelId, augmentedSystemPrompt, [question, languageReminder(lang)].filter(Boolean).join('\n\n'));

    const command = new InvokeModelWithResponseStreamCommand({
      modelId,
      contentType: 'application/json',
      accept: 'application/json',
      body: payload,
    });

    yield { type: 'stage', stage: 'reasoning', message: 'Applying PSCT logic...' };

    const streamResponse = await bedrockClient.send(command);

    // Always show generate stage before tokens start arriving
    yield { type: 'stage', stage: 'generate', message: 'Generating ruling...' };

    // For DeepSeek R1: suppress tokens while inside the hidden <think> block
    let inThinkBlock = isDeepseekModel();
    let thinkBuffer = '';
    let firstChunk = true;
    // Collected for the cache
    let ruling = '';
    let stopReason: string | null = null;

    for await (const event of streamResponse.body!) {
      if (!('chunk' in event) || !event.chunk?.bytes) continue;

      const chunkText = new TextDecoder().decode(event.chunk.bytes);
      let token: string | null = null;

      try {
        const parsed = JSON.parse(chunkText);
        if (firstChunk) {
          console.log('[judge-stream] first chunk:', JSON.stringify(parsed).slice(0, 200));
          firstChunk = false;
        }
        stopReason = parsed.choices?.[0]?.stop_reason ?? parsed.delta?.stop_reason ?? stopReason;
        if (isClaudeModel()) {
          if (parsed.type === 'content_block_delta' && parsed.delta?.type === 'text_delta') {
            token = parsed.delta.text;
          }
        } else if (isDeepseekModel()) {
          // Try streaming delta format first, fall back to full message format
          const choice = parsed.choices?.[0];
          token = choice?.delta?.content ?? choice?.message?.content ?? null;
        }
      } catch {
        continue;
      }

      if (token === null || token === '') continue;

      if (!inThinkBlock) {
        ruling += token;
        yield { type: 'token', content: token };
      } else {
        // Buffer until </think> tag is fully received
        thinkBuffer += token;
        const closeIdx = thinkBuffer.indexOf('</think>');
        if (closeIdx !== -1) {
          inThinkBlock = false;
          const remaining = thinkBuffer.substring(closeIdx + '</think>'.length).replace(/^\n+/, '');
          if (remaining) {
            ruling += remaining;
            yield { type: 'token', content: remaining };
          }
          thinkBuffer = '';
        } else if (thinkBuffer.length > 50 && !thinkBuffer.startsWith('<think>')) {
          // No think block present — emit buffered content directly
          inThinkBlock = false;
          ruling += thinkBuffer;
          yield { type: 'token', content: thinkBuffer };
          thinkBuffer = '';
        }
      }
    }

    // Only cache answers that finished normally, had the text of every detected card,
    // and where each of those cards is one the question seems to mention
    const finished = stopReason === 'stop' || stopReason === 'end_turn';
    const trustedCards = extractedNames !== null && missing.length === 0 && unmentioned.length === 0;
    if (!trustedCards) console.warn('[judge-stream] not caching, missing:', missing, 'not in question:', unmentioned);
    if (finished && trustedCards && ruling.trim()) {
      await setCachedRuling(cacheKey, { ruling: ruling.trim(), cards, ...(qas.length > 0 && { qas }) });
    }

    yield { type: 'complete' };
  } catch (error) {
    console.error('Error in streamJudgeRuling:', error);
    yield { type: 'error', message: 'Failed to process your request. Please try again.' };
  }
}

// Dummy endpoint, just dumps the request or returns a constant response
export async function getDummyJudgeRuling(query: string, lang?: string): Promise<string> {
  const canned = getCannedRuling(query, lang);
  if (canned) return canned.ruling;
  const modelId = process.env.AI_MODEL || DEFAULT_CLAUDE_MODEL;
  // Otherwise, just return the query
  const payload = prepareModelPayload(modelId, JUDGE_SYSTEM_PROMPT, query);
  return payload;
}
