/** First day of full-time work (11 Nov 2017), used to compute "N+ years". */
export const careerStart = '2017-11-11';

/** Whole years elapsed since `start` (YYYY-MM-DD), counting a year only once its anniversary has passed. */
export function yearsSince(start: string, now: Date = new Date()): number {
  const [year, month, day] = start.split('-').map(Number);
  let years = now.getFullYear() - year;
  if (now.getMonth() + 1 < month || (now.getMonth() + 1 === month && now.getDate() < day)) years -= 1;
  return years;
}
