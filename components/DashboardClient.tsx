'use client';

import { useState } from 'react';
import { SpotifyArtist, SpotifyTrack, TimeRange } from '@/lib/spotify';
import TimeRangeSelector from '@/components/TimeRangeSelector';
import TrackCard from '@/components/TrackCard';
import ArtistCard from '@/components/ArtistCard';

export default function DashboardClient({
  initialTracks,
  initialArtists,
}: {
  initialTracks: SpotifyTrack[];
  initialArtists: SpotifyArtist[];
}) {
  const [timeRange, setTimeRange] = useState<TimeRange>('medium_term');
  const [tracks, setTracks] = useState(initialTracks);
  const [artists, setArtists] = useState(initialArtists);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleRangeChange(range: TimeRange) {
    setTimeRange(range);
    setLoading(true);
    setError(null);
    try {
      const [tracksRes, artistsRes] = await Promise.all([
        fetch(`/api/spotify/top?type=tracks&time_range=${range}`),
        fetch(`/api/spotify/top?type=artists&time_range=${range}`),
      ]);
      if (!tracksRes.ok || !artistsRes.ok) throw new Error('request_failed');
      const tracksData = await tracksRes.json();
      const artistsData = await artistsRes.json();
      setTracks(tracksData.tracks);
      setArtists(artistsData.artists);
    } catch {
      setError('Could not load your data. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-10 px-4 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Your Top Sounds</h1>
        <a href="/api/auth/logout" className="text-sm text-neutral-400 hover:text-white">
          Log out
        </a>
      </div>

      <TimeRangeSelector value={timeRange} onChange={handleRangeChange} disabled={loading} />

      {error && <p className="text-sm text-red-400">{error}</p>}

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold text-neutral-200">Top 5 Songs</h2>
        <div className="flex flex-col gap-2">
          {tracks.map((track, i) => (
            <TrackCard key={track.id} track={track} rank={i + 1} />
          ))}
          {tracks.length === 0 && (
            <p className="text-sm text-neutral-500">No listening data for this time range yet.</p>
          )}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold text-neutral-200">Top 5 Artists</h2>
        <div className="flex flex-col gap-2">
          {artists.map((artist, i) => (
            <ArtistCard key={artist.id} artist={artist} rank={i + 1} />
          ))}
          {artists.length === 0 && (
            <p className="text-sm text-neutral-500">No listening data for this time range yet.</p>
          )}
        </div>
      </section>
    </div>
  );
}
