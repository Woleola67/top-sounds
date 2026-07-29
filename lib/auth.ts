import { getSession } from '@/lib/session';
import { refreshAccessToken } from '@/lib/spotify';

const EXPIRY_BUFFER_MS = 60_000;

/**
 * Returns a valid Spotify access token for the current session, refreshing
 * it first if it's expired (or about to expire). Returns null if the user
 * isn't logged in or the refresh fails.
 */
export async function getValidAccessToken(): Promise<string | null> {
  const session = await getSession();

  if (!session.accessToken || !session.refreshToken || !session.expiresAt) {
    return null;
  }

  if (Date.now() < session.expiresAt - EXPIRY_BUFFER_MS) {
    return session.accessToken;
  }

  try {
    const token = await refreshAccessToken(session.refreshToken);
    session.accessToken = token.access_token;
    session.expiresAt = Date.now() + token.expires_in * 1000;
    if (token.refresh_token) session.refreshToken = token.refresh_token;
    await session.save();
    return session.accessToken;
  } catch {
    session.destroy();
    return null;
  }
}
