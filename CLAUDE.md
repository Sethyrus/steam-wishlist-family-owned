# Steam Wishlist · Family Owned

Extensión MV3 (WXT + TypeScript) para Chrome/Chromium, de uso personal. En `store.steampowered.com/wishlist/*` marca cada juego que ya posee algún miembro de la Familia de Steam del usuario y muestra quién.

## Comandos
- `npm run dev` / `npm run build` → extensión en `.output/chrome-mv3` (cargar desempaquetada en chrome://extensions)
- `npm test` → Vitest (lógica pura + DOM con fixtures)
- `npm run typecheck`
- `npm run e2e:login` → UNA vez, el usuario se loguea en Steam en un Chromium con interfaz (perfil en `.e2e-profile/`, fuera de git)
- `npm run e2e` → Playwright headless con la extensión cargada y el perfil logueado; capturas en `e2e/screenshots/`

## Reglas
- Toda llamada a Steam pasa por `src/lib/steam-api.ts` (los endpoints no están documentados y pueden cambiar).
- NO depender de clases CSS hasheadas de la wishlist: localizar filas por `a[href*="/app/"]` y extraer el appid con `/app\/(\d+)/`.
- La inyección de badges debe ser idempotente y sobrevivir a re-renders (MutationObserver).
- No commitear datos personales: los fixtures se anonimizan (steamids, nombres).
- Nunca guardar ni loguear el `access_token`.
- `findRows` debe ignorar nuestra propia UI (`#family-owned-widget`, badges): si no, los badges se multiplican sin límite (hubo un bug así; hay un test de regresión).
- Todo texto/URL que venga de Steam (nombres, avatares) se inserta con `textContent`/`src` validado, nunca con `innerHTML`.
- No ocultar filas de la wishlist con CSS (lista virtualizada).
- La cookie de sesión (`steamLoginSecure`, HttpOnly) solo se lee en el background con `browser.cookies` (permisos `cookies` + `host_permissions` de `store.steampowered.com`) y se usa en memoria; nunca se guarda ni se loguea. No añadir otros `host_permissions`.
- Todo texto visible al usuario va en `src/locales/<lang>.ts` y se lee con `t()` de `src/lib/i18n.ts`; el idioma se elige en el panel (preferencia `uiLocale` en `storage.local`). No hardcodear cadenas de UI. El manifest se localiza con `public/_locales/<lang>/messages.json`.
- Referencia: `docs/SPEC.md`, `docs/steam-api.md`, `docs/PLAN.md`, `docs/adr/`.
