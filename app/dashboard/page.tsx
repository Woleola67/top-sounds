import { redirect } from 'next/navigation';
import { getValidAccessToken } from '@/lib/auth';
import { fetchTopArtists, fetchTopTracks } from '@/lib/spotify';
import DashboardClient from '@/components/DashboardClient';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const accessToken = await getValidAccessToken();
  if (!accessToken) {
    redirect('/');
  }

  const [tracks, artists] = await Promise.all([
    fetchTopTracks(accessToken, 'medium_term'),
    fetchTopArtists(accessToken, 'medium_term'),
  ]);

  return <DashboardClient initialTracks={tracks} initialArtists={artists} />;
}
