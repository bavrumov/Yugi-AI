// Type only: officialRulings uses Redis and must stay out of the browser bundle
import type { OfficialQa } from '@/lib/officialRulings';

const SHORT = 60;

// The official Q&As the ruling was given, each opening on db.ygoresources.com
export default function QaLinks({ qas }: { qas: OfficialQa[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {qas.map((qa) => (
        <li key={qa.id}>
          <a
            href={`https://db.ygoresources.com/qa#${qa.id}`}
            target="_blank"
            rel="noopener noreferrer"
            title={qa.question}
            className="inline-block max-w-full rounded-full border border-emerald-300 dark:border-emerald-700 px-3 py-1 text-sm text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-900/40"
          >
            Q&amp;A {qa.id}: {qa.question.length > SHORT ? `${qa.question.slice(0, SHORT).trimEnd()}…` : qa.question} ↗
          </a>
        </li>
      ))}
    </ul>
  );
}
