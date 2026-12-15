// The gates of the prophets and the divine names — the author's
// own initiation, raised 12 December 2026 and opened as its own
// phase 14 December 2026, not the text of Sefer Yetzirah. Each
// name is spelled out in its Hebrew letters, and those letters
// are its gates on the Tree, in order.
//
// The spellings are the Tanakh's own, with nikkud, taken from
// Sefaria. Yeshua and Yehoshua stand as two entries, as the
// author directed: Yeshua is the later form of Yehoshua. The
// gates use the site's canonical letter names (Bet, Dalet, Chet,
// Yud, Peh, Kuf), as the gates table does; the page displays the
// British spellings (Beth, Daleth, Cheth, Yod, Pe, Qoph).

export const PROPHET_GATES = [
  // Routes are worked one prophet at a time, as the author
  // directed (14 December 2026). Adam: Alef joins Gevurah and
  // Chesed, Daleth rises to Keter, and from Keter two ways reach
  // Mem, shown both at the same time — the Binah route Vav,
  // Gimel, Pe to Hod, and the Chakhmah route He, Beth, Kaph to
  // Netzach, Mem joining Hod and Netzach. Chavah: one road —
  // from Tiferet up Tzadi to Gevurah, up Gimel to Binah, then
  // her gates Vav to Keter and He to Chakhmah; her route
  // segments travel upward, against the paths' drawn direction
  // (reverse). Sarah: a full circuit — from Keter down the
  // middle pillar Daleth to Tiferet, her gate Resh down to
  // Yesod, then the route up the right pillar Nun, Kaph, Beth
  // to Chakhmah, her gate He closing to Keter; Daleth travels
  // as drawn, the right pillar against it (reverseLetters).
  // Noach: two roads from Netzach to Cheth, shown both at the
  // same time — Kaph up to Chesed and Yod diagonally up to
  // Tiferet, Cheth joining Chesed and Tiferet; both travel
  // against the paths' drawn direction (reverse). Yosef: two
  // roads between Tiferet and Binah, shown both at the same
  // time — the long circuit Daleth down the middle from Keter
  // to Tiferet, Tzadi across to Gevurah, Gimel up to Binah,
  // and the direct Ayin from Tiferet up to Binah; Daleth
  // travels as drawn, Tzadi, Gimel and Ayin against it
  // (reverseLetters / reverse). His routes end at Binah, a
  // sefirah, not at his last gate (routesTo).
  // Moshe: three roads from Mem to Shin, shown all at the
  // same time, one up each pillar — the left Pe, Gimel to
  // Binah; the middle Resh, Daleth rising through Da'at to
  // Shin at the centre, with Alef marked across from Gevurah
  // to Chesed; the right Kaph, Beth to Chakhmah. Every
  // upward segment travels against its path's drawn
  // direction (reverse / reverseLetters); Alef travels as
  // drawn. His roads end at Shin, his middle gate, not his
  // last (routesToGate).
  // Yeshua: two roads from Yod up to Shin, shown both at the
  // same time — the right pillar Kaph, Beth to Chakhmah, then
  // He from Chakhmah to Keter; and the middle Daleth straight
  // up from Tiferet through Da'at to Shin at the centre. His
  // gate Ayin already binds Tiferet to Binah. Every segment
  // travels against its path's drawn direction (reverse).
  // His roads end at Shin, his second gate (routesToGate).
  // No other name has routes until the author works on it.
  {
    id: 'adam', name: 'Adam', hebrewName: 'Adam', pointed: 'אָדָם', gates: ['Alef', 'Dalet', 'Mem'],
    routes: [
      { via: 'Binah', letters: ['Vav', 'Gimel', 'Peh'] },
      { via: 'Chakhmah', letters: ['He', 'Bet', 'Kaf'] },
    ],
  },
  {
    id: 'eve', name: 'Eve', hebrewName: 'Chavah', pointed: 'חַוָּה', gates: ['Chet', 'Vav', 'He'],
    routes: [
      { via: 'Binah', letters: ['Tzadi', 'Gimel'], reverse: true },
    ],
  },
  { id: 'abraham', name: 'Abraham', hebrewName: 'Avraham', pointed: 'אַבְרָהָם', gates: ['Alef', 'Bet', 'Resh', 'He', 'Mem'] },
  {
    id: 'sarah', name: 'Sarah', hebrewName: 'Sarah', pointed: 'שָׂרָה', gates: ['Shin', 'Resh', 'He'],
    routes: [
      { via: 'Chakhmah', letters: ['Dalet', 'Nun', 'Kaf', 'Bet'], reverseLetters: ['Nun', 'Kaf', 'Bet'] },
    ],
  },
  {
    id: 'noah', name: 'Noah', hebrewName: 'Noach', pointed: 'נֹחַ', gates: ['Nun', 'Chet'],
    routes: [
      { via: 'Chesed', letters: ['Kaf'], reverse: true },
      { via: 'Tiferet', letters: ['Yud'], reverse: true },
    ],
  },
  { id: 'jacob', name: 'Jacob', hebrewName: 'Yaakov', pointed: 'יַעֲקֹב', gates: ['Yud', 'Ayin', 'Kuf', 'Bet'] },
  { id: 'israel', name: 'Israel', hebrewName: 'Yisrael', pointed: 'יִשְׂרָאֵל', gates: ['Yud', 'Shin', 'Resh', 'Alef', 'Lamed'] },
  {
    id: 'joseph', name: 'Joseph', hebrewName: 'Yosef', pointed: 'יוֹסֵף', gates: ['Yud', 'Vav', 'Samekh', 'Peh'],
    routesTo: 'Binah',
    routes: [
      { via: 'Gevurah', letters: ['Dalet', 'Tzadi', 'Gimel'], reverseLetters: ['Tzadi', 'Gimel'] },
      { via: 'Tiferet', letters: ['Ayin'], reverse: true },
    ],
  },
  {
    id: 'moses', name: 'Moses', hebrewName: 'Moshe', pointed: 'מֹשֶׁה', gates: ['Mem', 'Shin', 'He'],
    routesToGate: 'Shin',
    routes: [
      { via: 'Binah', letters: ['Peh', 'Gimel'], reverse: true },
      { via: 'Tiferet', letters: ['Resh', 'Dalet', 'Alef'], reverseLetters: ['Resh', 'Dalet'] },
      { via: 'Chakhmah', letters: ['Kaf', 'Bet'], reverse: true },
    ],
  },
  {
    id: 'yeshua', name: 'Jesus', hebrewName: 'Yeshua', pointed: 'יֵשׁוּעַ', gates: ['Yud', 'Shin', 'Vav', 'Ayin'],
    routesToGate: 'Shin',
    routes: [
      { via: 'Chakhmah', letters: ['Kaf', 'Bet', 'He'], reverse: true },
      { via: 'Tiferet', letters: ['Dalet'], reverse: true },
    ],
  },
  { id: 'yehoshua', name: 'Yehoshua', hebrewName: 'Yehoshua', pointed: 'יְהוֹשֻׁעַ', gates: ['Yud', 'He', 'Vav', 'Shin', 'Ayin'] },
  { id: 'mary', name: 'Mary', hebrewName: 'Miryam', pointed: 'מִרְיָם', gates: ['Mem', 'Resh', 'Yud', 'Mem'] },
  { id: 'john', name: 'John', hebrewName: 'Yochanan', pointed: 'יוֹחָנָן', gates: ['Yud', 'Vav', 'Chet', 'Nun', 'Nun'] },
];

export const DIVINE_NAME_GATES = [
  { id: 'el', name: 'El', hebrewName: 'El', pointed: 'אֵל', gates: ['Alef', 'Lamed'] },
  { id: 'elohim', name: 'Elohim', hebrewName: 'Elohim', pointed: 'אֱלֹהִים', gates: ['Alef', 'Lamed', 'He', 'Yud', 'Mem'] },
  { id: 'elohei', name: 'Elohei', hebrewName: 'Elohei', pointed: 'אֱלֹהֵי', gates: ['Alef', 'Lamed', 'He', 'Yud'] },
  { id: 'elah', name: 'Elah', hebrewName: 'Elah', pointed: 'אֱלָהּ', gates: ['Alef', 'Lamed', 'He'] },
  { id: 'shaddai', name: 'Shaddai', hebrewName: 'Shaddai', pointed: 'שַׁדַּי', gates: ['Shin', 'Dalet', 'Yud'] },
];
