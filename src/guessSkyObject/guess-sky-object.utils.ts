import { HINT_POOL, HintDefinition } from './hint-pool';
import { SpaceSkyObject } from '../spaceSkyObject/space-sky-object.entity';

export function pickRandomUnused(
  available: number[],
  alreadyUsed: number[],
): number | null {
  const remaining = available.filter((i) => !alreadyUsed.includes(i));
  if (remaining.length === 0) return null;
  return remaining[Math.floor(Math.random() * remaining.length)];
}

export function pickRandomHint(
  alreadyUsedKeys: string[],
  object?: SpaceSkyObject,
): HintDefinition | null {
  const remaining = HINT_POOL.filter(
    (h) =>
      !alreadyUsedKeys.includes(h.key) &&
      !(h.optional && object && h.resolve(object) === null),
  );
  if (remaining.length === 0) return null;
  return remaining[Math.floor(Math.random() * remaining.length)];
}
