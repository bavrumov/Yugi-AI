'use client';

import { Fragment } from 'react';
import CardList, { DetectedCards } from '@/components/CardList';
import QaLinks from '@/components/QaLinks';
import type { OfficialQa } from '@/lib/officialRulings';
import { useT } from '@/components/LanguageProvider';
import type { TranslationKey } from '@/lib/translations';

export interface Stage {
  id: string;
  message: string;
  status: 'active' | 'complete';
}

interface StageIndicatorProps {
  stages: Stage[];
  detected?: DetectedCards | null;
  qas?: OfficialQa[];
}

const STAGE_KEYS: Record<string, TranslationKey> = {
  parse_query: 'stageParse',
  fetch_cards: 'stageFetch',
  official_qa: 'stageOfficialQa',
  reasoning: 'stageReasoning',
  generate: 'stageGenerate',
};

export default function StageIndicator({ stages, detected, qas }: StageIndicatorProps) {
  const t = useT();

  // The server sends English; the step id picks the translation. Unknown ids keep the server text.
  const label = (stage: Stage) => {
    if (stage.id === 'extract_cards') {
      const count = stage.message.match(/\d+/);
      return count ? t('stageDetected', { n: Number(count[0]) }) : t('stageParsing');
    }
    const key = STAGE_KEYS[stage.id];
    return key ? t(key) : stage.message;
  };

  return (
    <div className="space-y-1.5">
      {stages.map((stage) => (
        <Fragment key={stage.id}>
          <div
            className={`flex items-center gap-2 text-sm transition-colors duration-300 ${
              stage.status === 'complete'
                ? 'text-gray-400 dark:text-gray-500'
                : 'text-gray-800 dark:text-gray-200'
            }`}
          >
            {stage.status === 'complete' ? (
              <span className="text-green-500 dark:text-green-400 w-3 shrink-0">✓</span>
            ) : (
              <span className="inline-block w-2 h-2 rounded-full bg-yellow-500 dark:bg-yellow-400 animate-pulse shrink-0 ml-0.5" />
            )}
            <span>{label(stage)}</span>
          </div>
          {stage.id === 'extract_cards' && detected && (
            <div className="pl-5">
              <CardList {...detected} />
            </div>
          )}
          {stage.id === 'official_qa' && qas && qas.length > 0 && (
            <div className="pl-5">
              <QaLinks qas={qas} />
            </div>
          )}
        </Fragment>
      ))}
    </div>
  );
}
