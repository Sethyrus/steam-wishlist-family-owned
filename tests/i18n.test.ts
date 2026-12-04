import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { LOCALES, LOCALE_LABELS, MESSAGES } from '../src/locales';
import { resolveLocale, setActiveLocale, t } from '../src/lib/i18n';

describe('i18n', () => {
  it('traduce en todos los idiomas', () => {
    for (const locale of LOCALES) {
      setActiveLocale(locale);
      expect(t('widgetToggle')).not.toBe('');
      expect(t('widgetToggle')).not.toBe('widgetToggle');
    }
  });

  it('sustituye los placeholders', () => {
    setActiveLocale('es');
    expect(t('widgetToggleCount', { count: 3 })).toBe('👪 Familia (3)');
    setActiveLocale('en');
    expect(t('widgetToggleCount', { count: 3 })).toBe('👪 Family (3)');
  });

  it('resuelve auto al idioma del navegador y cae al idioma por defecto', () => {
    expect(resolveLocale('auto', 'fr-FR')).toBe('fr');
    expect(resolveLocale('auto', 'de_DE')).toBe('de');
    expect(resolveLocale('auto', 'xx-YY')).toBe('en');
    expect(resolveLocale('it', 'fr-FR')).toBe('it');
    expect(resolveLocale('basura', 'es-ES')).toBe('es');
  });

  it('todas las traducciones tienen las mismas claves', () => {
    const keys = Object.keys(MESSAGES.es).sort();
    for (const locale of LOCALES) expect(Object.keys(MESSAGES[locale]).sort()).toEqual(keys);
    expect(Object.keys(LOCALE_LABELS).sort()).toEqual([...LOCALES].sort());
  });

  it('cada _locales define el nombre y la descripción del manifest', () => {
    for (const locale of LOCALES) {
      const file = path.resolve(process.cwd(), 'public/_locales', locale, 'messages.json');
      const json = JSON.parse(fs.readFileSync(file, 'utf8')) as Record<string, { message: string }>;
      expect(json.extensionName?.message).toBeTruthy();
      expect(json.extensionDescription?.message).toBeTruthy();
    }
  });

  it('una clave inexistente no rompe', () => {
    setActiveLocale('es');
    expect(t('nope' as never)).toBe('nope');
  });
});
