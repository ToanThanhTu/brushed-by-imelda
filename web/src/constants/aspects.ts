/**
 * Width / height of every photo frame on the site. One number drives both the CSS box and the
 * Sanity crop, so a frame and its photo can never disagree.
 */
export const ASPECT = {
  heroMirror: 4 / 5.2,
  heroCompact: 3 / 4,
  serviceCard: 4 / 5,
  portrait: 4 / 5,
  storyPortrait: 4 / 5.4,
  work: 3 / 4,
  locationWide: 4 / 3.4,
  locationSmall: 3 / 4,
} as const
