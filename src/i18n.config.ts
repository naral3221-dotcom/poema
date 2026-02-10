export const locales = ['ko', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'ko';

/**
 * Type guard to check if a string is a valid locale
 */
export function isValidLocale(value: string): value is Locale {
    return locales.includes(value as Locale);
}

/**
 * Safely convert a string to Locale type
 * Returns defaultLocale if the value is not a valid locale
 */
export function toLocale(value: string): Locale {
    return isValidLocale(value) ? value : defaultLocale;
}
