// DE/EN toggle for the applicants page. Both languages are in the HTML;
// without JS the German block (the default) stays visible.
type Lang = 'de' | 'en';
const KEY = 'ym-lang';

const blocks = document.querySelectorAll<HTMLElement>('[data-lang]');
const buttons = document.querySelectorAll<HTMLButtonElement>('[data-set-lang]');

function read(): Lang {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (fromUrl === 'de' || fromUrl === 'en') return fromUrl;
  try {
    const stored = localStorage.getItem(KEY);
    if (stored === 'de' || stored === 'en') return stored;
  } catch {}
  return 'de';
}

function apply(lang: Lang, persist: boolean) {
  blocks.forEach((b) => (b.hidden = b.dataset.lang !== lang));
  buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)));
  if (persist) {
    try {
      localStorage.setItem(KEY, lang);
    } catch {}
    const url = new URL(location.href);
    if (lang === 'de') url.searchParams.delete('lang');
    else url.searchParams.set('lang', lang);
    history.replaceState(null, '', url);
  }
}

buttons.forEach((b) => b.addEventListener('click', () => apply(b.dataset.setLang as Lang, true)));
apply(read(), false);
