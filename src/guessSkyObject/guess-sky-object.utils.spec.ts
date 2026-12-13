import { pickRandomHint } from './guess-sky-object.utils';
import { HINT_POOL } from './hint-pool';
import { SpaceSkyObject } from '../spaceSkyObject/space-sky-object.entity';

describe('pickRandomHint', () => {
  const allKeysExceptSecondary = HINT_POOL.map((h) => h.key).filter(
    (key) => key !== 'telescope.secondaryTelescopes',
  );

  it('never picks the secondary telescopes hint when the object has none', () => {
    const object = { secondaryTelescopes: [] } as unknown as SpaceSkyObject;

    expect(pickRandomHint(allKeysExceptSecondary, object)).toBeNull();
  });

  it('can pick the secondary telescopes hint when the object has some', () => {
    const object = {
      secondaryTelescopes: [{ name: 'Webb' }, { name: 'Chandra' }],
    } as unknown as SpaceSkyObject;

    expect(pickRandomHint(allKeysExceptSecondary, object)?.key).toBe(
      'telescope.secondaryTelescopes',
    );
  });

  it('serialises the secondary telescopes with name and image', () => {
    const object = {
      secondaryTelescopes: [
        { name: 'Webb', telescopeImage: 'webb.png' },
        { name: 'Chandra' },
      ],
    } as unknown as SpaceSkyObject;
    const hint = HINT_POOL.find((h) => h.key === 'telescope.secondaryTelescopes');

    expect(JSON.parse(String(hint?.resolve(object)))).toEqual([
      { name: 'Webb', image: 'webb.png' },
      { name: 'Chandra', image: null },
    ]);
  });
});
