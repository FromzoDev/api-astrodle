import {
  formatPartialDate,
  isPartialDate,
  parsePartialDate,
  toDateFields,
} from './partial-date';

describe('partial-date', () => {
  it('accepts a year or an ISO date, rejects the rest', () => {
    expect(isPartialDate('1610')).toBe(true);
    expect(isPartialDate('1610-11-26')).toBe(true);
    expect(isPartialDate('26/11/1610')).toBe(false);
    expect(isPartialDate('2026-02-31')).toBe(false);
    expect(isPartialDate('abc')).toBe(false);
    expect(isPartialDate(1610)).toBe(false);
  });

  it('parses a year with year precision', () => {
    const { date, precision } = parsePartialDate('1610');
    expect(precision).toBe('year');
    expect(date.toISOString()).toBe('1610-01-01T00:00:00.000Z');
  });

  it('parses a full date with day precision', () => {
    const { date, precision } = parsePartialDate('1610-11-26');
    expect(precision).toBe('day');
    expect(date.toISOString().split('T')[0]).toBe('1610-11-26');
  });

  it('formats according to the precision', () => {
    const date = new Date('1610-11-26');
    expect(formatPartialDate(date, 'day')).toBe('1610-11-26');
    expect(formatPartialDate(date, 'year')).toBe('1610');
    expect(formatPartialDate(null, 'day')).toBeNull();
  });

  it('builds the entity fields, or nothing without a value', () => {
    expect(toDateFields('dateOfBirth', undefined)).toEqual({});
    expect(toDateFields('dateOfBirth', '1564')).toEqual({
      dateOfBirth: new Date(Date.UTC(1564, 0, 1)),
      dateOfBirthPrecision: 'year',
    });
  });
});
