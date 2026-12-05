import { siWhatsapp, siFacebook, siInstagram, siTiktok, siGmail } from 'simple-icons';

const brand = (p) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${p}"/></svg>`;

// LinkedIn is not in simple-icons any more: simple hand-drawn "in" square.
const linkedin = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill-rule="evenodd" d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm3.1 6.2H4.8V19h2.3V9.2zM5.95 5.6a1.35 1.35 0 1 0 0 2.7 1.35 1.35 0 0 0 0-2.7zM19 19v-5.4c0-2.6-1.4-3.8-3.2-3.8-1.5 0-2.1.8-2.5 1.4V9.2H11V19h2.3v-5.1c0-1.3.7-2.1 1.8-2.1s1.6.8 1.6 2.1V19H19z"/></svg>`;

export const icons = {
  email: brand(siGmail.path),
  whatsapp: brand(siWhatsapp.path),
  facebook: brand(siFacebook.path),
  instagram: brand(siInstagram.path),
  tiktok: brand(siTiktok.path),
  linkedin
};
