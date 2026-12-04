# ADR 0002: token de sesión desde la cookie `steamLoginSecure`

- **Estado**: aceptada (2026-12-04).
- **Contexto**: en diciembre de 2026 Steam rediseñó el storefront y `GET /pointssummary/ajaxgetasyncconfig` dejó de devolver JSON (`data.webapi_token`): ahora responde con el HTML de la página de cuenta. El fallo era silencioso (sin token no había badges ni panel, pero tampoco errores), así que pasó desapercibido hasta el issue #9.
- **Decisión**: leer la cookie HttpOnly `steamLoginSecure` (`steamid||JWT`, `aud: ["web:store"]`) desde el background con `browser.cookies.get`, declarando `permissions: ["cookies"]` y `host_permissions: ["https://store.steampowered.com/*"]`. Se extrae solo el JWT y se usa en memoria como `access_token`. El content script pide el token al background por mensaje; nunca lo persiste ni lo registra.
- **Alternativas descartadas**:
  - `optional_host_permissions` + `permissions.request()`: evita el aviso de instalación, pero exige un gesto del usuario y añadir UI.
  - Pegar el JWT a mano: cero permisos nuevos, pero caduca en ~24 h y la experiencia es mala.
  - Proxy same-origin: no existe; el antiguo endpoint devuelve HTML.
  - `credentials: 'include'` contra `api.steampowered.com`: CORS lo bloquea (401 sin token, `Access-Control-Allow-Credentials` vacío).
- **Consecuencias**: nuevo aviso de acceso al sitio al instalar (no al cargar descomprimida). `PRIVACY.md`, `SECURITY.md`, `README.md`, `CLAUDE.md` y `docs/SPEC.md` reflejan el nuevo permiso. El token sigue sin guardarse ni registrarse.
