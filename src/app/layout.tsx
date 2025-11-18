import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Faceless Video Studio',
  description: 'Generate viral faceless YouTube videos: hooks, scripts, SRT, shots, thumbnails.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b border-white/10 sticky top-0 z-20 backdrop-blur bg-black/30">
          <div className="container flex items-center justify-between h-14">
            <Link href="/" className="font-semibold tracking-tight">Faceless Video Studio</Link>
            <nav className="flex gap-3 text-sm">
              <Link className="btn btn-ghost" href="/generate">Generator</Link>
              <Link className="btn btn-ghost" href="/thumbnail">Thumbnail Studio</Link>
              <Link className="btn btn-ghost" href="/projects">Projects</Link>
              <a className="btn btn-primary" href="/generate">Start</a>
            </nav>
          </div>
        </header>
        <main className="container py-8">{children}</main>
        <footer className="container py-10 text-center text-white/50">
          Built for creators who ship.
        </footer>
      </body>
    </html>
  );
}
