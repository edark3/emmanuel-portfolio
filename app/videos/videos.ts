/*
 * The cuts, one entry per reel, in the order they appear on the page.
 *
 * `id` is the shortcode out of an Instagram reel URL: the DAG_7U3PGvb in
 * https://www.instagram.com/reel/DAG_7U3PGvb/. Share links carry a tracking
 * parameter on the end, which is not wanted here and is not part of the id.
 *
 * Nothing is hosted here. A reel plays from Instagram's own embed, so the
 * view counts stay on the post and a cut taken down there disappears here
 * too, rather than leaving a dead file in the repo.
 *
 * `title` and `blurb` are what make someone press play, so they describe the
 * cut rather than numbering it. A video with no title falls back to a plain
 * label, but it is worth writing one.
 */

export type Video = {
  id: string;
  title: string;
  blurb: string;
};

export const VIDEOS: Video[] = [
  {
    id: 'DAG_7U3PGvb',
    title: 'Hoops',
    blurb: 'Sports and hoops culture, cut for the feed.',
  },
  {
    id: 'DAMicmdPPtl',
    title: 'Reel',
    blurb: 'Short form, shot and cut.',
  },
];
