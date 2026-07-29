import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/session';
import { exchangeCodeForToken } from '@/lib/spotify';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  const state = searchParams.get('state');
  const error = searchParams.get('error');

  const session = await getSession();
  const expectedState = session.pkceState;
  const verifier = session.pkceVerifier;

  // Consume the one-time PKCE values regardless of outcome.
  session.pkceState = undefined;
  session.pkceVerifier = undefined;

  if (error) {
    await session.save();
    return NextResponse.redirect(new URL(`/?error=${encodeURIComponent(error)}`, request.url));
  }

  if (!code || !state || !verifier || state !== expectedState) {
    await session.save();
    return NextResponse.redirect(new URL('/?error=invalid_state', request.url));
  }

  try {
    const token = await exchangeCodeForToken(code, verifier);
    session.accessToken = token.access_token;
    session.refreshToken = token.refresh_token;
    session.expiresAt = Date.now() + token.expires_in * 1000;
    await session.save();
  } catch (err) {
    await session.save();
    return NextResponse.redirect(new URL('/?error=token_exchange_failed', request.url));
  }

  return NextResponse.redirect(new URL('/dashboard', request.url));
}
