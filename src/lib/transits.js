import { hebrewWeekday } from './hebrew-day.js';

// Correspondences follow Sefer Yetzirah on Sefaria. The seven doubles
// (chapter 4) follow the standard text, Warsaw 1884. The twelve simples
// (chapter 5, 5:7-10) follow the Gra version: sign and month unchanged,
// faculty and organ as the Gra gives them. The one-line notes are
// plain-language descriptions, not quoted teaching.

// The twelve elemental letters, in zodiac order — Gra faculty and organ (5:7-10).
export const LETTERS = [
  { glyph: 'ה', name: 'He', pointed: 'הֵא', translit: 'HEH', sign: 'Aries', start: [3, 21], end: [4, 19], organ: 'right foot', faculty: 'speech שִׂיחָה', note: 'What you say, and what it makes real.', element: 'fire', planet: 'Mars' },
  { glyph: 'ו', name: 'Vav', pointed: 'וָו', translit: 'VAHV', sign: 'Taurus', start: [4, 20], end: [5, 20], organ: 'right kidney', faculty: 'thought הִרְהוּר', note: 'The quiet thinking underneath everything else.', element: 'earth', planet: 'Venus' },
  { glyph: 'ז', name: 'Zayin', pointed: 'זַיִן', translit: 'ZAH-yin', sign: 'Gemini', start: [5, 21], end: [6, 20], organ: 'left foot', faculty: 'walking הִלּוּךְ', note: 'Where you actually go, not where you plan to go.', element: 'air', planet: 'Mercury' },
  { glyph: 'ח', name: 'Chet', pointed: 'חֵית', translit: 'KHET', sign: 'Cancer', start: [6, 21], end: [7, 22], organ: 'right hand', faculty: 'sight רְאִיָּה', note: 'What you see, and what it shows you.', element: 'water', planet: 'Moon' },
  { glyph: 'ט', name: 'Tet', pointed: 'טֵית', translit: 'TET', sign: 'Leo', start: [7, 23], end: [8, 22], organ: 'left kidney', faculty: 'hearing שְׁמִיעָה', note: 'What you hear underneath the noise.', element: 'fire', planet: 'Sun' },
  { glyph: 'י', name: 'Yud', pointed: 'יוּד', translit: 'YOD', sign: 'Virgo', start: [8, 23], end: [9, 22], organ: 'left hand', faculty: 'action מַעֲשֶׂה', note: 'What you do with your hands, and what it builds.', element: 'earth', planet: 'Mercury' },
  { glyph: 'ל', name: 'Lamed', pointed: 'לָמֶד', translit: 'LAH-med', sign: 'Libra', start: [9, 23], end: [10, 22], organ: 'gall bladder', faculty: 'union תַּשְׁמִישׁ', note: 'What joins two, and what it makes.', element: 'air', planet: 'Venus' },
  { glyph: 'נ', name: 'Nun', pointed: 'נוּן', translit: 'NOON', sign: 'Scorpio', start: [10, 23], end: [11, 21], organ: 'intestines', faculty: 'smell רֵיחַ', note: 'What you catch on the air before you see it.', element: 'water', planet: 'Mars' },
  { glyph: 'ס', name: 'Samekh', pointed: 'סָמֶךְ', translit: 'SAH-mekh', sign: 'Sagittarius', start: [11, 22], end: [12, 21], organ: 'stomach (kivah קֵבָה)', faculty: 'sleep שֵׁנָה', note: 'Rest, and what restores you.', element: 'fire', planet: 'Jupiter' },
  { glyph: 'ע', name: 'Ayin', pointed: 'עַיִן', translit: 'AH-yin', sign: 'Capricorn', start: [12, 22], end: [1, 19], organ: 'liver', faculty: 'anger רֹגֶז', note: 'The heat that rises, and what it moves in you.', element: 'earth', planet: 'Saturn' },
  { glyph: 'צ', name: 'Tzadi', pointed: 'צָדִי', translit: 'TSAH-dee', sign: 'Aquarius', start: [1, 20], end: [2, 18], organ: 'gizzard (korkeban קָרְקְבָן)', faculty: 'swallowing לְעִיטָה', note: 'What you take in, and what it becomes in you.', element: 'air', planet: 'Saturn' },
  { glyph: 'ק', name: 'Kuf', pointed: 'קוּף', translit: 'KOF', sign: 'Pisces', start: [2, 19], end: [3, 20], organ: 'spleen', faculty: 'laughter שְׂחוֹק', note: 'The lightness that comes when the weight lifts.', element: 'water', planet: 'Jupiter' },
];

// The three mother letters, in order, per Sefer Yetzirah chapter 3
// and the author's own teaching: each carries an element and a place.
export const MOTHERS = [
  { glyph: 'א', name: 'Alef', pointed: 'אָלֶף', element: 'breath', place: 'chest' },
  { glyph: 'מ', name: 'Mem', pointed: 'מֵם', element: 'water', place: 'gut' },
  { glyph: 'ש', name: 'Shin', pointed: 'שִׁין', element: 'fire', place: 'head' },
];

// The seven double letters, in weekday order Sunday to Saturday,
// per Sefer Yetzirah chapter 4 (Warsaw 1884 on Sefaria): each carries a planet, a day, and a gate.
export const DOUBLES = [
  { glyph: 'ב', name: 'Bet', pointed: 'בֵּית', day: 'Sunday', planet: 'Saturn', gate: 'right eye' },
  { glyph: 'ג', name: 'Gimel', pointed: 'גִּימֶל', day: 'Monday', planet: 'Jupiter', gate: 'left eye' },
  { glyph: 'ד', name: 'Dalet', pointed: 'דָּלֶת', day: 'Tuesday', planet: 'Mars', gate: 'right ear' },
  { glyph: 'כ', name: 'Kaf', pointed: 'כַּף', day: 'Wednesday', planet: 'Sun', gate: 'left ear' },
  { glyph: 'פ', name: 'Peh', pointed: 'פֵּא', day: 'Thursday', planet: 'Venus', gate: 'right nostril' },
  { glyph: 'ר', name: 'Resh', pointed: 'רֵישׁ', day: 'Friday', planet: 'Mercury', gate: 'left nostril' },
  { glyph: 'ת', name: 'Tav', pointed: 'תָּו', day: 'Saturday', planet: 'Moon', gate: 'mouth' },
];

// Day names, in order, with the holy name of the day and its sefirah.
// Source: the daily mapping used in the morning briefing (Zohar / Sha'arei Orah).
export const HOLY_NAMES = [
  { day: 'Sunday',   name: 'El',           pointed: 'אֵל',             sefirah: 'Chesed' },
  { day: 'Monday',   name: 'Elohim',       pointed: 'אֱלֹהִים',         sefirah: 'Gevurah' },
  { day: 'Tuesday',  name: 'YHWH',         pointed: 'יְהוָה',           sefirah: 'Tiferet' },
  { day: 'Wednesday', name: 'YHWH Tzevaot', pointed: 'יְהוָה צְבָאוֹת', sefirah: 'Netzach' },
  { day: 'Thursday', name: 'Elohim Tzevaot', pointed: 'אֱלֹהִים צְבָאוֹת', sefirah: 'Hod' },
  { day: 'Friday',   name: 'Shaddai',      pointed: 'שַׁדַּי',           sefirah: 'Yesod' },
  { day: 'Saturday', name: 'Adonai',       pointed: 'אֲדֹנָי',           sefirah: 'Malkhut' },
];

const SIGNS = [
  'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
  'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces',
];

function norm360(x) {
  x = x % 360;
  return x < 0 ? x + 360 : x;
}

// Sun sign from the calendar date, using the standard tropical boundaries.
// Boundary days are approximate by a day; the page says so.
export function sunLetter(date) {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const idx = LETTERS.findIndex((l) => {
    const [sm, sd] = l.start;
    const [em, ed] = l.end;
    if (sm <= em) return (m === sm && d >= sd) || (m === em && d <= ed) || (m > sm && m < em);
    return (m === sm && d >= sd) || (m === em && d <= ed) || m > sm || m < em;
  });
  return LETTERS[idx === -1 ? 0 : idx];
}

// Moon longitude, low-precision series (Meeus, largest terms only).
// Good to roughly a third of a degree — plenty for a sign, except within
// about a degree of a cusp, which the page flags.
export function moonLongitude(date) {
  const jd = date.getTime() / 86400000 + 2440587.5;
  const t = (jd - 2451545.0) / 36525;
  const lp = norm360(218.316 + 481267.8813 * t);
  const D = norm360(297.850 + 445267.1115 * t);
  const M = norm360(357.529 + 35999.0503 * t);
  const Mp = norm360(134.963 + 477198.8676 * t);
  const F = norm360(93.272 + 483202.0175 * t);
  const r = Math.PI / 180;
  const lon = lp
    + 6.289 * Math.sin(Mp * r)
    - 1.274 * Math.sin((Mp - 2 * D) * r)
    + 0.658 * Math.sin(2 * D * r)
    - 0.214 * Math.sin(2 * Mp * r)
    - 0.110 * Math.sin(D * r)
    - 0.114 * Math.sin(2 * F * r);
  return { longitude: norm360(lon), signIndex: Math.floor(norm360(lon) / 30) };
}

export function moonLetter(date) {
  const { longitude, signIndex } = moonLongitude(date);
  const sign = SIGNS[signIndex];
  const letter = LETTERS.find((l) => l.sign === sign);
  const intoSign = longitude - signIndex * 30;
  const nearCusp = intoSign < 1 || intoSign > 29;
  return { letter, longitude, nearCusp };
}

// Holy name of the Hebrew day containing `date` (default: now).
// Sunset to sunset, Toronto reckoning — Thursday evening after
// sunset already carries Friday's name. See hebrew-day.js.
export function holyNameOfDay(date = new Date()) {
  return HOLY_NAMES[hebrewWeekday(date)];
}

// Full English month names, same list the Practice page uses for its ranges.
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

// The current sun sign's date range, e.g. "October 23 – November 21".
// Same dates and format as the Practice page's twelve table.
export function sunRange(letter) {
  return `${MONTHS[letter.start[0] - 1]} ${letter.start[1]} – ${MONTHS[letter.end[0] - 1]} ${letter.end[1]}`;
}

// When the moon next changes signs, stepping forward from `date` in
// one-hour steps (up to four days out), then refined to about five
// minutes by bisection. The series is good to about a third of a
// degree, so the DATE is the reliable part — the clock time is not shown.
export function nextMoonIngress(date) {
  const start = moonLongitude(date).signIndex;
  const step = 3600000; // one hour
  let prev = date.getTime();
  for (let i = 1; i <= 96; i++) {
    const t = date.getTime() + i * step;
    if (moonLongitude(new Date(t)).signIndex !== start) {
      let lo = prev, hi = t;
      while (hi - lo > 300000) {
        const mid = Math.floor((lo + hi) / 2);
        if (moonLongitude(new Date(mid)).signIndex === start) lo = mid; else hi = mid;
      }
      const at = new Date(hi);
      const sign = SIGNS[moonLongitude(at).signIndex];
      return { date: at, sign, letter: LETTERS.find((l) => l.sign === sign) };
    }
    prev = t;
  }
  return null;
}

// Day sign: sign the day's planet stands in (same low-precision
// ephemeris as current-horoscope and Kabbalistic Time). Orbital
// elements are J2000-frame; Sun/planet longitudes are carried to
// the tropical equinox of date with general precession in longitude,
// psi = (5038.47875T - 1.07259T^2 - 0.001147T^3) arcsec. The Moon
// series is already equinox-of-date, so no precession is added there.
const ORBIT={Mercury:{a:[0.38709927,0.00000037],e:[0.20563593,0.00001906],i:[-7.00497902,-0.00594749],L:[252.25032350,149472.67411175],lp:[77.45779628,0.16047689],om:[48.33076593,-0.12534081]},Venus:{a:[0.72333566,0.00000390],e:[0.00677672,-0.00004107],i:[3.39467605,-0.00078890],L:[181.97909950,58517.81538729],lp:[131.60246718,0.00268329],om:[76.67984255,-0.27769418]},Earth:{a:[1.00000261,0.00000562],e:[0.01671123,-0.00004392],i:[-0.00001531,-0.01294668],L:[100.46457166,35999.37244981],lp:[102.93768193,0.32327364],om:[0,0]},Mars:{a:[1.52371034,0.00001847],e:[0.09339410,0.00007882],i:[1.84969142,-0.00813131],L:[-4.55343205,19140.30268499],lp:[-23.94362959,0.44441088],om:[49.55953891,-0.29257343]},Jupiter:{a:[5.20288700,-0.00011607],e:[0.04838624,-0.00013253],i:[1.30439695,-0.00183714],L:[34.39644051,3034.74612775],lp:[14.72847983,0.21252668],om:[100.47390909,0.20469106]},Saturn:{a:[9.53667594,-0.00125060],e:[0.05386179,-0.00050991],i:[2.48599187,0.00193609],L:[49.95424423,1222.49362201],lp:[92.59887831,-0.41897216],om:[113.66242448,-0.28867794]}};
function helio(el,T){const RAD=Math.PI/180,DEG=180/Math.PI;const a=el.a[0]+el.a[1]*T,e=el.e[0]+el.e[1]*T,i=(el.i[0]+el.i[1]*T)*RAD,L=norm360(el.L[0]+el.L[1]*T),lp=norm360(el.lp[0]+el.lp[1]*T),om=norm360(el.om[0]+el.om[1]*T),w=(lp-om)*RAD,M=norm360(L-lp),Mr=M*RAD;let E=M+DEG*e*Math.sin(Mr)*(1+e*Math.cos(Mr));for(let k=0;k<10;k++){const Er=E*RAD;E=E-(E-DEG*e*Math.sin(Er)-M)/(1-e*Math.cos(Er));}const Er=E*RAD,xv=a*(Math.cos(Er)-e),yv=a*Math.sqrt(1-e*e)*Math.sin(Er),cw=Math.cos(w),sw=Math.sin(w),co=Math.cos(om*RAD),so=Math.sin(om*RAD),ci=Math.cos(i),si=Math.sin(i);return{x:(cw*co-sw*so*ci)*xv+(-sw*co-cw*so*ci)*yv,y:(cw*so+sw*co*ci)*xv+(-sw*so+cw*co*ci)*yv,lon:norm360(Math.atan2((cw*so+sw*co*ci)*xv+(-sw*so+cw*co*ci)*yv,(cw*co-sw*so*ci)*xv+(-sw*co-cw*so*ci)*yv)*DEG)};}
// The day's planet is chosen by the Hebrew weekday of `date`
// (default: now, sunset to sunset); the planet's position is
// worked out at `date` itself, so an evening call reads tonight's
// sky under tomorrow's letter. Week dates passed at noon are
// before sunset and stand as their civil weekday.
export function planetLongitude(planet, date = new Date()){
  if(planet==='Moon') return moonLongitude(date).longitude;
  const d=367*date.getUTCFullYear()-Math.floor(7*(date.getUTCFullYear()+Math.floor((date.getUTCMonth()+9)/12))/4)+Math.floor(275*(date.getUTCMonth()+1)/9)+date.getUTCDate()-730531.5+(date.getUTCHours()+date.getUTCMinutes()/60+date.getUTCSeconds()/3600)/24;
  const T=d/36525,earth=helio(ORBIT.Earth,T);
  const lonJ2000=planet==='Sun'
    ? norm360(earth.lon+180)
    : (()=>{const h=helio(ORBIT[planet],T);return norm360(Math.atan2(h.y-earth.y,h.x-earth.x)*180/Math.PI);})();
  const precession=(5038.47875*T-1.07259*T*T-0.001147*T*T*T)/3600;
  return norm360(lonJ2000+precession);
}
export function daySignLetter(date = new Date()){
  const planet=DOUBLES[hebrewWeekday(date)].planet;
  const lon=planetLongitude(planet,date);
  return {letter:LETTERS[Math.floor(lon/30)%12],planet,longitude:lon};
}
