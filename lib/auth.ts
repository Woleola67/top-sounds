import { getSession } from '@/lib/session';
import { refreshAccessToken } from '@/lib/spotify';

const EXPIRY_BUFFER_MS = 60_000;

export type SessionStatus =
  | { status: 'unauthenticated' }
  | { status: 'expired' }
  | { status: 'valid'; accessToken: string };

/**
 * Read-only session check, safe to call from Server Components (which are
 * not allowed to write cookies). Does NOT refresh an expired token — callers
 * should redirect to /api/auth/refresh for that.
 */
export async function peekSession(): Promise<SessionStatus> {
  const session = await getSession();

  if (!session.accessToken || !session.refreshToken || !session.expiresAt) {
    return { status: 'unauthenticated' };
  }

  if (Date.now() < session.expiresAt - EXPIRY_BUFFER_MS) {
    return { status: 'valid', accessToken: session.accessToken };
  }

  return { status: 'expired' };
}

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
