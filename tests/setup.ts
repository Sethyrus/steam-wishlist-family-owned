import { beforeEach, vi } from 'vitest';
import { fakeBrowser } from 'wxt/testing/fake-browser';
import { setActiveLocale } from '../src/lib/i18n';

vi.stubGlobal('chrome', fakeBrowser);
vi.stubGlobal('browser', fakeBrowser);
(fakeBrowser.i18n as { getUILanguage?: () => string }).getUILanguage = () => 'es-ES';

beforeEach(async () => {
  await fakeBrowser.storage.local.remove('uiLocale');
  setActiveLocale('es');
});
