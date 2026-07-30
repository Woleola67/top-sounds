import { SpotifyArtist } from '@/lib/spotify';

export default function ArtistCard({ artist, rank }: { artist: SpotifyArtist; rank: number }) {
  const image = artist.images?.[0]?.url;
  const genres = (artist.genres ?? []).slice(0, 2).join(', ');

  return (
    <a
      href={artist.external_urls.spotify}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-4 rounded-lg bg-neutral-900 p-3 transition hover:bg-neutral-800"
    >
      <span className="w-6 shrink-0 text-center text-lg font-bold text-neutral-500">{rank}</span>
      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt={artist.name}
          width={56}
          height={56}
          className="h-14 w-14 shrink-0 rounded-full object-cover"
        />
      )}
      <div className="min-w-0">
        <p className="truncate font-medium text-white">{artist.name}</p>
        {genres && <p className="truncate text-sm text-neutral-400">{genres}</p>}
      </div>
    </a>
  );
}
