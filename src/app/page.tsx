import Link from 'next/link';
import { APP_NAME } from '@/lib/constants';
import HomeQueryForm from '@/components/HomeQueryForm';
import T from '@/components/T';

export const dynamic = 'force-static';

export default function Home() {
  return (
    <>
      <h1 className="text-4xl font-bold mb-2 text-center">{APP_NAME}</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 text-center">
        <T k="tagline" />
      </p>

      <div className="w-full max-w-2xl mb-8">
        <div className="bg-white/80 dark:bg-gray-800/80 rounded-lg p-6 shadow-md backdrop-blur-sm">
          <h2 className="text-2xl font-semibold mb-4"><T k="askJudge" /></h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            <T k="intro" />
          </p>
          <HomeQueryForm />
        </div>
      </div>

      <div className="w-full max-w-2xl space-y-4">
        <div className="bg-white/80 dark:bg-gray-800/80 rounded-lg p-6 shadow-md backdrop-blur-sm">
          <h2 className="text-2xl font-semibold mb-4"><T k="examples" /></h2>
          <ul className="space-y-2 text-blue-600 dark:text-blue-400">
            <li>
              <Link href="/judge?q=How do I pendulum summon?">
                How do I pendulum summon?
              </Link>
            </li>
            <li>
              <Link href="/judge?q=Ash Blossom vs Called by the Grave timing">
                Ash Blossom vs Called by the Grave timing
              </Link>
            </li>
            <li>
              <Link href="/judge?q=Can I chain Solemn Strike to a monster effect?">
                Can I chain Solemn Strike to a monster effect?
              </Link>
            </li>
            <li>
              <Link href="/judge?q=Does Mirrorjade's destruction effect trigger when Traptrix Pudica's effect banishes it from the field?">
                Does Mirrorjade&apos;s destruction effect trigger when Traptrix Pudica&apos;s effect banishes it from the field?
              </Link>
            </li>
          </ul>
        </div>

        <div className="bg-white/80 dark:bg-gray-800/80 rounded-lg p-6 shadow-md backdrop-blur-sm">
          <h2 className="text-2xl font-semibold mb-2"><T k="deckTools" /></h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
            <T k="deckToolsDesc" />
          </p>
          <Link
            href="/calculator"
            className="flex items-center justify-between rounded-lg px-4 py-3 text-blue-600 dark:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors border border-gray-200 dark:border-gray-700"
          >
            <div>
              <div className="font-medium"><T k="handCalc" /></div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                <T k="handCalcDesc" />
              </div>
            </div>
            <span className="ml-3 shrink-0">→</span>
          </Link>
        </div>
      </div>
    </>
  );
}
