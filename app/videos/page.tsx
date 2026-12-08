import { Mail } from 'lucide-react';
import { VIDEOS } from './videos';

/* Creative work runs through the photography account, same as /photos, so
   these inquiries do not land among the data and engineering threads. */
const EMAIL = 'dkworkz7@gmail.com';
const INSTAGRAM = 'https://www.instagram.com/dkworkz7/';
const INSTAGRAM_HANDLE = 'dkworkz7';
const YOUTUBE = 'https://www.youtube.com/@dkworkz';

const DESCRIPTION = 'Reels, event recaps, highlight cuts. Video by Emmanuel Darkwa.';

/*
 * Like /photos, this URL is meant to be handed out, so the unfurl matters.
 * Still the site-wide card; swap it for a frame off one of the cuts when
 * there is one worth using.
 */
export const metadata = {
  title: 'Videos — Emmanuel Darkwa',
  description: DESCRIPTION,
  openGraph: {
    title: 'Videos — Emmanuel Darkwa',
    description: DESCRIPTION,
    url: 'https://www.emmanueldarkwa.com/videos',
    siteName: 'Emmanuel Darkwa',
    type: 'website',
    images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: 'Video by Emmanuel Darkwa' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Videos — Emmanuel Darkwa',
    description: DESCRIPTION,
    images: ['/opengraph-image.png'],
  },
};

function InstagramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function VideosPage() {
  return (
    <main className="container py-20 sm:py-24">
      <a href="/" className="inline-flex items-center gap-2 text-sm muted hover:text-ink mb-10 transition">
        ← Back to portfolio
      </a>

      <h1 className="display">Videos</h1>
      <p className="lede mt-5 measure-wide">
        Reels, event recaps, highlight cuts. Send the footage or bring me to the day itself.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a href={`mailto:${EMAIL}?subject=Video%20editing`} className="btn-primary">
          <Mail className="w-4 h-4 mr-2" /> Start a project
        </a>
        <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="btn-secondary">
          <InstagramIcon className="w-4 h-4 mr-2" /> DM @{INSTAGRAM_HANDLE}
        </a>
      </div>

      {VIDEOS.length > 0 ? (
        /*
         * Two across at most. A reel is a tall 9:16 frame, so three across
         * leaves them too narrow to read on a laptop, and one across turns
         * the page into a very long scroll for very few cuts.
         */
        <div className="mt-14 grid gap-6 sm:gap-8 md:grid-cols-2">
          {VIDEOS.map((video) => (
            <figure key={video.id}>
              <div
                className="panel overflow-hidden"
                /* Instagram's embed is 9:16 plus its own header and action
                   bar, which no ratio utility accounts for. 150% leaves room
                   for the chrome without clipping the video. */
                style={{ position: 'relative', paddingTop: '150%' }}
              >
                <iframe
                  src={`https://www.instagram.com/reel/${video.id}/embed/`}
                  title={video.title}
                  loading="lazy"
                  allowFullScreen
                  scrolling="no"
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
                />
              </div>
              <figcaption className="mt-4">
                <div className="font-semibold">{video.title}</div>
                <p className="muted text-sm mt-1">{video.blurb}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <p className="muted mt-16">Cuts go up shortly. Email or DM in the meantime.</p>
      )}

      <section className="panel p-6 mt-20">
        <div className="text-lg font-semibold mb-1">Need photos too?</div>
        <p className="muted text-sm mb-4">
          Grad sessions, events and portraits.{' '}
          <a href="/photos" className="link-accent">
            See the work
          </a>
          .
        </p>
        <p className="faint text-sm">
          More cuts on{' '}
          <a href={YOUTUBE} target="_blank" rel="noopener noreferrer" className="link-accent">
            YouTube
          </a>
          .
        </p>
      </section>
    </main>
  );
}
