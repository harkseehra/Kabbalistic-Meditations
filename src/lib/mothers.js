// The three mothers and their children — the author's own
// definitions, not the text of Sefer Yetzirah. One module, so every
// page on the site reads the same definitions from one place.
//
// 'first' and 'second' are the first and second parents; 'own' is
// its own dimension; 'mother' is one of the three herself. Alef can
// be a secondary parent for Vav, Tzadi and Tav. Mem is a mother.
//
// The author's rules: all "th" endings are Shin; all "nun" endings
// are Shin.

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
  Bet: { kind: 'child', first: 'Shin' },
  Gimel: { kind: 'child', first: 'Mem', second: 'Alef' },
  Dalet: { kind: 'child', first: 'Alef', second: 'Shin' },
  He: { kind: 'child', first: 'Alef' },
  Vav: { kind: 'own', secondary: 'Alef' },
  Zayin: { kind: 'child', first: 'Shin' },
  Chet: { kind: 'child', first: 'Shin' },
  Tet: { kind: 'child', first: 'Shin' },
  Yud: { kind: 'own' },
  Kaf: { kind: 'child', first: 'Alef' },
  Lamed: { kind: 'child', first: 'Alef', second: 'Mem' },
  Mem: { kind: 'mother' },
  Nun: { kind: 'child', first: 'Shin' },
  Samekh: { kind: 'child', first: 'Mem' },
  Ayin: { kind: 'child', first: 'Shin' },
  Peh: { kind: 'child', first: 'Alef' },
  Tzadi: { kind: 'own', secondary: 'Alef' },
  Kuf: { kind: 'child', first: 'Alef' },
  Resh: { kind: 'child', first: 'Shin' },
  Shin: { kind: 'mother' },
  Tav: { kind: 'own', secondary: 'Alef' },
};

export const MOTHER_CHILDREN = {
  Alef: { first: ['Dalet', 'He', 'Kaf', 'Lamed', 'Peh', 'Kuf'], second: ['Gimel'], secondary: ['Vav', 'Tzadi', 'Tav'] },
  Mem: { first: ['Gimel', 'Samekh'], second: ['Lamed'], secondary: [] },
  Shin: { first: ['Bet', 'Zayin', 'Chet', 'Tet', 'Nun', 'Ayin', 'Resh'], second: ['Dalet'], secondary: [] },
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
  if (m.kind === 'own') {
    return m.secondary
      ? 'Own dimension — ' + DISPLAY[m.secondary] + '&nbsp;' + heb(m.secondary) + '&nbsp;can be secondary parent'
      : 'Own dimension';
  }
  if (m.second) return 'Mothers: ' + DISPLAY[m.first] + '&nbsp;' + heb(m.first) + '&nbsp;first, ' + DISPLAY[m.second] + '&nbsp;' + heb(m.second) + '&nbsp;second';
  return 'Mother: ' + DISPLAY[m.first] + '&nbsp;' + heb(m.first);
}

// The same line, as plain text — no markup, for text-only contexts.
export function motherText(name) {
  const m = HIS_MOTHERS[canonicalName(name)];
  if (!m) return '';
  if (m.kind === 'mother') return 'Mother';
  if (m.kind === 'own') {
    return m.secondary
      ? 'Own dimension — ' + DISPLAY[m.secondary] + ' can be secondary parent'
      : 'Own dimension';
  }
  if (m.second) return 'Mothers: ' + DISPLAY[m.first] + ' first, ' + DISPLAY[m.second] + ' second';
  return 'Mother: ' + DISPLAY[m.first];
}

// Filter keys for the mother chips: every mother that holds the
// letter, first, second or secondary — plus 'own' and 'mother'.
export function filterKeys(name) {
  const m = HIS_MOTHERS[canonicalName(name)];
  if (!m) return '';
  if (m.kind === 'mother') return 'mother';
  const keys = [];
  if (m.kind === 'own') {
    keys.push('own');
    if (m.secondary) keys.push(m.secondary.toLowerCase());
    return keys.join(' ');
  }
  keys.push(m.first.toLowerCase());
  if (m.second) keys.push(m.second.toLowerCase());
  return keys.join(' ');
}

// The tint key for a letter's card: its first parent, or 'own' when
// it is its own dimension.
export function motherTint(name) {
  const m = HIS_MOTHERS[canonicalName(name)];
  if (!m) return 'own';
  if (m.kind === 'mother') return canonicalName(name).toLowerCase();
  if (m.kind === 'own') return 'own';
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

// The mother pill: glyph + English name in one pill, coloured by
// mother — Shin red, Alef green, Mem blue. Solid is white text on the
// mother's colour (filter chips active, the three mother cards); soft
// is the mother's colour on its tint (filter chips at rest, mother
// lines, fact values). Own dimension is a neutral outline pill. Size
// 'sm' is the 24px fact-value pill; 'lg' is the 36px mother-card pill,
// which also carries the element word.
const MOTHER_ELEMENT = { Alef: 'Air', Mem: 'Water', Shin: 'Fire' };

export function motherPill(motherKey, { solid = false, size = '' } = {}) {
  const key = String(motherKey || 'own').toLowerCase();
  const sizeCls = size ? ' mother-pill-' + size : '';
  if (key === 'own') {
    return '<span class="mother-pill mother-pill-own' + sizeCls + '">Own dimension</span>';
  }
  const canon = canonicalName(motherKey);
  const name = DISPLAY[canon] || motherKey;
  const label = size === 'lg' ? name + ' — ' + MOTHER_ELEMENT[canon] : name;
  const fill = solid ? 'mother-pill-solid' : 'mother-pill-soft';
  return '<span class="mother-pill mother-pill-' + key + ' ' + fill + sizeCls + '"><span class="heb">' + GLYPH[canon] + '</span> ' + label + '</span>';
}

// The mother line as pills: the mother — or mothers — that hold the
// letter, each as a pill, with the qualifier ('first', 'second', 'can
// be secondary parent') left as plain text beside it. Two mothers →
// two pills in order. A mother herself is her own pill.
export function motherPills(name, opts = {}) {
  const m = HIS_MOTHERS[canonicalName(name)];
  if (!m) return '';
  if (m.kind === 'mother') return motherPill(name, opts);
  if (m.kind === 'own') {
    return m.secondary
      ? motherPill('own', opts) + ' — ' + motherPill(m.secondary, opts) + ' can be secondary parent'
      : motherPill('own', opts);
  }
  if (m.second) return motherPill(m.first, opts) + ' first, ' + motherPill(m.second, opts) + ' second';
  return motherPill(m.first, opts);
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
