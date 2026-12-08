import { Mail } from 'lucide-react';
import Gallery from './Gallery';
import { SECTIONS, SHOOTER_CREDIT } from './photos';

/* The shoot inbox, which is not the one the rest of the site uses. Booking
   mail goes to the photography account so it does not land among the data
   and engineering threads. */
const EMAIL = 'dkworkz7@gmail.com';
const INSTAGRAM = 'https://www.instagram.com/dkworkz7/';
const INSTAGRAM_HANDLE = 'dkworkz7';

const DESCRIPTION = 'Grad sessions, portraits, game day. Photos by Emmanuel Darkwa.';

/*
 * This URL goes in an Instagram bio, so the unfurl is the first thing most
 * people see of it. The OG image is still the site-wide card; swap it for one
 * of the grad frames once the picks are in.
 */
export const metadata = {
  title: 'Photos — Emmanuel Darkwa',
  description: DESCRIPTION,
  openGraph: {
    title: 'Photos — Emmanuel Darkwa',
    description: DESCRIPTION,
    url: 'https://www.emmanueldarkwa.com/photos',
    siteName: 'Emmanuel Darkwa',
    type: 'website',
    images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: 'Photos by Emmanuel Darkwa' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Photos — Emmanuel Darkwa',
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

export default function PhotosPage() {
  const sections = SECTIONS.filter((s) => s.photos.length > 0);
  const count = sections.reduce((n, s) => n + s.photos.length, 0);

  return (
    <main className="container py-20 sm:py-24">
      <a href="/" className="inline-flex items-center gap-2 text-sm muted hover:text-ink mb-10 transition">
        ← Back to portfolio
      </a>

      <h1 className="display">Photos</h1>
      <p className="lede mt-5 measure-wide">
        Grad sessions, portraits, game day. Chicago and Champaign, travel on request.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a href={`mailto:${EMAIL}?subject=Shoot%20inquiry`} className="btn-primary">
          <Mail className="w-4 h-4 mr-2" /> Book a shoot
        </a>
        <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="btn-secondary">
          <InstagramIcon className="w-4 h-4 mr-2" /> DM @{INSTAGRAM_HANDLE}
        </a>
      </div>

      {/* Jump links, so a phone visitor can reach the set they came for
          without scrolling past two others. Only worth showing once there is
          more than one set up. */}
      {sections.length > 1 && (
        <nav aria-label="Sets" className="mt-10 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="link-accent">
              {s.title}
            </a>
          ))}
        </nav>
      )}

      {count > 0 ? (
        <Gallery sections={sections} />
      ) : (
        <p className="muted mt-16">The sets go up this month. Email or DM in the meantime.</p>
      )}

      {/* Video sits at the bottom and nowhere else. At the top it would
          compete with the booking ask this page exists to make; down here the
          reader has already been through the work, so a second offer costs
          nothing. Thin on purpose: the cuts are on /videos. */}
      <section className="panel p-6 mt-20">
        <div className="text-lg font-semibold mb-1">Need a video editor?</div>
        <p className="muted text-sm mb-4">
          I cut reels, event recaps and highlights too.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="/videos" className="btn-primary">
            Watch the cuts →
          </a>
          <a href={`mailto:${EMAIL}?subject=Video%20editing`} className="btn-secondary">
            <Mail className="w-4 h-4 mr-2" /> Email me
          </a>
        </div>
      </section>

      {SHOOTER_CREDIT.handle && (
        <p className="faint mt-20 pt-8" style={{ borderTop: '1px solid var(--rule)' }}>
          {SHOOTER_CREDIT.note}{' '}
          <a
            href={`https://www.instagram.com/${SHOOTER_CREDIT.handle}/`}
            target="_blank"
            rel="noopener noreferrer"
            className="link-accent"
          >
            @{SHOOTER_CREDIT.handle}
          </a>
          .
        </p>
      )}
    </main>
  );
}
