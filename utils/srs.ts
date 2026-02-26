
// Simple SRS logic based on SM-2 algorithm principles

// Intervals in milliseconds
const srsIntervals = [
  4 * 60 * 60 * 1000,        // 4 hours
  8 * 60 * 60 * 1000,        // 8 hours
  24 * 60 * 60 * 1000,       // 1 day
  3 * 24 * 60 * 60 * 1000,   // 3 days
  7 * 24 * 60 * 60 * 1000,   // 1 week
  2 * 7 * 24 * 60 * 60 * 1000, // 2 weeks
  4 * 7 * 24 * 60 * 60 * 1000, // 4 weeks
  16 * 7 * 24 * 60 * 60 * 1000, // 16 weeks
];

export const calculateNextReview = (currentSrsLevel: number, answeredCorrectly: boolean): { nextSrsLevel: number, nextReviewDate: number } => {
  let nextSrsLevel = currentSrsLevel;

  if (answeredCorrectly) {
    nextSrsLevel = Math.min(currentSrsLevel + 1, srsIntervals.length - 1);
  } else {
    nextSrsLevel = Math.max(0, Math.floor(currentSrsLevel / 2));
  }

  const interval = srsIntervals[nextSrsLevel];
  const nextReviewDate = Date.now() + interval;

  return { nextSrsLevel, nextReviewDate };
};
