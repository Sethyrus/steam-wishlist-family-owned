import { loadCache, saveCache } from '@/lib/cache';
import { initLocale } from '@/lib/i18n';
import { isOwnWishlist } from '@/lib/own-wishlist';
import { getSessionToken } from '@/lib/session';
import { fetchFamilyData, fetchOwnWishlist } from '@/lib/steam-api';
import { mountWidget } from '@/lib/widget';
import { applyBadges } from '@/lib/wishlist-dom';

export default defineContentScript({
  matches: ['https://store.steampowered.com/wishlist/*'],
  async main() {
    await initLocale();
    let data = await loadCache();
    if (!data) {
      try {
        data = await fetchFamilyData(fetch, getSessionToken);
        if (data) await saveCache(data);
        else console.warn('[family-owned] sin sesión de Steam o sin grupo familiar: no se muestra nada');
      } catch (err) {
        console.warn('[family-owned] no se pudo obtener la biblioteca familiar', err instanceof Error ? err.message : err);
      }
    }
    if (!data) return; // sin sesión o sin grupo familiar: no hacemos nada

    const run = () => applyBadges(document, data!);
    let pending = false;
    new MutationObserver(() => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        pending = false;
        run();
      });
    }).observe(document.body, { childList: true, subtree: true });
    run();

    if (await isOwnWishlist(location.pathname, data.self)) {
      mountWidget(document, {
        getData: () => data!,
        onLocaleChange: () => run(),
        loadWishlist: async () => (await fetchOwnWishlist(fetch, getSessionToken)) ?? [],
        refresh: async () => {
          const fresh = await fetchFamilyData(fetch, getSessionToken);
          if (!fresh) throw new Error('sin sesión o grupo');
          await saveCache(fresh);
          data = fresh;
          run();
        },
      });
    }
  },
});
