export function parseLimit(limit?: number): number {
  const parsedLimit = Number(limit);

  if (!Number.isFinite(parsedLimit) || parsedLimit <= 0) {
    return 10;
  }

  return parsedLimit;
}
