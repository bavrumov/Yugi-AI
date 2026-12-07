'use client';

import { useEffect, useRef, useState } from 'react';
import { useT } from '@/components/LanguageProvider';
import type { YGOCard } from '@/lib/ygoprodeck';

export interface DetectedCards {
  cards: YGOCard[];
  missing: string[];
}

// Names of the cards a ruling is based on. Hover (mouse) or tap shows the card text.
export default function CardList({ cards, missing }: DetectedCards) {
  const t = useT();
  const [openName, setOpenName] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  // Touch screens also fire hover-like events, so remember what kind of press it was
  const pointer = useRef('');
  const open = cards.find((c) => c.name === openName);

  useEffect(() => {
    if (!openName) return;
    const onPress = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpenName(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenName(null);
    };
    document.addEventListener('pointerdown', onPress);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPress);
      document.removeEventListener('keydown', onKey);
    };
  }, [openName]);

  return (
    <div
      ref={ref}
      className="relative"
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpenName(null)}
    >
      <ul className="flex flex-wrap gap-2">
        {cards.map((card) => (
          <li key={card.name}>
            <button
              type="button"
              aria-expanded={openName === card.name}
              className="rounded-full border border-blue-300 dark:border-blue-700 px-3 py-1 text-sm text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/40"
              onPointerEnter={(e) => e.pointerType === 'mouse' && setOpenName(card.name)}
              onPointerDown={(e) => { pointer.current = e.pointerType; }}
              onClick={() => {
                const byMouse = pointer.current === 'mouse';
                pointer.current = '';
                setOpenName((name) => (name === card.name && !byMouse ? null : card.name));
              }}
            >
              {card.name}
            </button>
          </li>
        ))}
        {missing.map((name) => (
          <li
            key={`missing-${name}`}
            className="rounded-full border border-dashed border-gray-300 dark:border-gray-600 px-3 py-1 text-sm text-gray-500 dark:text-gray-400"
          >
            {t('cardNoText', { name })}
          </li>
        ))}
      </ul>
      {open && (
        // Floats over the answer so opening it doesn't move the page. pt-2 rather than
        // a margin keeps the mouse inside this element on the way down to the text.
        <div className="absolute left-0 right-0 top-full z-20 pt-2">
          <div className="max-h-64 overflow-y-auto rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 p-4 text-sm shadow-lg">
            <div className="font-semibold text-gray-900 dark:text-gray-100">{open.name}</div>
            <div className="mb-2 text-xs text-gray-500 dark:text-gray-400">
              {open.type}
              {open.stats && <> · {open.stats}</>}
            </div>
            <p className="whitespace-pre-line text-gray-800 dark:text-gray-200">{open.desc}</p>
          </div>
        </div>
      )}
    </div>
  );
}
