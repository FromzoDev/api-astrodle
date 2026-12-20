import {
  isDateString,
  registerDecorator,
  ValidationOptions,
} from 'class-validator';

export type DatePrecision = 'day' | 'year';

const YEAR_ONLY = /^\d{4}$/;

function isRealDate(value: string): boolean {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return false;
  const dayOnly = /^\d{4}-\d{2}-\d{2}$/.test(value);
  return !dayOnly || date.toISOString().startsWith(value);
}

export function isPartialDate(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    (YEAR_ONLY.test(value) || (isDateString(value) && isRealDate(value)))
  );
}

export function parsePartialDate(value: string): {
  date: Date;
  precision: DatePrecision;
} {
  if (YEAR_ONLY.test(value)) {
    return { date: new Date(Date.UTC(Number(value), 0, 1)), precision: 'year' };
  }
  return { date: new Date(value), precision: 'day' };
}

export function formatPartialDate(
  date: Date | null | undefined,
  precision: DatePrecision | null | undefined,
): string | null {
  if (!date) return null;
  const iso = date.toISOString().split('T')[0];
  return precision === 'year' ? iso.slice(0, 4) : iso;
}

export function IsPartialDate(options?: ValidationOptions) {
  return (object: object, propertyName: string) => {
    registerDecorator({
      name: 'isPartialDate',
      target: object.constructor,
      propertyName,
      options: {
        message: `${propertyName} doit être au format AAAA-MM-JJ ou AAAA`,
        ...options,
      },
      validator: { validate: (value: unknown) => isPartialDate(value) },
    });
  };
}

export function toDateFields<K extends string>(
  field: K,
  value: string | undefined,
): Partial<Record<K, Date> & Record<`${K}Precision`, DatePrecision>> {
  if (!value) return {};
  const { date, precision } = parsePartialDate(value);
  return { [field]: date, [`${field}Precision`]: precision } as Partial<
    Record<K, Date> & Record<`${K}Precision`, DatePrecision>
  >;
}
