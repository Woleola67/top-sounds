import { NextRequest, NextResponse } from 'next/server';
import { getValidAccessToken } from '@/lib/auth';
import { fetchTopArtists, fetchTopTracks, TimeRange } from '@/lib/spotify';

const VALID_RANGES: TimeRange[] = ['short_term', 'medium_term', 'long_term'];

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const accessToken = await getValidAccessToken();
  if (!accessToken) {
    return NextResponse.json({ error: 'not_authenticated' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');
  const timeRangeParam = searchParams.get('time_range') ?? 'medium_term';
  const timeRange = VALID_RANGES.includes(timeRangeParam as TimeRange)
    ? (timeRangeParam as TimeRange)
    : 'medium_term';

  try {
    if (type === 'tracks') {
      const tracks = await fetchTopTracks(accessToken, timeRange);
      return NextResponse.json({ tracks });
    }
    if (type === 'artists') {
      const artists = await fetchTopArtists(accessToken, timeRange);
      return NextResponse.json({ artists });
    }
    return NextResponse.json({ error: 'invalid_type' }, { status: 400 });
  } catch (err) {
    return NextResponse.json({ error: 'spotify_request_failed' }, { status: 502 });
  }
}
