// Language toggle (all pages). Both languages are in the HTML; the initial language is
// chosen before first paint by the inline script in Base.astro and stored in
// <html data-ui-lang>. CSS shows/hides the content, so without JS it stays German.
type Lang = 'de' | 'en';
const KEY = 'ym-lang';
const root = document.documentElement;
const buttons = document.querySelectorAll<HTMLButtonElement>('[data-set-lang]');

function render(lang: Lang) {
  root.dataset.uiLang = lang;
  root.lang = lang;
  buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)));
  document.title = (lang === 'en' ? root.dataset.titleEn : root.dataset.titleDe) ?? document.title;
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', (lang === 'en' ? root.dataset.descEn : root.dataset.descDe) ?? '');
  document.querySelectorAll<HTMLElement>('[data-label-en]').forEach((el) => {
    if (!el.dataset.labelDe) el.dataset.labelDe = el.getAttribute('aria-label') ?? '';
    el.setAttribute('aria-label', lang === 'en' ? el.dataset.labelEn! : el.dataset.labelDe);
  });
}

function choose(lang: Lang) {
  render(lang);
  try {
    localStorage.setItem(KEY, lang);
  } catch {}
  const url = new URL(location.href);
  if (url.searchParams.has('lang')) {
    if (lang === 'de') url.searchParams.delete('lang');
    else url.searchParams.set('lang', lang);
    history.replaceState(null, '', url);
  }
}

buttons.forEach((b) => b.addEventListener('click', () => choose(b.dataset.setLang as Lang)));
render(root.dataset.uiLang === 'en' ? 'en' : 'de');
