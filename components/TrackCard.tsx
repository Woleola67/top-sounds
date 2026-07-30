import { SpotifyTrack } from '@/lib/spotify';

export default function TrackCard({ track, rank }: { track: SpotifyTrack; rank: number }) {
  const image = track.album.images?.[0]?.url;
  const artistNames = track.artists.map((a) => a.name).join(', ');

  return (
    <a
      href={track.external_urls.spotify}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-4 rounded-lg bg-neutral-900 p-3 transition hover:bg-neutral-800"
    >
      <span className="w-6 shrink-0 text-center text-lg font-bold text-neutral-500">{rank}</span>
      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt={track.album.name}
          width={56}
          height={56}
          className="h-14 w-14 shrink-0 rounded object-cover"
        />
      )}
      <div className="min-w-0">
        <p className="truncate font-medium text-white">{track.name}</p>
        <p className="truncate text-sm text-neutral-400">{artistNames}</p>
      </div>
    </a>
  );
}
