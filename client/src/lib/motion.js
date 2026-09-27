export const REVEAL_STEP = 80;

export function revealStyle(index, step = REVEAL_STEP) {
  return index > 0 ? { transitionDelay: `${index * step}ms` } : undefined;
}
