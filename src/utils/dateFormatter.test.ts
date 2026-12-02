import { describe, it, expect } from 'vitest';
import { formatEventDate, formatNewsDate } from './dateFormatter';

describe('formatEventDate', () => {
  it('formats a valid date string', () => {
    expect(formatEventDate('2024-01-01T14:30:00')).toBe('lundi 1 janvier 2024 à 14:30');
  });

  it('returns empty string for falsy input', () => {
    expect(formatEventDate(null)).toBe('');
    expect(formatEventDate('')).toBe('');
  });

  it('preserves recurring schedules and historic French dates', () => {
    expect(formatEventDate('Chaque Mercredi et Dimanche')).toBe('Chaque Mercredi et Dimanche');
    expect(formatEventDate('15 Mai 2024')).toBe('15 Mai 2024');
    expect(formatEventDate(new Date('invalid'))).toBe('');
  });
});

describe('formatNewsDate', () => {
  it('keeps the existing French publication date readable', () => {
    expect(formatNewsDate('15 Mai 2024')).toBe('15 Mai 2024');
    expect(formatNewsDate('2026-12-02')).toBe('2 décembre 2026');
    expect(formatNewsDate(null)).toBe('');
  });
});
