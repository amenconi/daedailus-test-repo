/**
 * Utility helper functions
 * Convention: camelCase function names
 * Convention: Explicit return types
 */

/**
 * Generates a unique identifier
 * @returns A unique string ID
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * Formats a date to ISO string
 * @param date - The date to format
 * @returns ISO formatted date string
 */
export function formatDateISO(date: Date): string {
  return date.toISOString();
}

/**
 * Formats a date to US format (MM/DD/YYYY)
 * @param date - The date to format
 * @returns US formatted date string
 */
export function formatDateUS(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const year = date.getFullYear();
  return `${month}/${day}/${year}`;
}

/**
 * Formats a date to EU format (DD/MM/YYYY)
 * @param date - The date to format
 * @returns EU formatted date string
 */
export function formatDateEU(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

/**
 * Safely parses JSON string
 * @param jsonString - The JSON string to parse
 * @returns Parsed object or null if invalid
 */
export function safeJsonParse<T>(jsonString: string): T | null {
  try {
    return JSON.parse(jsonString) as T;
  } catch {
    return null;
  }
}

/**
 * Delays execution for specified milliseconds
 * @param ms - Milliseconds to delay
 * @returns Promise that resolves after delay
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Truncates a string to specified length
 * @param str - The string to truncate
 * @param maxLength - Maximum length
 * @param suffix - Suffix to add when truncated (default: '...')
 * @returns Truncated string
 */
export function truncate(str: string, maxLength: number, suffix = '...'): string {
  if (str.length <= maxLength) {
    return str;
  }
  return str.substring(0, maxLength - suffix.length) + suffix;
}

/**
 * Checks if a value is not null or undefined
 * @param value - Value to check
 * @returns True if value is defined
 */
export function isDefined<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined;
}

/**
 * Capitalizes the first letter of a string
 * @param str - The string to capitalize
 * @returns Capitalized string
 */
export function capitalize(str: string): string {
  if (str.length === 0) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Formats a number as a currency string
 * @param amount - The numeric amount to format
 * @param currency - The currency code (default: 'USD')
 * @returns Formatted currency string with proper locale formatting
 * @example
 * formatCurrency(1234.56) // '$1,234.56'
 * formatCurrency(-1234.56) // '($1,234.56)'
 * formatCurrency(1234.56, 'EUR') // '€1,234.56'
 */
export function formatCurrency(amount: number, currency = 'USD'): string {
  const isNegative = amount < 0;
  const absoluteAmount = Math.abs(amount);

  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const formatted = formatter.format(absoluteAmount);

  // Wrap negative numbers in parentheses instead of using minus sign
  return isNegative ? `(${formatted})` : formatted;
}

// Constants
export const MAX_RETRIES = 3;
export const DEFAULT_PAGE_SIZE = 20;
export const API_TIMEOUT_MS = 30000;
