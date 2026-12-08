/*
 * The picks, one entry per frame, in the order they appear on the page.
 *
 * Everything here is filled in after the contact sheets come back. Run
 * scripts/optimize-photos.py to produce the files under public/photos/<id>/,
 * then list them below. A section with no frames does not render at all, so
 * the page stays shippable while the sets are still being chosen.
 *
 * `alt` is read aloud by a screen reader and shown if the file fails to load,
 * so it describes the frame rather than repeating the section name.
 *
 * Order is this array's order, and reordering is free because a file is named
 * after the frame it holds, not its place on the page. Do not renumber the
 * files to match: browsers and the CDN cache these URLs hard, so serving a
 * different picture under an old name shows returning visitors the old set.
 */

export type Photo = {
  src: string;
  alt: string;
};

export type PhotoSection = {
  id: string;
  title: string;
  blurb: string;
  photos: Photo[];
};

export const SECTIONS: PhotoSection[] = [
  {
    id: 'grad',
    title: 'Grad',
    blurb: 'Cap and gown sessions on campus. Shot around graduation weekend.',
    photos: [
      { src: '/photos/grad/grad-img-2142.webp', alt: 'Graduate in a navy dress and cap in front of a brick archway' },
      { src: '/photos/grad/grad-img-0326.webp', alt: 'Graduate in an orange stole spinning a basketball on one finger at centre court' },
      { src: '/photos/grad/grad-img-8714.webp', alt: 'Graduate in a kente stole leaning against a limestone wall, holding his cap' },
      { src: '/photos/grad/grad-img-8655.webp', alt: 'Graduate smiling with a hand to his chin, framed between stone columns' },
      { src: '/photos/grad/grad-img-8077.webp', alt: 'Graduate in a blue gown holding her cap, fountain running behind her' },
      { src: '/photos/grad/grad-bw-watch.webp', alt: 'Black and white frame of a graduate checking his watch, basketball balanced above him' },
      { src: '/photos/grad/grad-img-2140.webp', alt: 'Graduate crouched in a navy dress, looking back over her shoulder between columns' },
      { src: '/photos/grad/grad-img-5841.webp', alt: 'Two graduates seated on a reading table in the library stacks' },
      { src: '/photos/grad/grad-img-6760.webp', alt: 'Close portrait of a graduate in a kente stole adjusting his tie' },
      { src: '/photos/grad/grad-img-8153.webp', alt: 'Graduate raising her cap, back to camera, looking down a colonnade' },
      { src: '/photos/grad/grad-img-8783.webp', alt: 'Graduate in a kente stole under a coffered ceiling, looking off frame' },
    ],
  },
  {
    id: 'lifestyle',
    title: 'Lifestyle',
    blurb: 'Portraits and street frames. Natural light, minimal setup.',
    photos: [],
  },
  {
    id: 'pov',
    title: 'POV',
    blurb: 'First person frames off the Meta Ray-Bans. Whatever the day looked like.',
    photos: [],
  },
];

/*
 * The friend who shot some of the lifestyle frames of me. Set `handle` to his
 * Instagram handle without the @ and the credits line links to his profile.
 * Left empty the credits block is skipped rather than crediting nobody.
 */
export const SHOOTER_CREDIT = {
  handle: '',
  note: 'Some of the lifestyle photos of me were shot by',
};
