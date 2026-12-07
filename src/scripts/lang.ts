// DE/EN toggle for the applicants page. Both languages are in the HTML; the initial
// language is chosen before first paint by the inline script in the page's <head>
// (?lang= > saved choice > browser language, default German) and stored in
// <html data-ui-lang>. CSS does the showing/hiding, so no JS means German.
type Lang = 'de' | 'en';
const KEY = 'ym-lang';
const root = document.documentElement;
const buttons = document.querySelectorAll<HTMLButtonElement>('[data-set-lang]');

function sync(lang: Lang) {
  buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)));
}

function choose(lang: Lang) {
  root.dataset.uiLang = lang;
  sync(lang);
  try {
    localStorage.setItem(KEY, lang);
  } catch {}
  const url = new URL(location.href);
  if (lang === 'de') url.searchParams.delete('lang');
  else url.searchParams.set('lang', lang);
  history.replaceState(null, '', url);
}

buttons.forEach((b) => b.addEventListener('click', () => choose(b.dataset.setLang as Lang)));
sync(root.dataset.uiLang === 'en' ? 'en' : 'de');
