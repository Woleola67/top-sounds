import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/session';
import { refreshAccessToken } from '@/lib/spotify';

export const dynamic = 'force-dynamic';

function safeNextPath(raw: string | null): string {
  if (!raw || !raw.startsWith('/') || raw.startsWith('//')) return '/dashboard';
  return raw;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const next = safeNextPath(searchParams.get('next'));

  const session = await getSession();

  if (!session.refreshToken) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  try {
    const token = await refreshAccessToken(session.refreshToken);
    session.accessToken = token.access_token;
    session.expiresAt = Date.now() + token.expires_in * 1000;
    if (token.refresh_token) session.refreshToken = token.refresh_token;
    await session.save();
  } catch {
    session.destroy();
    return NextResponse.redirect(new URL('/?error=session_expired', request.url));
  }

  return NextResponse.redirect(new URL(next, request.url));
}
