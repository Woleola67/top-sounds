# Top Sounds

A website that shows your top 5 most-played songs and top 5 favorite artists
on Spotify, over three time ranges (last 4 weeks / last 6 months / all time).

Built with Next.js (App Router, TypeScript), Tailwind CSS, and the Spotify
Web API (Authorization Code Flow with PKCE — no client secret required).

## 1. Create a Spotify app

1. Go to https://developer.spotify.com/dashboard and log in with any
   Spotify account (free or premium both work).
2. Click **Create app**.
   - App name / description: anything you like.
   - Redirect URI: `http://127.0.0.1:3000/api/auth/callback`
   - Which API/SDKs are you planning to use: check **Web API**.
3. Save, then open the app and click **Settings** to find your **Client ID**.
   You do **not** need the Client Secret — this app uses PKCE.

## 2. Configure environment variables

```bash
cp .env.local.example .env.local
```

Fill in `.env.local`:

- `SPOTIFY_CLIENT_ID` — from the dashboard.
- `SPOTIFY_REDIRECT_URI` — `http://127.0.0.1:3000/api/auth/callback` for
  local dev (must exactly match a Redirect URI in the Spotify app settings).
- `SESSION_SECRET` — any random string, 32+ characters. Generate one with:
  ```bash
  openssl rand -base64 32
  ```

## 3. Run locally

```bash
npm install
npm run dev
```

Open http://127.0.0.1:3000, click **Connect with Spotify**, and log in.
Spotify requires you to have listened to enough tracks/artists for its "top
items" data to be populated — new or lightly-used accounts may see empty
lists for some time ranges.

## 4. Deploy to Vercel

1. Push this repo to GitHub.
2. Import it into Vercel.
3. Add the same three environment variables in the Vercel project settings,
   using your production domain, e.g.
   `SPOTIFY_REDIRECT_URI=https://yourdomain.com/api/auth/callback`.
4. In the Spotify dashboard, add that production URL as an additional
   Redirect URI on the app (you can keep the localhost one too, for dev).
5. Deploy.

## Notes

- No database is used — Spotify tokens are stored in an encrypted, httpOnly
  session cookie per visitor (via `iron-session`). Nothing is persisted
  server-side.
- Only the `user-top-read` scope is requested.
- **Apple Music** was intentionally left out of this version: it requires a
  paid ($99/yr) Apple Developer account, and its API has no direct "top
  tracks/artists" endpoint (only an approximate "Heavy Rotation" list). It
  can be added later as a second provider alongside Spotify if wanted.
