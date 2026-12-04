import { browser } from 'wxt/browser';
import { SESSION_TOKEN_MESSAGE } from '@/lib/messages';
import { parseSessionCookie } from '@/lib/steam-api';

export default defineBackground(() => {
  browser.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message?.type !== SESSION_TOKEN_MESSAGE) return;
    browser.cookies
      .get({ url: 'https://store.steampowered.com/', name: 'steamLoginSecure' })
      .then((cookie) => sendResponse(parseSessionCookie(cookie?.value)))
      .catch(() => sendResponse(null));
    return true; // la respuesta es asíncrona
  });
});
