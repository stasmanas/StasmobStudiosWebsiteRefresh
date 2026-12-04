const ADVENT_FROM_MONTH = 11; // December
const ADVENT_TO_MONTH = 0; // January
const ADVENT_LAST_DAY_IN_JANUARY = 6;

/** True from December 1st until January 6th — the studio's Advent window. */
export const inAdventSeason = (date = new Date()) => {
  const month = date.getMonth();
  if (month === ADVENT_FROM_MONTH) return true;
  if (month === ADVENT_TO_MONTH) return date.getDate() <= ADVENT_LAST_DAY_IN_JANUARY;
  return false;
};
