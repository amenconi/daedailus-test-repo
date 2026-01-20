/**
 * Tests for helper utility functions
 */

import { describe, it, expect } from 'vitest';
import {
  generateId,
  formatDateISO,
  formatDateUS,
  formatDateEU,
  safeJsonParse,
  truncate,
  isDefined,
  capitalize,
  greet,
} from '../src/utils/helpers.js';

describe('generateId', () => {
  it('should generate unique IDs', () => {
    const id1 = generateId();
    const id2 = generateId();
    expect(id1).not.toBe(id2);
  });

  it('should generate string IDs', () => {
    const id = generateId();
    expect(typeof id).toBe('string');
    expect(id.length).toBeGreaterThan(0);
  });
});

describe('formatDateISO', () => {
  it('should format date to ISO string', () => {
    const date = new Date('2024-01-15T10:30:00Z');
    const formatted = formatDateISO(date);
    expect(formatted).toBe('2024-01-15T10:30:00.000Z');
  });
});

describe('formatDateUS', () => {
  it('should format date to US format (MM/DD/YYYY)', () => {
    const date = new Date('2024-01-15');
    const formatted = formatDateUS(date);
    expect(formatted).toBe('01/15/2024');
  });

  it('should pad single digit months and days', () => {
    const date = new Date('2024-03-05');
    const formatted = formatDateUS(date);
    expect(formatted).toBe('03/05/2024');
  });
});

describe('formatDateEU', () => {
  it('should format date to EU format (DD/MM/YYYY)', () => {
    const date = new Date('2024-01-15');
    const formatted = formatDateEU(date);
    expect(formatted).toBe('15/01/2024');
  });
});

describe('safeJsonParse', () => {
  it('should parse valid JSON', () => {
    const result = safeJsonParse<{ name: string }>('{"name": "test"}');
    expect(result).toEqual({ name: 'test' });
  });

  it('should return null for invalid JSON', () => {
    const result = safeJsonParse('not valid json');
    expect(result).toBeNull();
  });

  it('should return null for empty string', () => {
    const result = safeJsonParse('');
    expect(result).toBeNull();
  });
});

describe('truncate', () => {
  it('should truncate long strings', () => {
    const result = truncate('This is a long string', 10);
    expect(result).toBe('This is...');
  });

  it('should not truncate short strings', () => {
    const result = truncate('Short', 10);
    expect(result).toBe('Short');
  });

  it('should use custom suffix', () => {
    const result = truncate('This is a long string', 12, '…');
    expect(result).toBe('This is a l…');
  });
});

describe('isDefined', () => {
  it('should return true for defined values', () => {
    expect(isDefined('string')).toBe(true);
    expect(isDefined(0)).toBe(true);
    expect(isDefined(false)).toBe(true);
    expect(isDefined({})).toBe(true);
  });

  it('should return false for null', () => {
    expect(isDefined(null)).toBe(false);
  });

  it('should return false for undefined', () => {
    expect(isDefined(undefined)).toBe(false);
  });
});

describe('capitalize', () => {
  it('should capitalize first letter', () => {
    expect(capitalize('hello')).toBe('Hello');
  });

  it('should handle empty string', () => {
    expect(capitalize('')).toBe('');
  });

  it('should handle already capitalized string', () => {
    expect(capitalize('Hello')).toBe('Hello');
  });

  it('should only capitalize first letter', () => {
    expect(capitalize('hELLO wORLD')).toBe('HELLO wORLD');
  });
});

describe('greet', () => {
  it('should return personalized greeting for non-empty name', () => {
    expect(greet('Alice')).toBe('Hello, Alice!');
  });

  it('should return default greeting for empty string', () => {
    expect(greet('')).toBe('Hello, friend!');
  });

  it('should handle names with spaces', () => {
    expect(greet('John Doe')).toBe('Hello, John Doe!');
  });

  it('should handle single character names', () => {
    expect(greet('A')).toBe('Hello, A!');
  });
});
