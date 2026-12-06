'use client';

import { Fragment } from 'react';
import CardList, { DetectedCards } from '@/components/CardList';

export interface Stage {
  id: string;
  message: string;
  status: 'active' | 'complete';
}

interface StageIndicatorProps {
  stages: Stage[];
  detected?: DetectedCards | null;
}

export default function StageIndicator({ stages, detected }: StageIndicatorProps) {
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
            <span>{stage.message}</span>
          </div>
          {stage.id === 'extract_cards' && detected && (
            <div className="pl-5">
              <CardList {...detected} />
            </div>
          )}
        </Fragment>
      ))}
    </div>
  );
}
