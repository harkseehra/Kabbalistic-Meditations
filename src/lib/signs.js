// Sign language (Dec 18): icons where they serve — navigation a
// challenged reader can scan by shape as well as word, fact labels
// with a small sign, counts circled. Never decoration everywhere:
// every mark names the thing beside it, text always remains, and
// icons are aria-hidden so screen readers hear the word once.
const svg = (inner) =>
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + inner + '</svg>';

export const NAV_ICONS = {
  today: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.5 4.5l2 2M17.5 17.5l2 2M19.5 4.5l-2 2M6.5 17.5l-2 2"/>'),
  horoscope: svg('<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-20 12 12)"/><circle cx="19" cy="6" r="1.4" fill="currentColor" stroke="none"/>'),
  'birth chart': svg('<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.5 5.5l13 13M18.5 5.5l-13 13"/>'),
  practice: svg('<path d="M12 20c-4 0-7-2.5-8-6 3 0 5.5 1 7 3-1-4 0-8 1-11 1 3 2 7 1 11 1.5-2 4-3 7-3-1 3.5-4 6-8 6Z"/>'),
  prayer: svg('<path d="M12 4v16M6 8c2-1.5 4-2 6-2s4 .5 6 2v12c-2-1.5-4-2-6-2s-4 .5-6 2Z"/>'),
  'heaven gates': svg('<path d="M5 21V11a7 7 0 0 1 14 0v10M3 21h18M12 21v-8"/>'),
  '231 gates': svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/>'),
  '231 wheel': svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><path d="M21 12h-3.5M12 3v3.5M3 12h3.5M12 21v-3.5"/>'),
  mothers: svg('<circle cx="7" cy="9" r="3.2"/><circle cx="17" cy="9" r="3.2"/><circle cx="12" cy="16.5" r="3.2"/>'),
  'hebrew alphabet': svg('<path d="M5 5l14 14M19 5L5 19M12 3v18"/>'),
  'tree of life': svg('<circle cx="12" cy="4" r="2"/><circle cx="6" cy="10" r="2"/><circle cx="18" cy="10" r="2"/><circle cx="12" cy="14" r="2"/><circle cx="12" cy="20" r="2"/><path d="M12 6 7 8.5M12 6l5 2.5M7.5 11.5 11 13M16.5 11.5 13 13M12 16v2"/>'),
};

// Fact-label signs: one small mark per kind of information, the
// same on every page, so Body / Gate / Mother are known by shape.
export const LABEL_SIGNS = {
  Body: '◎', Organ: '◎', Faculty: '✦', Element: '△', Mother: 'א',
  'Day’s mother': 'א', Gate: '⌖', Name: 'ה', Planet: '☉', Day: '☀',
  Sign: '♈', Month: '☾', Dates: '☾', Class: '◆', Place: '⌂',
  Year: '↻', Gematria: '◯', Foundation: '▽', Strongest: '★',
  Ruler: '☉', Weather: '≋', Sefirah: '●', Course: '↻', Next: '→',
  Stay: '◐', Now: '●', Enters: '→', First: '①', Second: '②',
};
export function labelSign(label) {
  const s = LABEL_SIGNS[label];
  return s ? '<span class="sign-ico" aria-hidden="true">' + s + '</span>' : '';
}
