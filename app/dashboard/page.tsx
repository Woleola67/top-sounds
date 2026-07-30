import { redirect } from 'next/navigation';
import { peekSession } from '@/lib/auth';
import { fetchTopArtists, fetchTopTracks } from '@/lib/spotify';
import DashboardClient from '@/components/DashboardClient';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const session = await peekSession();

  if (session.status === 'unauthenticated') {
    redirect('/');
  }
  if (session.status === 'expired') {
    // Server Components can't write cookies, so hand off the token refresh
    // (which needs to save the new token) to a Route Handler.
    redirect('/api/auth/refresh?next=/dashboard');
  }

  try {
    const [tracks, artists] = await Promise.all([
      fetchTopTracks(session.accessToken, 'medium_term'),
      fetchTopArtists(session.accessToken, 'medium_term'),
    ]);

    return <DashboardClient initialTracks={tracks} initialArtists={artists} />;
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    const isDevModeRestriction = message.includes('403');

    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
        <h1 className="text-2xl font-bold">Couldn&apos;t load your Spotify data</h1>
        {isDevModeRestriction ? (
          <p className="max-w-md text-neutral-400">
            Spotify rejected the request for this account. If this app is still in Development
            Mode on the Spotify dashboard, the logged-in account needs to be added under
            Settings &rarr; User Management before it can use the API.
          </p>
        ) : (
          <p className="max-w-md text-neutral-400">
            Something went wrong talking to Spotify. Please try again in a moment.
          </p>
        )}
        <a href="/" className="text-sm text-neutral-500 underline hover:text-white">
          Back home
        </a>
      </main>
    );
  }
}
