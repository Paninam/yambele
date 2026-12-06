// Single source of truth for every value that is still a placeholder.
// Keep the [brackets] until the real value is confirmed — they render as
// highlighted placeholders (see `.ph` in global.css) so unfinished text is visible.
// Pre-launch checklist: see README.md.

export const site = {
  name: 'YaMbele Network',
  tagline: 'Ankommen & Bleiben · aus Hof',

  // Prices — to be confirmed after the January price test.
  prices: {
    annual: '[2.400 €]', // Angebot A: Ankommen & Bleiben, per trainee and year
    placement: '[7.500 €]', // Angebot B: placement from Kenya, per trainee
    fee: '[150 €]',
  },
  reservationDeadline: '[28. Februar 2027]',

  contact: {
    email: '[E-Mail]',
    phone: '[Telefon]',
  },

  // Legal entities (footer + Impressum).
  verein: {
    name: '[Name]',
    register: '[Nr.]',
    board: '[Namen]',
  },
  ug: {
    name: '[Firma]',
    register: '[Nr.]',
    management: '[Namen]',
  },
  registerCourt: '[Amtsgericht]',
  address: '[Ladungsfähige Anschrift]',
};

export type Site = typeof site;
