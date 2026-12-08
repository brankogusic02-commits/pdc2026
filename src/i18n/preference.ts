import type { Language } from './translations';
import { langFromPath, localizePath } from './paths';

// The URL decides the language. The choice made with the HR / EN / DE switch is also kept
// in browser storage (listed on the privacy page), so a returning visitor continues in it.
const STORAGE_KEY = 'pdc-lang';

/** Remember the language picked with the HR / EN / DE switch. */
export function saveLanguage(lang: Language) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* storage blocked: nothing to remember */
  }
}

/**
 * A visitor who chose English or German earlier and opens a Croatian URL continues on the
 * same page in that language. Runs once, before the router reads the address. Crawlers have
 * no saved choice, so they always get the language of the URL they asked for.
 */
export function restoreLanguage() {
  if (typeof window === 'undefined') return;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const { pathname, search, hash } = window.location;
    if ((saved === 'en' || saved === 'de') && langFromPath(pathname) === 'hr') {
      window.history.replaceState(window.history.state, '', localizePath(pathname, saved) + search + hash);
    }
  } catch {
    /* storage blocked: stay on the language of the URL */
  }
}
