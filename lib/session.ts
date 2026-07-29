import { cookies } from 'next/headers';
import { getIronSession, IronSession } from 'iron-session';

export interface SessionData {
  accessToken?: string;
  refreshToken?: string;
  expiresAt?: number; // epoch ms
  pkceVerifier?: string;
  pkceState?: string;
}

function getSessionSecret(): string {
  const sessionSecret = process.env.SESSION_SECRET;
  if (!sessionSecret || sessionSecret.length < 32) {
    throw new Error(
      'SESSION_SECRET is missing or too short. Set a random string of at least 32 characters in .env.local.'
    );
  }
  return sessionSecret;
}

export async function getSession(): Promise<IronSession<SessionData>> {
  const sessionOptions = {
    password: getSessionSecret(),
    cookieName: 'top-sounds-session',
    cookieOptions: {
      secure: process.env.NODE_ENV === 'production',
      httpOnly: true,
      sameSite: 'lax' as const,
    },
  };
  return getIronSession<SessionData>(await cookies(), sessionOptions);
}
