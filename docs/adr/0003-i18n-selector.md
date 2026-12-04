# ADR 0003: i18n con `_locales` y selector de idioma en el panel

- **Estado**: aceptada (2026-12-04).
- **Contexto**: la interfaz estaba solo en español. `browser.i18n` sigue el idioma del navegador/SO y no permite cambiarlo en runtime, así que por sí solo no cubre la opción de elegir otro idioma desde la extensión.
- **Decisión**:
  - Diccionarios de UI en `src/locales/<lang>.ts` (es, en, fr, it, de) y `t()` propio en `src/lib/i18n.ts`, con preferencia `uiLocale` en `storage.local`.
  - El panel **👪 Familia** incluye un `<select>` con **Automático** (idioma del navegador) y los idiomas disponibles; al cambiarlo se repintan el panel y los badges.
  - El manifest se localiza con `public/_locales/<lang>/messages.json`, `__MSG_extensionName__`/`__MSG_extensionDescription__` y `default_locale: 'en'`.
- **Alternativas descartadas**:
  - Solo `browser.i18n`: sin selector en runtime.
  - `@wxt-dev/i18n`: está construido sobre `browser.i18n`, así que arrastra la misma limitación.
  - Cargar JSON remotos o duplicar diccionarios: innecesario; el bundle es pequeño.
- **Consecuencias**:
  - El nombre y la descripción que muestra Chrome siguen el idioma del navegador, no el selector (limitación de la API de extensiones). La ficha de la Chrome Web Store se localiza aparte.
  - La preferencia de idioma se guarda en `storage.local`; actualizar `PRIVACY.md`/`SECURITY.md`.
  - Añadir un idioma = un diccionario en `src/locales/`, una entrada en `LOCALE_LABELS`/`LOCALES` y su `public/_locales/<lang>/messages.json`.
