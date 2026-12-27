'use client';

/*
 * Reels linked here live on Instagram, so one taken down there leaves a dead
 * link here. The only entry pointed at a post on the account that was hacked
 * and removed in December 2026, so it is gone until the cut is reposted from
 * @dkwrkz. The section below hides itself while this is empty.
 */
const REELS: { label: string; description: string; href: string }[] = [];

function CameraIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3Z" />
      <circle cx="12" cy="13" r="3.5" />
    </svg>
  );
}

function InstagramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function CreativesPage() {
  return (
    <main className="container py-24">
      <a href="/" className="inline-flex items-center gap-2 text-sm muted hover:text-ink mb-8 transition">
        ← Back to portfolio
      </a>

      <h1 className="text-3xl font-semibold mb-2">Creatives</h1>
      <p className="muted mb-6">Sports, tech, fashion, and hoops. Content that reflects how I move.</p>

      {/* Above the Instagram links on purpose. Every other link on this page
          sends a visitor off the site, and these two lead to the booking
          pages, so they go first. */}
      <div className="panel p-6 mb-6">
        <div className="flex items-center gap-2 mb-1">
          <CameraIcon className="w-5 h-5 muted" />
          <div className="text-lg font-semibold">Photo &amp; Video</div>
        </div>
        <p className="muted text-sm mb-4">
          Grad sessions, events, and portraits. Reels and highlight cuts. Chicago and Champaign,
          travel on request.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="/photos" className="btn-primary">
            See the photos
          </a>
          <a href="/videos" className="btn-secondary">
            Watch the cuts
          </a>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-10">
        <a
          href="https://www.instagram.com/emandarkwa/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/10 text-sm transition"
        >
          <InstagramIcon />
          @emandarkwa · Tech, Fashion & Lifestyle
        </a>
        <a
          href="https://www.instagram.com/dkwrkz/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/10 text-sm transition"
        >
          <InstagramIcon />
          @dkwrkz · Creatives
        </a>
      </div>

      {REELS.length > 0 && (<>
      <h2 className="text-xl font-semibold mb-3">Reels & Content</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {REELS.map((r, i) => (
          <a
            key={i}
            href={r.href}
            target="_blank"
            rel="noopener noreferrer"
            className="panel p-5 hover:bg-white/5 transition flex flex-col gap-2"
          >
            <div className="flex items-center gap-2">
              <InstagramIcon className="w-5 h-5 muted" />
              <span className="font-semibold">{r.label}</span>
            </div>
            <p className="muted text-sm">{r.description}</p>
            <span className="text-sm faint mt-auto">Watch on Instagram →</span>
          </a>
        ))}
      </div>
      </>)}

      {/* PERSONAL TRAINING */}
      <div className="panel p-6 mb-6">
        <div className="flex items-center gap-2 mb-1">
          <div className="text-lg font-semibold">Personal Training</div>
          <span className="glass px-2.5 py-1 rounded-full text-xs muted">In-House Certified · UIUC</span>
        </div>
        <p className="muted text-sm mb-2">
          Certified personal trainer through the University of Illinois. I train clients in person and online — building programs around your goals, schedule, and lifestyle.
        </p>
        <a
          href="https://blogs.illinois.edu/view/9164/523508838"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm muted hover:text-ink transition inline-flex items-center gap-1 mb-4"
        >
          View certification →
        </a>
        <p className="muted text-sm mb-4">Interested in online training? Reach out and let's build something that works for you.</p>
        <div className="flex flex-wrap gap-3">
          <a
            href="mailto:emmandark7@gmail.com"
            className="btn-primary gap-2"
          >
            Email me →
          </a>
          <a
            href="https://www.instagram.com/emandarkwa/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-white/10 hover:bg-white/15 border border-white/10 transition"
          >
            <InstagramIcon />
            DM @emandarkwa
          </a>
        </div>
      </div>

      <div className="panel p-6">
        <div className="text-lg font-semibold mb-1">Work with me</div>
        <p className="muted text-sm mb-4">Open to brand collabs, sponsorships, PR packages, and creative partnerships. Reach out however works for you.</p>
        <div className="flex flex-wrap gap-3">
          <a
            href="mailto:emmandark7@gmail.com"
            className="btn-primary gap-2"
          >
            Email me →
          </a>
          <a
            href="https://www.instagram.com/emandarkwa/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-white/10 hover:bg-white/15 border border-white/10 transition"
          >
            <InstagramIcon />
            DM @emandarkwa
          </a>
          <a
            href="https://www.instagram.com/dkwrkz/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-white/10 hover:bg-white/15 border border-white/10 transition"
          >
            <InstagramIcon />
            DM @dkwrkz
          </a>
        </div>
      </div>
    </main>
  );
}
