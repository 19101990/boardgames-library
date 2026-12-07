// The owner's own 1–10 game rating (games.my_rating), BGG style, in half-point steps.

export const MY_RATING_MIN = 1;
export const MY_RATING_MAX = 10;
export const MY_RATING_STEP = 0.5;
/** Where the slider starts when a game has not been rated yet. */
export const MY_RATING_DEFAULT = 7;

export function isValidMyRating(value: number): boolean {
  return (
    Number.isFinite(value) &&
    value >= MY_RATING_MIN &&
    value <= MY_RATING_MAX &&
    Number.isInteger(value / MY_RATING_STEP)
  );
}

/** Returns the rating as a number, or null when missing/invalid (old data, bad input). */
export function readMyRating(value: unknown): number | null {
  // Supabase may return numeric columns as strings.
  const rating = typeof value === 'string' ? Number(value) : value;
  return typeof rating === 'number' && isValidMyRating(rating) ? rating : null;
}

/** BGG's own wording for each whole number on its 1–10 scale. */
const MY_RATING_LABELS: Record<number, string> = {
  1: 'Defies description of a game',
  2: 'Extremely annoying, won’t play again',
  3: 'Likely won’t play again',
  4: 'Not so good, could play again',
  5: 'Average, take it or leave it',
  6: 'Ok, will play if in the mood',
  7: 'Good, usually willing to play',
  8: 'Very good, enjoy playing',
  9: 'Excellent, always want to play',
  10: 'Outstanding, always want to play',
};

export function myRatingLabel(rating: number): string {
  return MY_RATING_LABELS[Math.floor(rating)] ?? '';
}

export function formatMyRating(rating: number): string {
  return rating.toFixed(1);
}
