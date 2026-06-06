export function parseOffset(offset?: number): number {
  const parsedOffset = Number(offset);

  if (!Number.isFinite(parsedOffset) || parsedOffset < 0) {
    return 0;
  }

  return parsedOffset;
}
