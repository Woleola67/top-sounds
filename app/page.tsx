import Link from 'next/link';
import { getSession } from '@/lib/session';

export const dynamic = 'force-dynamic';

const ERROR_MESSAGES: Record<string, string> = {
  access_denied: 'You declined to authorize Spotify access.',
  invalid_state: 'Login could not be verified. Please try again.',
  token_exchange_failed: 'Something went wrong talking to Spotify. Please try again.',
  session_expired: 'Your session expired. Please log in again.',
};

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const session = await getSession();
  const isLoggedIn = Boolean(session.accessToken);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 text-center">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Top Sounds</h1>
      <p className="max-w-md text-neutral-400">
        See your top 5 most-played songs and top 5 favorite artists on Spotify.
      </p>

      {error && (
        <p className="max-w-md rounded-md bg-red-950 px-4 py-2 text-sm text-red-300">
          {ERROR_MESSAGES[error] ?? 'Something went wrong. Please try again.'}
        </p>
      )}

      <Link
        href={isLoggedIn ? '/dashboard' : '/api/auth/login'}
        className="rounded-full bg-spotify px-8 py-3 font-semibold text-black transition hover:brightness-110"
      >
        {isLoggedIn ? 'Go to your dashboard' : 'Connect with Spotify'}
      </Link>
    </main>
  );
}
