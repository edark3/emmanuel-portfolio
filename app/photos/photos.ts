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
    photos: [],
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
