// The three mothers and their children — the author's own
// definitions, his own initiation, not the text of Sefer Yetzirah.
// One module, so every page on the site reads the same definitions
// from one place. Nothing here is presented as Sefer Yetzirah text.
//
// 'first' and 'second' are the first and second parents; 'own' is
// its own dimension; 'mother' is one of the three herself;
// 'special' is a special character; 'none' has no mother defined
// yet. A mother is her own mother: Alef's mother is Alef, Mem's
// mother is Mem, Shin's mother is Shin.
//
// Six letters are also special characters — Yod, Vav, He, Nun,
// Dalet, Tav (10 December 2026). 'special: true' sits beside the
// kind, so a letter can be a child of a mother and special, or its
// own dimension and special: He and Dalet are Alef's children and
// special; Vav and Tav are their own dimension and special.
//
// The author's rules (confirmed 9 December 2026, superseding the
// 5 December classification): the letters whose full spelling ends
// in Tav (Daleth, Cheth, Tet, Beth) have that Tav distinguished in
// Tav itself, not taken as making the letter a son of Shin. There
// are no secondary parents. Tav is its own letter, its own
// dimension, and does not fit with the mothers.

import { LETTERS, DOUBLES, MOTHERS } from './transits.js';

// Full names, in the British spelling used across the site.
export const DISPLAY = {
  Alef: 'Alef', Bet: 'Beth', Gimel: 'Gimel', Dalet: 'Daleth', He: 'He',
  Vav: 'Vav', Zayin: 'Zayn', Chet: 'Cheth', Tet: 'Teth', Yud: 'Yod',
  Kaf: 'Kaph', Lamed: 'Lamed', Mem: 'Mem', Nun: 'Nun', Samekh: 'Samekh',
  Ayin: 'Ayin', Peh: 'Pe', Tzadi: 'Tzaddi', Kuf: 'Qoph', Resh: 'Resh',
  Shin: 'Shin', Tav: 'Tav',
};

// Aliases to their canonical names, as used on the prayer page and
// in transits.js.
const CANONICAL = { Yod: 'Yud', Pe: 'Peh', Qof: 'Kuf' };

export function canonicalName(name) {
  return CANONICAL[name] || name;
}

export function displayName(name) {
  return DISPLAY[canonicalName(name)] || name;
}

export const HIS_MOTHERS = {
  Alef: { kind: 'mother' },
  Bet: { kind: 'none' },
  Gimel: { kind: 'child', first: 'Mem', second: 'Alef' },
  Dalet: { kind: 'child', first: 'Alef', special: true },
  He: { kind: 'child', first: 'Alef', special: true },
  Vav: { kind: 'own', special: true },
  Zayin: { kind: 'none' },
  Chet: { kind: 'none' },
  Tet: { kind: 'none' },
  Yud: { kind: 'special', special: true },
  Kaf: { kind: 'child', first: 'Alef' },
  Lamed: { kind: 'child', first: 'Alef' },
  Mem: { kind: 'mother' },
  Nun: { kind: 'special', special: true },
  Samekh: { kind: 'child', first: 'Mem' },
  Ayin: { kind: 'none' },
  Peh: { kind: 'child', first: 'Alef' },
  Tzadi: { kind: 'own' },
  Kuf: { kind: 'child', first: 'Alef' },
  Resh: { kind: 'child', first: 'Shin' },
  Shin: { kind: 'mother' },
  Tav: { kind: 'own', special: true },
};

// Whether a letter is one of the six special characters — Yod,
// Vav, He, Nun, Dalet, Tav. True for kind 'special' and for any
// letter carrying the 'special: true' flag beside its kind.
export function isSpecial(name) {
  const m = HIS_MOTHERS[canonicalName(name)];
  return !!(m && (m.kind === 'special' || m.special));
}

export const MOTHER_CHILDREN = {
  Alef: { first: ['Dalet', 'He', 'Kaf', 'Lamed', 'Peh', 'Kuf'], second: ['Gimel'] },
  Mem: { first: ['Gimel', 'Samekh'], second: [] },
  Shin: { first: ['Resh'], second: [] },
};

// Glyph by canonical name, from the three tables in transits.js.
export const GLYPH = {};
for (const arr of [MOTHERS, DOUBLES, LETTERS]) {
  for (const rec of arr) GLYPH[rec.name] = rec.glyph;
}

const heb = (n) => '<span class="heb">' + GLYPH[n] + '</span>';

// The mother line, as HTML: the mother — or mothers — that hold the
// letter, with the Hebrew glyph beside every English name. The spaces
// around the glyph are non-breaking: the line is often injected into a
// flex container (.fact-value), where a plain space at a text-run edge
// is trimmed, and into text extraction, where it is lost — &nbsp;
// holds in both, so the glyph never runs into the English beside it.
export function motherLine(name) {
  const m = HIS_MOTHERS[canonicalName(name)];
  if (!m) return '';
  if (m.kind === 'mother') return 'Mother';
  if (m.kind === 'special') return 'Special character';
  const special = isSpecial(name) ? ' — Special character' : '';
  if (m.kind === 'own') return 'Own dimension' + special;
  if (m.kind === 'none') return 'No mother defined yet';
  if (m.second) return 'Mothers: ' + DISPLAY[m.first] + '&nbsp;' + heb(m.first) + '&nbsp;first, ' + DISPLAY[m.second] + '&nbsp;' + heb(m.second) + '&nbsp;second' + special;
  return 'Mother: ' + DISPLAY[m.first] + '&nbsp;' + heb(m.first) + special;
}

// The same line, as plain text — no markup, for text-only contexts.
export function motherText(name) {
  const m = HIS_MOTHERS[canonicalName(name)];
  if (!m) return '';
  if (m.kind === 'mother') return 'Mother';
  if (m.kind === 'special') return 'Special character';
  const special = isSpecial(name) ? ' — Special character' : '';
  if (m.kind === 'own') return 'Own dimension' + special;
  if (m.kind === 'none') return 'No mother defined yet';
  if (m.second) return 'Mothers: ' + DISPLAY[m.first] + ' first, ' + DISPLAY[m.second] + ' second' + special;
  return 'Mother: ' + DISPLAY[m.first] + special;
}

// Filter keys for the mother chips: every mother that holds the
// letter, first or second — plus 'own', 'special', 'none' and
// 'mother'. The last three match no chip, so those letters show
// only under "All" — they hold to no mother.
export function filterKeys(name) {
  const m = HIS_MOTHERS[canonicalName(name)];
  if (!m) return '';
  if (m.kind === 'mother') return 'mother';
  if (m.kind === 'own') return 'own';
  if (m.kind === 'special') return 'special';
  if (m.kind === 'none') return 'none';
  const keys = [];
  keys.push(m.first.toLowerCase());
  if (m.second) keys.push(m.second.toLowerCase());
  return keys.join(' ');
}

// The tint key for a letter's card: its first parent, or 'own' when
// it is its own dimension, a special character, or has no mother
// defined yet — all three take the neutral tint.
export function motherTint(name) {
  const m = HIS_MOTHERS[canonicalName(name)];
  if (!m) return 'own';
  if (m.kind === 'mother') return canonicalName(name).toLowerCase();
  if (m.kind === 'own' || m.kind === 'special' || m.kind === 'none') return 'own';
  return m.first.toLowerCase();
}

// The signs of the simples a mother holds, first or second parent,
// in zodiac order.
export function signsOfMother(motherName) {
  const canon = canonicalName(motherName);
  const signs = [];
  for (const l of LETTERS) {
    const m = HIS_MOTHERS[l.name];
    if (!m || m.kind !== 'child') continue;
    if (m.first === canon || m.second === canon) signs.push(l.sign);
  }
  return signs;
}

// Pre-rendered maps for the standalone pages, whose client scripts
// cannot import this module: every letter, canonical names and the
// aliases the pages use (Yod, Pe, Qof).
export function motherHtmlMap() {
  const map = {};
  for (const name of Object.keys(HIS_MOTHERS)) map[name] = motherLine(name);
  map.Yod = map.Yud;
  map.Pe = map.Peh;
  map.Qof = map.Kuf;
  return map;
}

export function motherTextMap() {
  const map = {};
  for (const name of Object.keys(HIS_MOTHERS)) map[name] = motherText(name);
  map.Yod = map.Yud;
  map.Pe = map.Peh;
  map.Qof = map.Kuf;
  return map;
}

// The card-tint key and the filter keys, as maps, as the HTML/text
// maps above — so a page's client script reads the mothers from the
// one shared file instead of hardcoding them beside its own data.
export function motherTintMap() {
  const map = {};
  for (const name of Object.keys(HIS_MOTHERS)) map[name] = motherTint(name);
  map.Yod = map.Yud;
  map.Pe = map.Peh;
  map.Qof = map.Kuf;
  return map;
}

export function filterKeysMap() {
  const map = {};
  for (const name of Object.keys(HIS_MOTHERS)) map[name] = filterKeys(name);
  map.Yod = map.Yud;
  map.Pe = map.Peh;
  map.Qof = map.Kuf;
  return map;
}

// The mother pill: glyph + English name in one pill, coloured by
// mother — Shin red, Alef green, Mem blue. Solid is white text on the
// mother's colour (filter chips active, the three mother cards); soft
// is the mother's colour on its tint (filter chips at rest, mother
// lines, fact values). Own dimension, a special character, and no
// mother defined yet are neutral outline pills. Size 'sm' is the 24px
// fact-value pill; 'lg' is the 36px mother-card pill, which also
// carries the element word.
const MOTHER_ELEMENT = { Alef: 'Air', Mem: 'Water', Shin: 'Fire' };

export function motherPill(motherKey, { solid = false, size = '' } = {}) {
  const key = String(motherKey || 'own').toLowerCase();
  const sizeCls = size ? ' mother-pill-' + size : '';
  if (key === 'own') {
    return '<span class="mother-pill mother-pill-own' + sizeCls + '">Own dimension</span>';
  }
  if (key === 'special') {
    return '<span class="mother-pill mother-pill-own' + sizeCls + '">Special character</span>';
  }
  if (key === 'none') {
    return '<span class="mother-pill mother-pill-own' + sizeCls + '">No mother defined yet</span>';
  }
  const canon = canonicalName(motherKey);
  const name = DISPLAY[canon] || motherKey;
  const label = size === 'lg' ? name + ' — ' + MOTHER_ELEMENT[canon] : name;
  const fill = solid ? 'mother-pill-solid' : 'mother-pill-soft';
  return '<span class="mother-pill mother-pill-' + key + ' ' + fill + sizeCls + '"><span class="heb">' + GLYPH[canon] + '</span> ' + label + '</span>';
}

// The mother line as pills: the mother — or mothers — that hold the
// letter, each as a pill, with the qualifier ('first', 'second') left
// as plain text beside it. Two mothers → two pills in order. A mother
// herself is her own pill.
export function motherPills(name, opts = {}) {
  const m = HIS_MOTHERS[canonicalName(name)];
  if (!m) return '';
  if (m.kind === 'mother') return motherPill(name, opts);
  if (m.kind === 'special') return motherPill('special', opts);
  const special = isSpecial(name) ? ' ' + motherPill('special', opts) : '';
  if (m.kind === 'own') return motherPill('own', opts) + special;
  if (m.kind === 'none') return motherPill('none', opts);
  if (m.second) return motherPill(m.first, opts) + ' first, ' + motherPill(m.second, opts) + ' second' + special;
  return motherPill(m.first, opts) + special;
}

// Pre-rendered pill maps for the standalone pages, whose client
// scripts cannot import this module: the soft pill and the small soft
// pill, keyed as the mother HTML map is.
export function motherPillMap(opts = {}) {
  const map = {};
  for (const name of Object.keys(HIS_MOTHERS)) map[name] = motherPills(name, opts);
  map.Yod = map.Yud;
  map.Pe = map.Peh;
  map.Qof = map.Kuf;
  return map;
}
