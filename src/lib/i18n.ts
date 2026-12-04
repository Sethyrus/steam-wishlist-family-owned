import { browser } from 'wxt/browser';
import { DEFAULT_LOCALE, LOCALES, MESSAGES, type Locale, type MessageKey } from '@/locales';

export type LocalePreference = 'auto' | Locale;

const STORAGE_KEY = 'uiLocale';
let preference: LocalePreference = 'auto';
let active: Locale = DEFAULT_LOCALE;

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

/** `auto` sigue el idioma del navegador; si no está disponible, cae al idioma por defecto. */
export function resolveLocale(pref: string | null | undefined, uiLanguage: string): Locale {
  if (pref && pref !== 'auto' && isLocale(pref)) return pref;
  const base = uiLanguage.replace('_', '-').split('-')[0]?.toLowerCase();
  return base && isLocale(base) ? base : DEFAULT_LOCALE;
}

function uiLanguage(): string {
  try {
    return browser.i18n?.getUILanguage?.() ?? '';
  } catch {
    // Algunos entornos (tests) no implementan i18n.getUILanguage.
    return '';
  }
}

function format(template: string, subs?: Record<string, string | number>): string {
  if (!subs) return template;
  return template.replace(/\{(\w+)\}/g, (_, name: string) => String(subs[name] ?? `{${name}}`));
}

/** Traduce una clave al idioma activo. El idioma se cambia desde el panel. */
export function t(key: MessageKey, subs?: Record<string, string | number>): string {
  const dict = MESSAGES[active] ?? MESSAGES[DEFAULT_LOCALE];
  return format(dict[key] ?? MESSAGES[DEFAULT_LOCALE][key] ?? key, subs);
}

export function getActiveLocale(): Locale {
  return active;
}

/** Para tests y para aplicar un idioma ya resuelto. */
export function setActiveLocale(locale: Locale): void {
  active = locale;
}

export function getLocalePreference(): LocalePreference {
  return preference;
}

export async function initLocale(): Promise<void> {
  const got = await browser.storage.local.get(STORAGE_KEY);
  const stored = got[STORAGE_KEY];
  preference = isLocale(stored) ? stored : 'auto';
  active = resolveLocale(preference, uiLanguage());
}

export async function setLocalePreference(pref: LocalePreference): Promise<void> {
  preference = pref;
  await browser.storage.local.set({ [STORAGE_KEY]: pref });
  active = resolveLocale(pref, uiLanguage());
}
