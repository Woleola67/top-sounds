import Link from 'next/link';
import { getSession } from '@/lib/session';
import RibbonBurst from '@/components/RibbonBurst';

export const dynamic = 'force-dynamic';

const ERROR_MESSAGES: Record<string, string> = {
  access_denied: 'You declined to authorize Spotify access.',
  invalid_state: 'Login could not be verified. Please try again.',
  token_exchange_failed: 'Something went wrong talking to Spotify. Please try again.',
  session_expired: 'Your session expired. Please log in again.',
};

const FEATURES = [
  {
    title: 'Top 5 Songs',
    body: 'Your most-played tracks, ranked, with cover art and a direct link to open each one in Spotify.',
  },
  {
    title: 'Top 5 Artists',
    body: "The artists you've actually been listening to — not who you follow, who you play.",
  },
  {
    title: 'Any time range',
    body: 'Switch between the last 4 weeks, the last 6 months, or your all-time favorites.',
  },
];

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const session = await getSession();
  const isLoggedIn = Boolean(session.accessToken);

  return (
    <main className="flex min-h-screen flex-col items-center px-4 py-16">
      <RibbonBurst />

      <div className="flex max-w-2xl flex-col items-center gap-6 text-center">
        <span className="rounded-full bg-neutral-900 px-4 py-1 text-xs font-medium uppercase tracking-wide text-spotify">
          Powered by your Spotify listening history
        </span>

        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">Top Sounds</h1>

        <p className="max-w-lg text-lg text-neutral-400">
          Ever wonder what you&apos;ve actually been playing on repeat? Connect your Spotify
          account and see your real top 5 songs and top 5 artists, straight from your listening
          data — no guessing, no vibes-based rankings.
        </p>

        {error && (
          <p className="max-w-md rounded-md bg-red-950 px-4 py-2 text-sm text-red-300">
            {ERROR_MESSAGES[error] ?? 'Something went wrong. Please try again.'}
          </p>
        )}

        <Link
          href={isLoggedIn ? '/dashboard' : '/api/auth/login'}
          className="rounded-full bg-spotify px-8 py-3 font-semibold text-black shadow-lg shadow-spotify/20 transition hover:scale-105 hover:brightness-110"
        >
          {isLoggedIn ? 'Go to your dashboard' : 'Connect with Spotify'}
        </Link>

        <p className="text-xs text-neutral-600">
          We only ever read your top tracks and artists. Nothing is stored beyond your session.
        </p>
      </div>

      <div className="mt-16 grid w-full max-w-4xl gap-4 sm:grid-cols-3">
        {FEATURES.map((feature) => (
          <div key={feature.title} className="rounded-xl bg-neutral-900 p-5 text-left">
            <h2 className="mb-1 font-semibold text-white">{feature.title}</h2>
            <p className="text-sm text-neutral-400">{feature.body}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
