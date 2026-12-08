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
  /*
   * How this section's frames were shot. Portrait sessions get tall tiles,
   * three across; game work is landscape and gets wide tiles, two across.
   * Forcing one shape on both would crop the action out of every court frame
   * to make it fit a tile built for a standing subject. Defaults to portrait.
   */
  shape?: 'portrait' | 'landscape';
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
    id: 'sports',
    title: 'Sports',
    blurb: 'Illinois basketball from the floor, men’s and women’s. Game action, the bench, and after the final whistle.',
    shape: 'landscape',
    /*
     * Both teams run through one set rather than sitting in blocks of their
     * own. Split, the women's frames would read as an appendix; mixed, the
     * section is just the basketball. The order follows the game instead: play
     * first, then everything after the whistle.
     */
    photos: [
      { src: '/photos/sports/sports-img-1445.webp', alt: 'Close profile of a player in a white headband, breathing hard, crowd thrown out of focus behind him' },
      { src: '/photos/sports/sports-img-1332.webp', alt: 'Black and white frame of number 4 releasing a pass, the ball blurred in mid air' },
      { src: '/photos/sports/sports-img-1626.webp', alt: 'Number 5 crouched in a defensive stance near the baseline' },
      { src: '/photos/sports/sports-img-1510.webp', alt: 'Number 7 driving the ball up the floor, arm extended mid dribble' },
      { src: '/photos/sports/sports-img-0634.webp', alt: 'Illinois guard number 3 holding the ball at the top of the key against a defender' },
      { src: '/photos/sports/sports-img-0841.webp', alt: 'Number 2 driving baseline with the ball low, defender’s hand reaching in from the left' },
      { src: '/photos/sports/sports-img-1516.webp', alt: 'Number 4 pushing the ball past a defender lit in blue from the baseline' },
      { src: '/photos/sports/sports-img-1628.webp', alt: 'Number 5 squared up against a defender, both set low, a packed row of orange behind them' },
      { src: '/photos/sports/sports-img-0633.webp', alt: 'Illinois number 3 holding the ball out of reach as a defender’s hand comes up' },
      { src: '/photos/sports/sports-img-0652.webp', alt: 'Number 3 from behind with hands on hips, waiting for play to restart' },
      { src: '/photos/sports/sports-img-1433.webp', alt: 'Black and white frame from behind number 3, the rim and backboard above him' },
      { src: '/photos/sports/sports-img-1569.webp', alt: 'A jump shot at the top of its release, the scoreboard lit above the far end of the arena' },
      { src: '/photos/sports/sports-img-1531.webp', alt: 'Number 4 pulling his headband back into place in low light at the side of the court' },
      /* From here on it is after the whistle rather than in play: the line, the
         bench, the interviews, the press table. The section opens on the game
         and closes on what happens once it stops. */
      { src: '/photos/sports/sports-img-0864.webp', alt: 'Illinois player laughing with a teammate at the side of the court' },
      { src: '/photos/sports/sports-img-0872.webp', alt: 'The women’s team standing along the sideline, arms around each other' },
      { src: '/photos/sports/sports-img-0883.webp', alt: 'Illinois number 3 being interviewed courtside, microphone held out to her' },
      { src: '/photos/sports/sports-img-1440.webp', alt: 'Coaching staff leaning forward on the bench, one of them clapping, the crowd a blur of orange behind' },
      { src: '/photos/sports/sports-img-1709.webp', alt: 'Number 4 answering a courtside reporter holding a microphone after the game' },
      { src: '/photos/sports/sports-img-1756.webp', alt: 'Black and white portrait of a player at the post game press table in front of the Illinois backdrop' },
      { src: '/photos/sports/sports-img-1734.webp', alt: 'Black and white frame of number 21 walking off past the scorer’s table, the crew there in headsets' },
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
