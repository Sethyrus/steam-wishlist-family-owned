import { browser } from 'wxt/browser';
import { SESSION_TOKEN_MESSAGE } from './messages';
import type { TokenProvider } from './steam-api';

/**
 * La cookie `steamLoginSecure` es HttpOnly: un content script no puede leerla,
 * así que el token lo resuelve el background (ver `entrypoints/background.ts`).
 */
export const getSessionToken: TokenProvider = async () => {
  try {
    const token = await browser.runtime.sendMessage({ type: SESSION_TOKEN_MESSAGE });
    return typeof token === 'string' && token ? token : null;
  } catch {
    return null;
  }
};
