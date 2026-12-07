import type { Metadata } from 'next';
import Link from 'next/link';
import HandCalculator from '@/components/HandCalculator';
import T from '@/components/T';

export const metadata: Metadata = {
  title: 'Yu-Gi-Oh! Opening Hand Calculator',
  description: 'Free Yu-Gi-Oh! opening hand calculator. Hypergeometric odds of drawing your starters and avoiding bricks, for 40 to 60 card decks, going first or second.',
  alternates: { canonical: '/calculator' },
  openGraph: { url: '/calculator', title: 'Yu-Gi-Oh! Opening Hand Calculator' },
};

export default function CalculatorPage() {
  return (
    <>
      <div className="self-start w-full flex items-center justify-between mt-2 sm:mt-0 mb-6">
        <Link
          href="/"
          className="flex items-center text-blue-600 dark:text-blue-400 hover:underline"
        >
          <span className="mr-1">←</span> <T k="backHome" />
        </Link>
        <Link
          href="/judge"
          className="flex items-center text-blue-600 dark:text-blue-400 hover:underline"
        >
          <T k="askJudge" /> <span className="ml-1">→</span>
        </Link>
      </div>

      <HandCalculator />
    </>
  );
}
