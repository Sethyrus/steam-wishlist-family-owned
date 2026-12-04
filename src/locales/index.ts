import de from './de';
import en from './en';
import es from './es';
import fr from './fr';
import it from './it';

export const LOCALES = ['es', 'en', 'fr', 'it', 'de'] as const;
export type Locale = (typeof LOCALES)[number];
export type MessageKey = keyof typeof es;

export const MESSAGES: Record<Locale, Record<MessageKey, string>> = { es, en, fr, it, de };
export const DEFAULT_LOCALE: Locale = 'en';
export const AVAILABLE_LOCALES = LOCALES;
export const LOCALE_LABELS: Record<Locale, string> = {
  es: 'Español',
  en: 'English',
  fr: 'Français',
  it: 'Italiano',
  de: 'Deutsch',
};
