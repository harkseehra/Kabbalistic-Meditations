// The Prayer Order — the 32 steps as the Prayer unveils them
// (General, 22–23 December 2026): the Prayer is the website's
// first foundation; it provides the alphabets and it provides
// the sefirot, and the numbering is the direction — how
// creation started, step by step. One source, read by every
// Tree view on the site (Connection Law: nothing stands alone),
// so the square on a card, the square on a sefirah's rim and
// the step in the list above the diagram can never disagree.
//
// The square is the direction. The circled seal on a letter
// card remains the gematria. Square = direction, circle =
// gematria, never confused.
//
// Names in the British spelling (Chokhmah, Beth, Vau, Cheth,
// Teth, Daleth, Kaph, Pe, Yod, Tzaddi, Qoph, Tau), pointed
// Hebrew beside every name. `key` is the site's internal name
// (Chakhmah, Bet, Vav, Chet, Tet, Dalet, Kaf, Peh, Yud, Tzadi,
// Kuf, Tav) — the paths, gates and data tables keep those;
// only the displayed name is British. The acts are the Prayer
// rows' own (src/lib/prayer.js), unchanged. Da'at is not in
// the 32: it is kept on the chart dashed, unnumbered and
// faded — not an official part of the chart (General,
// 23 December 2026).

export const PRAYER_ORDER = [
  { n: 1, kind: 'sefirah', key: 'Keter', name: 'Keter', pointed: 'כֶּתֶר', act: 'In the beginning God created' },
  { n: 2, kind: 'letter', key: 'He', name: 'He', pointed: 'הֵא', act: 'The spirit of God hovered' },
  { n: 3, kind: 'sefirah', key: 'Chakhmah', name: 'Chokhmah', pointed: 'חָכְמָה', act: 'God said, let there be light' },
  { n: 4, kind: 'letter', key: 'Bet', name: 'Beth', pointed: 'בֵּית', act: 'God saw the light that it was good' },
  { n: 5, kind: 'letter', key: 'Vav', name: 'Vau', pointed: 'וָו', act: 'God divided between the light and darkness' },
  { n: 6, kind: 'letter', key: 'Zayin', name: 'Zayin', pointed: 'זַיִן', act: 'God called the light day' },
  { n: 7, kind: 'sefirah', key: 'Binah', name: 'Binah', pointed: 'בִּינָה', act: 'God said, let there be a firmament' },
  { n: 8, kind: 'letter', key: 'Alef', name: 'Alef', pointed: 'אָלֶף', act: 'God made the firmament' },
  { n: 9, kind: 'letter', key: 'Chet', name: 'Cheth', pointed: 'חֵית', act: 'God called the firmament heaven' },
  { n: 10, kind: 'sefirah', key: 'Chesed', name: 'Chesed', pointed: 'חֶסֶד', act: 'God said, let the waters be gathered' },
  { n: 11, kind: 'letter', key: 'Tet', name: 'Teth', pointed: 'טֵית', act: 'God called the dry land earth' },
  { n: 12, kind: 'letter', key: 'Gimel', name: 'Gimel', pointed: 'גִּימֶל', act: 'God saw that it was good' },
  { n: 13, kind: 'sefirah', key: 'Gevurah', name: 'Gevurah', pointed: 'גְּבוּרָה', act: 'God said, let the earth be vegetated' },
  { n: 14, kind: 'letter', key: 'Dalet', name: 'Daleth', pointed: 'דָּלֶת', act: 'God saw that it was good' },
  { n: 15, kind: 'sefirah', key: 'Tiferet', name: 'Tiferet', pointed: 'תִּפְאֶרֶת', act: 'God said, let there be luminaries' },
  { n: 16, kind: 'letter', key: 'Mem', name: 'Mem', pointed: 'מֵם', act: 'God made two luminaries' },
  { n: 17, kind: 'letter', key: 'Yud', name: 'Yod', pointed: 'יוּד', act: 'God placed them in the firmament' },
  { n: 18, kind: 'letter', key: 'Kaf', name: 'Kaph', pointed: 'כַּף', act: 'God saw that it was good' },
  { n: 19, kind: 'sefirah', key: 'Netzach', name: 'Netzach', pointed: 'נֶצַח', act: 'God said, let the waters swarm' },
  { n: 20, kind: 'letter', key: 'Lamed', name: 'Lamed', pointed: 'לָמֶד', act: 'God created great whales' },
  { n: 21, kind: 'letter', key: 'Peh', name: 'Pe', pointed: 'פֵּא', act: 'God saw that it was good' },
  { n: 22, kind: 'letter', key: 'Nun', name: 'Nun', pointed: 'נוּן', act: 'God blessed them, be fruitful and multiply' },
  { n: 23, kind: 'sefirah', key: 'Hod', name: 'Hod', pointed: 'הוֹד', act: 'God said, let the earth bring forth animals' },
  { n: 24, kind: 'letter', key: 'Shin', name: 'Shin', pointed: 'שִׁין', act: 'God made the beasts of the field' },
  { n: 25, kind: 'letter', key: 'Resh', name: 'Resh', pointed: 'רֵישׁ', act: 'God saw that it was good' },
  { n: 26, kind: 'sefirah', key: 'Yesod', name: 'Yesod', pointed: 'יְסוֹד', act: 'God said, let us make man' },
  { n: 27, kind: 'letter', key: 'Samekh', name: 'Samekh', pointed: 'סָמֶךְ', act: 'God created man' },
  { n: 28, kind: 'letter', key: 'Ayin', name: 'Ayin', pointed: 'עַיִן', act: 'In the form of God He created him' },
  { n: 29, kind: 'letter', key: 'Tzadi', name: 'Tzaddi', pointed: 'צָדִי', act: 'God blessed them' },
  { n: 30, kind: 'sefirah', key: 'Malkhut', name: 'Malkhut', pointed: 'מַלְכוּת', act: 'God said, be fruitful and multiply' },
  { n: 31, kind: 'letter', key: 'Kuf', name: 'Qoph', pointed: 'קוּף', act: 'God said, behold I have given you' },
  { n: 32, kind: 'letter', key: 'Tav', name: 'Tau', pointed: 'תָּו', act: 'God saw all that He had made' },
];

// Direction number by internal key — letters and sefirot alike.
export const PRAYER_DIRECTION = Object.fromEntries(PRAYER_ORDER.map((s) => [s.key, s.n]));

// British display name by internal key, for any Tree view that
// names a letter or a sefirah in words.
export const BRITISH_NAME = Object.fromEntries(PRAYER_ORDER.map((s) => [s.key, s.name]));
export function britishName(key) {
  return BRITISH_NAME[key] || key;
}
