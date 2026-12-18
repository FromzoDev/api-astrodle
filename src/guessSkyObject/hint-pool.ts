import { SpaceSkyObject } from '../spaceSkyObject/space-sky-object.entity';
import { formatPartialDate } from '../common/utils/partial-date';

export interface HintDefinition {
  key: string;
  optional?: boolean;
  resolve: (object: SpaceSkyObject) => string | number | null;
}

export const HINT_POOL: HintDefinition[] = [
  { key: 'constellationName', resolve: (o) => o.constellationName },
  {
    key: 'discoveryDate',
    resolve: (o) =>
      formatPartialDate(o.discoveryDate, o.discoveryDatePrecision),
  },
  { key: 'objectType', resolve: (o) => o.objectType },
  { key: 'magnitude', resolve: (o) => o.magnitude },
  { key: 'distanceLightYears', resolve: (o) => o.distanceLightYears },
  { key: 'description', resolve: (o) => o.description },

  {
    key: 'discoverer.firstName',
    resolve: (o) => o.discoverer?.firstName ?? null,
  },
  {
    key: 'discoverer.lastName',
    resolve: (o) => o.discoverer?.lastName ?? null,
  },
  {
    key: 'discoverer.nationality',
    resolve: (o) => o.discoverer?.nationality ?? null,
  },
  {
    key: 'discoverer.profession',
    resolve: (o) => o.discoverer?.profession ?? null,
  },
  {
    key: 'discoverer.personalityImage',
    resolve: (o) => o.discoverer?.personalityImage ?? null,
  },
  {
    key: 'discoverer.dateOfBirth',
    resolve: (o) =>
      formatPartialDate(
        o.discoverer?.dateOfBirth,
        o.discoverer?.dateOfBirthPrecision,
      ),
  },
  {
    key: 'discoverer.dateOfDeath',
    resolve: (o) =>
      formatPartialDate(
        o.discoverer?.dateOfDeath,
        o.discoverer?.dateOfDeathPrecision,
      ),
  },
  {
    key: 'discoverer.description',
    resolve: (o) => o.discoverer?.description ?? null,
  },

  { key: 'telescope.name', resolve: (o) => o.telescope?.name ?? null },
  {
    key: 'telescope.telescopeLocation',
    resolve: (o) => o.telescope?.telescopeLocation ?? null,
  },
  {
    key: 'telescope.telescopeSpectrum',
    resolve: (o) =>
      o.telescope?.telescopeSpectrums?.length
        ? o.telescope.telescopeSpectrums.join(',')
        : null,
  },
  {
    key: 'telescope.telescopeImage',
    resolve: (o) => o.telescope?.telescopeImage ?? null,
  },
  {
    key: 'telescope.secondaryTelescopes',
    optional: true,
    resolve: (o) =>
      o.secondaryTelescopes?.length
        ? JSON.stringify(
            o.secondaryTelescopes.map((t) => ({
              name: t.name,
              image: t.telescopeImage ?? null,
            })),
          )
        : null,
  },
];
