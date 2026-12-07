// The Punjabi (Shahmukhi) display strings for the site — DRAFTS for
// the author's correction. He reads Perso-Arabic script and speaks
// Punjabi, and these are his to correct line by line. Nothing here is
// final, and nothing here is his words. The English stays beside the
// Punjabi everywhere: a mixed line always starts in English (LTR
// first), then the pointed Hebrew, then the Punjabi.
//
// One module, so every page reads the same Punjabi from one place:
// the words that repeat everywhere (letter names, mothers, planets,
// days, gates) are translated once here, and later pages reuse them.

import { gematriaOf } from './letters.js';
import { GLYPH, HIS_MOTHERS, canonicalName } from './mothers.js';

// Letter names — Shahmukhi transliteration of the British display
// names (Beth, Daleth, Zayn, Cheth, Teth, Yod, Kaph, Tzaddi, Qoph).
export const PA_LETTER = {
  Alef: 'الف', Bet: 'بیتھ', Gimel: 'گمل', Dalet: 'دلیتھ', He: 'ہے',
  Vav: 'واو', Zayin: 'زین', Chet: 'چیتھ', Tet: 'ٹیتھ', Yud: 'یود',
  Kaf: 'کاف', Lamed: 'لامد', Mem: 'میم', Nun: 'نون', Samekh: 'سامکھ',
  Ayin: 'عین', Peh: 'پے', Tzadi: 'تزادی', Kuf: 'قوف', Resh: 'ریش',
  Shin: 'شین', Tav: 'تاو',
};
// Aliases the site uses for the same letters.
PA_LETTER.Yod = PA_LETTER.Yud;
PA_LETTER.Pe = PA_LETTER.Peh;
PA_LETTER.Qof = PA_LETTER.Kuf;

export function paLetter(name) {
  return PA_LETTER[canonicalName(name)] || PA_LETTER[name] || '';
}

// Sefirot names — Shahmukhi transliteration, shown beside the English.
export const PA_SEFIRAH = {
  Keter: 'کیتر', Chakhmah: 'چکمہ', Binah: 'بینہ', Chesed: 'چیسد',
  Gevurah: 'گیورہ', Tiferet: 'ٹیفیرت', Netzach: 'نیتزخ', Hod: 'ہود',
  Yesod: 'یسود', Malkhut: 'ملکوت',
};

export function paSefirah(name) {
  return PA_SEFIRAH[name] || '';
}

// Fact labels.
export const PA_LABEL = {
  Mother: 'ماں', Planet: 'سیارہ', Day: 'دِن',
  'Face gate': 'چہرے دا دروازہ', Organ: 'عضو',
};

// Fact values — planets, days, face gates.
export const PA_PLANET = {
  Saturn: 'زحل', Jupiter: 'مشتری', Mars: 'مریخ', Sun: 'سورج',
  Venus: 'زہرہ', Mercury: 'عطارد', Moon: 'چن',
};

export const PA_DAY = {
  Sunday: 'اتوار', Monday: 'سوموار', Tuesday: 'منگلوار', Wednesday: 'بدھوار',
  Thursday: 'جمعرات', Friday: 'جمعہ', Saturday: 'ہفتہ',
};

export const PA_GATE = {
  'right eye': 'سجّی اکھ', 'left eye': 'کھبّی اکھ',
  'right ear': 'سجّا کن', 'left ear': 'کھبّا کن',
  'right nostril': 'سجّی نک', 'left nostril': 'کھبّی نک',
  mouth: 'منہ',
};

// Shape names, by gematria value — the flat marks. The seven solids
// have their own names below.
export const PA_SHAPE = {
  1: 'نقطہ', 2: 'لکیر', 3: 'تکون', 9: 'نو رخی', ring: 'گھیرا',
};

// The seven 3D solids, by letter — the points are the value, so the
// solid keeps exactly that many corners.
export const PA_SOLID = {
  Dalet: 'چار رخی', He: 'چوکور ہرم', Vav: 'اٹھ رخی', Zayin: 'چھ رخی ہرم',
  Chet: 'مکعب', Yud: 'پنج رخی منشور', Kaf: 'بارہ رخی',
};

// The gematria caption in Punjabi: "4 نقطے — چار رخی". The value is
// 1 only for Alef, whose caption is singular: "1 نقطہ — نقطہ".
export function gemCaptionPa(name) {
  const canon = canonicalName(name);
  const n = gematriaOf(name);
  if (!n) return '';
  if (PA_SOLID[canon]) return n + ' نقطے — ' + PA_SOLID[canon];
  if (n === 1) return '1 نقطہ — ' + PA_SHAPE[1];
  if (n <= 10) return n + ' نقطے — ' + (PA_SHAPE[n] || PA_SHAPE.ring);
  return n + ' نقطے — ' + PA_SHAPE.ring;
}

// Filter chips. "Doubles" and "Elementals" are the site's own
// category names — these renderings are drafts, for the author to
// confirm.
export const PA_CHIP = {
  all: 'سبھ', sefirah: 'سفیرے', mother: 'ماواں', double: 'دوہرے', elemental: 'عنصری',
};

// Class words, as shown beside a row ("Double 3" — "دوہرا 3").
export const PA_CLASS = {
  Sefirah: 'سفیرہ', Mother: 'ماں', Double: 'دوہرا', Elemental: 'عنصری',
};

export function classPa(cls) {
  const parts = String(cls).split(' ');
  const word = PA_CLASS[parts[0]] || parts[0];
  return parts.length > 1 ? word + ' ' + parts.slice(1).join(' ') : word;
}

// Wrap Punjabi text in the Nastaliq span, so it takes the Shahmukhi
// face and a line-height the script needs.
export function paHtml(text) {
  return '<span class="pa">' + text + '</span>';
}

// The mother pill, in Punjabi: glyph + Punjabi name in one pill,
// coloured by mother — Shin red, Alef green, Mem blue — as on the
// English pages. The qualifiers ("first", "second", "can be
// secondary parent", "Own dimension") stay in English: no glossary
// entry yet — the author will give their Punjabi. The element word
// on the large pill likewise stays in English.
const MOTHER_ELEMENT = { Alef: 'Air', Mem: 'Water', Shin: 'Fire' };

export function motherPillPa(motherKey, { solid = false, size = '' } = {}) {
  const key = String(motherKey || 'own').toLowerCase();
  const sizeCls = size ? ' mother-pill-' + size : '';
  if (key === 'own') {
    return '<span class="mother-pill mother-pill-own' + sizeCls + '">Own dimension</span>';
  }
  const canon = canonicalName(motherKey);
  const name = PA_LETTER[canon] || motherKey;
  const label = size === 'lg' ? name + ' — ' + MOTHER_ELEMENT[canon] : name;
  const fill = solid ? 'mother-pill-solid' : 'mother-pill-soft';
  return '<span class="mother-pill mother-pill-' + key + ' ' + fill + sizeCls + '"><span class="heb">' + GLYPH[canon] + '</span> ' + paHtml(label) + '</span>';
}

// The mother line as pills, in Punjabi — the mother, or mothers,
// that hold the letter, each as a pill, with the qualifier left as
// plain English beside it, as on the English pages.
export function motherPillsPa(name, opts = {}) {
  const m = HIS_MOTHERS[canonicalName(name)];
  if (!m) return '';
  if (m.kind === 'mother') return motherPillPa(name, opts);
  if (m.kind === 'own') {
    return m.secondary
      ? motherPillPa('own', opts) + ' — ' + motherPillPa(m.secondary, opts) + ' can be secondary parent'
      : motherPillPa('own', opts);
  }
  if (m.second) return motherPillPa(m.first, opts) + ' first, ' + motherPillPa(m.second, opts) + ' second';
  return motherPillPa(m.first, opts);
}
