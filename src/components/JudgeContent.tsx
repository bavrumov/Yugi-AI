'use client';

import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import QueryForm from '@/components/QueryForm';
import AnimatedResponse from '@/components/AnimatedResponse';
import StageIndicator, { Stage } from '@/components/StageIndicator';
import CardList, { DetectedCards } from '@/components/CardList';
import QaLinks from '@/components/QaLinks';
import type { OfficialQa } from '@/lib/officialRulings';
import { useLanguage, useT } from '@/components/LanguageProvider';
import { renderWithBold } from '@/lib/renderWithBold';

export default function JudgeContent() {
  const searchParams = useSearchParams();
  const { lang, ready: languageReady } = useLanguage();
  const t = useT();
  const [query, setQuery] = useState('');
  const [cannedResponse, setCannedResponse] = useState('');
  const [streamingText, setStreamingText] = useState('');
  const [stages, setStages] = useState<Stage[]>([]);
  const [detected, setDetected] = useState<DetectedCards | null>(null);
  const [qas, setQas] = useState<OfficialQa[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  // True until the whole answer has arrived; isLoading ends at the first stage event
  const [isBusy, setIsBusy] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const queryParam = searchParams.get('q');
    if (!queryParam || !languageReady) return;
    setQuery(queryParam);
    fetchStreamingRuling(queryParam);
    return () => abortRef.current?.abort();
  }, [searchParams, languageReady]);

  const fetchStreamingRuling = async (queryText: string) => {
    // Cancel any in-flight request before starting a new one
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setIsLoading(true);
    setIsBusy(true);
    setCannedResponse('');
    setStreamingText('');
    setStages([]);
    setDetected(null);
    setQas([]);

    try {
      const res = await fetch('/api/judge-stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: queryText, lang }),
        signal: controller.signal,
      });

      if (res.status === 400 || res.status === 429) {
        const { error } = await res.json();
        setCannedResponse(res.status === 429 ? t('errTooMany') : error);
        setIsLoading(false);
        return;
      }
      if (!res.ok || !res.body) throw new Error('Failed to fetch ruling');

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let hasStages = false;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const messages = buffer.split('\n\n');
        buffer = messages.pop() ?? '';

        for (const message of messages) {
          if (!message.startsWith('data: ')) continue;
          try {
            const event = JSON.parse(message.slice(6));

            if (event.type === 'stage') {
              hasStages = true;
              setIsLoading(false);
              setStages((prev) => {
                const updated = prev.map((s) =>
                  s.status === 'active' ? { ...s, status: 'complete' as const } : s
                );
                return [...updated, { id: event.stage, message: event.message, status: 'active' as const }];
              });
            } else if (event.type === 'cards') {
              setDetected({ cards: event.cards, missing: event.missing });
            } else if (event.type === 'qas') {
              setQas(event.qas);
            } else if (event.type === 'token') {
              setIsLoading(false);
              if (!hasStages) {
                setCannedResponse(event.content);
              } else {
                setStreamingText((prev) => prev + event.content);
              }
            } else if (event.type === 'complete') {
              setIsLoading(false);
              setStages((prev) =>
                prev.map((s) => s.status === 'active' ? { ...s, status: 'complete' as const } : s)
              );
            } else if (event.type === 'error') {
              setIsLoading(false);
              if (hasStages) {
                setStreamingText(t('errGeneric'));
              } else {
                setCannedResponse(t('errGeneric'));
              }
            }
          } catch {
            // Skip malformed SSE event
          }
        }
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      console.error('Error:', error);
      setCannedResponse(t('errGeneric'));
      setIsLoading(false);
    } finally {
      // A newer request may have replaced this one; leave its busy state alone
      if (abortRef.current === controller) setIsBusy(false);
    }
  };

  const handleSubmit = async (queryText: string) => {
    setQuery(queryText);
    // A new ?q= triggers the effect above, so only fetch here when the URL won't change
    if (searchParams.get('q') === queryText) {
      await fetchStreamingRuling(queryText);
      return;
    }
    const url = new URL(window.location.href);
    url.searchParams.set('q', queryText);
    window.history.pushState({}, '', url);
  };

  const hasResponse = Boolean(cannedResponse || streamingText || stages.length > 0);

  return (
    <div className="w-full max-w-2xl mb-8">
      <div className="bg-white/80 dark:bg-gray-800/80 rounded-lg p-6 shadow-md backdrop-blur-sm">
        <h2 className="text-2xl font-semibold mb-4">{t('askJudge')}</h2>
        <QueryForm onSubmit={handleSubmit} isLoading={isBusy} initialQuery={query} />
      </div>
      {(isLoading || hasResponse) && <div className="h-8"></div>}
      {(isLoading || hasResponse) && (
        <div className="w-full max-w-2xl">
          {isLoading ? (
            <div className="bg-white/80 dark:bg-gray-800/80 rounded-lg p-6 shadow-md backdrop-blur-sm animate-pulse">
              <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2 mb-2"></div>
              <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-5/6"></div>
            </div>
          ) : cannedResponse ? (
            <>
              {/* Cached answers skip the progress steps but still show their cards */}
              {(detected || qas.length > 0) && (
                <div className="relative z-20 mb-4 space-y-2 bg-white/80 dark:bg-gray-800/80 rounded-lg p-4 shadow-md backdrop-blur-sm">
                  {detected && <CardList {...detected} />}
                  {qas.length > 0 && <QaLinks qas={qas} />}
                </div>
              )}
              <AnimatedResponse response={cannedResponse} />
            </>
          ) : (
            <div className="bg-white/80 dark:bg-gray-800/80 rounded-lg p-6 shadow-md backdrop-blur-sm">
              {stages.length > 0 && (
                <div className={streamingText ? 'mb-4 pb-4 border-b border-gray-200 dark:border-gray-700' : ''}>
                  <StageIndicator stages={stages} detected={detected} qas={qas} />
                </div>
              )}
              {streamingText && (
                <p className="whitespace-pre-wrap text-gray-900 dark:text-gray-100">
                  {renderWithBold(streamingText.trimStart())}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
