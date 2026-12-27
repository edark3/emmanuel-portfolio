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
 * That is exactly what happened in December 2026: the account these were
 * posted from was hacked and removed, so both embeds started returning
 * "the post may have been removed" and the page showed two dead frames.
 * The list is empty until the cuts are reposted from @dkwrkz, at which
 * point the new shortcodes go in below. The page renders a short note in
 * place of the grid while this is empty, so an empty list is safe to ship.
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

export const VIDEOS: Video[] = [];
