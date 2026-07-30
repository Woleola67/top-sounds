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

  const [tracks, artists] = await Promise.all([
    fetchTopTracks(session.accessToken, 'medium_term'),
    fetchTopArtists(session.accessToken, 'medium_term'),
  ]);

  return <DashboardClient initialTracks={tracks} initialArtists={artists} />;
}
