import { NextResponse } from 'next/server';
import { getSession } from '@/lib/session';
import { generatePkcePair, generateState, getAuthUrl } from '@/lib/spotify';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { verifier, challenge } = generatePkcePair();
  const state = generateState();

  const session = await getSession();
  session.pkceVerifier = verifier;
  session.pkceState = state;
  await session.save();

  return NextResponse.redirect(getAuthUrl(state, challenge));
}
