// Placeholder handling for all forms (contact, applicant, supporter).
// TODO: once a backend exists, set the form's `action` and POST the FormData
// to it here (e.g. fetch(form.action, { method: 'POST', body: new FormData(form) })).
const MESSAGES = {
  de: {
    invalid: 'Bitte füllen Sie alle Pflichtfelder aus und stimmen Sie der Kontaktaufnahme zu.',
    ok: 'Danke! Wir melden uns bald bei Ihnen.',
  },
  en: {
    invalid: 'Please fill in all required fields and agree to be contacted.',
    ok: 'Thank you! We will get back to you soon.',
  },
};

document.querySelectorAll<HTMLFormElement>('form[data-form]').forEach((form) => {
  const status = form.querySelector<HTMLElement>('.form-status');
  const lang = form.closest<HTMLElement>('[lang]')?.lang === 'en' ? 'en' : 'de';

  const show = (kind: 'ok' | 'error', text: string) => {
    if (!status) return;
    status.textContent = text;
    status.classList.toggle('is-ok', kind === 'ok');
    status.classList.toggle('is-error', kind === 'error');
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      show('error', MESSAGES[lang].invalid);
      return;
    }
    // Not sent anywhere yet — see TODO above.
    show('ok', MESSAGES[lang].ok);
    form.reset();
  });
});
