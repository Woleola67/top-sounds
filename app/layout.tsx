import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Top Sounds — Your top songs & artists',
  description: 'See your top 5 most-played songs and top 5 favorite artists on Spotify.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
