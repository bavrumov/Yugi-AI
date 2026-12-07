// Runs the cases in prompt-regression.md. Usage: npm run test:prompts [-- --rulings | --full]
// Light (default): card names, lookup, cache. --rulings adds the full rulings. --full (for minor versions)
// adds the rulings and the non-English answers too. Both read answers from the local dev server.
// Imports the app's TypeScript directly, which needs Node 22.18 or newer.
import { readFileSync } from 'node:fs';
import { BedrockRuntimeClient, InvokeModelCommand } from '@aws-sdk/client-bedrock-runtime';
import { CARD_EXTRACTION_MODEL, CARD_EXTRACTION_PROMPT } from '../src/lib/constants.ts';
import { expandNicknames, fetchCardText, isMentioned } from '../src/lib/ygoprodeck.ts';

process.loadEnvFile(new URL('../.env.local', import.meta.url));
const bedrock = new BedrockRuntimeClient({ region: process.env.AWS_REGION || 'us-east-1' });
const doc = readFileSync(new URL('./prompt-regression.md', import.meta.url), 'utf8');

// Data rows of the table under "## <title>"
const table = (title) => {
  const section = doc.split(/^## /m).find((s) => s.startsWith(`${title}\n`));
  const rows = (section ?? '').split('\n').filter((l) => l.startsWith('|')).slice(2);
  if (rows.length === 0) throw new Error(`No cases found under "${title}"`);
  return rows.map((l) => l.split('|').slice(1, -1).map((c) => c.trim()));
};

const asList = (names) => names.length ? [...names].sort().join('; ') : '(none)';
const lookup = async (name, question) => (await fetchCardText(name, question))?.split(' (')[0] ?? null;

// Mirrors extractCardNames in src/lib/ai.ts; keep the two in step
const extract = async (question) => {
  const res = await bedrock.send(new InvokeModelCommand({
    modelId: CARD_EXTRACTION_MODEL,
    contentType: 'application/json',
    accept: 'application/json',
    body: JSON.stringify({
      anthropic_version: 'bedrock-2023-05-31',
      max_tokens: 200,
      temperature: 0,
      system: CARD_EXTRACTION_PROMPT,
      messages: [{ role: 'user', content: question }],
    }),
  }));
  const raw = JSON.parse(new TextDecoder().decode(res.body)).content[0].text.trim();
  return JSON.parse(raw.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, ''));
};

let failures = 0;
const report = (label, got, want) => {
  const ok = got === want;
  if (!ok) failures++;
  console.log(ok ? 'ok  ' : 'FAIL', label.slice(0, 70), ok ? '' : `\n       expected: ${want}\n       got:      ${got}`);
};

console.log('Card names');
for (const [question, expected] of table('Card names')) {
  const found = [];
  const asked = expandNicknames(question);
  for (const name of await extract(asked)) {
    found.push((await lookup(name, asked)) ?? `${name} [not found]`);
  }
  const want = expected === '(none)' ? [] : expected.split(';').map((n) => n.trim());
  report(question, asList(found), asList(want));
}

console.log('\nLookup');
for (const [name, question, expected] of table('Lookup')) {
  report(`${name} / ${question}`, (await lookup(name, question)) ?? '(none)', expected);
}

console.log('\nCache safeguard');
for (const [card, question, expected] of table('Cache safeguard')) {
  report(`${card} / ${question}`, isMentioned(card, question) ? 'yes' : 'no', expected);
}

const full = process.argv.includes('--full');
const url = process.env.JUDGE_URL || 'http://localhost:3005';

// Prints the answer for a person to read; rulings vary, so these are not pass/fail.
// A missing answer is a failure, though: the app's rate limit (HTTP 429) is waited out and retried.
const post = (question, lang) => fetch(`${url}/api/judge-stream`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ query: question, ...(lang && { lang }) }),
});

const ask = async (question, expected, lang) => {
  let res = await post(question, lang);
  for (let attempt = 1; res.status === 429 && attempt <= 4; attempt++) {
    const wait = Number(res.headers.get('retry-after')) || 15 * attempt;
    console.log(`(rate limited, waiting ${wait}s)`);
    await new Promise((r) => setTimeout(r, wait * 1000));
    res = await post(question, lang);
  }
  const body = await res.text();
  const events = body.split('\n').filter((l) => l.startsWith('data: ')).map((l) => JSON.parse(l.slice(6)));
  const answer = events.map((e) => e.content ?? (e.type === 'error' ? e.message : '')).join('').trim();
  const source = events.some((e) => e.type === 'stage') ? 'fresh' : 'cached or pre-filled';
  const qa = events.some((e) => e.stage === 'official_qa') ? ', official Q&A checked' : '';
  const label = `${question}${lang ? ` [${lang}]` : ''}`;
  console.log(`\n=== ${label}\nShould say: ${expected}\n(${source}${qa}, HTTP ${res.status})\n${answer}`);
  if (!res.ok || !answer || events.some((e) => e.type === 'error')) {
    failures++;
    console.log(`FAIL no answer for "${label}"${res.ok ? '' : `: ${body.slice(0, 200)}`}`);
  }
};

if (full || process.argv.includes('--rulings')) {
  for (const [question, expected] of table('Rulings')) await ask(question, expected);
}

if (full) {
  console.log('\nLanguages (read each answer: right language, card names in English, same ruling as English)');
  for (const [question, lang, expected] of table('Languages')) await ask(question, expected, lang);
}

console.log(`\n${failures} failure(s)`);
process.exitCode = failures ? 1 : 0;
