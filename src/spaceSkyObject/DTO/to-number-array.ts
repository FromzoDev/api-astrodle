
export function toNumberArray(value: unknown): number[] | undefined {
  if (value === undefined || value === null) return undefined;
  const list = Array.isArray(value) ? (value as unknown[]) : [value];
  return list
    .filter((item) => item !== '')
    .map((item) =>
      typeof item === 'number' || typeof item === 'string' ? Number(item) : NaN,
    );
}
