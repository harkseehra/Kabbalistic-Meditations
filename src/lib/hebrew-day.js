// Hebrew day, sunset to sunset.
//
// The Hebrew day does not turn at civil midnight: it begins at
// sunset. Thursday evening after sunset is already Friday —
// Resh, Mercury, Shaddai — and Friday evening after sunset is
// already Shabbat — Tau, Moon, Adonai. Every surface that shows
// "today" (day letter, holy name, day sign, week strip, transit
// selection) must therefore ask this module which weekday it is,
// not Date.getDay().
//
// Sunset is computed with the NOAA solar algorithm (fractional
// year, equation of time, solar declination, hour angle at the
// standard 90.833° zenith) for Toronto/Mississauga
// (43.59, -79.64) by default, and the civil date and weekday are
// read in America/Toronto. Note: sunset is local Toronto
// approx. — a visitor elsewhere still gets the Toronto reckoning,
// which is the reckoning this site is kept by. The algorithm is
// good to about a minute, plenty for a day boundary.
//
// Client-side only usage is fine; the module is pure arithmetic
// and also runs under Node for the tests.

export const TORONTO = { lat: 43.59, lon: -79.64, timeZone: 'America/Toronto' };

const RAD = Math.PI / 180;

// Civil date parts in the given time zone, whatever zone the
// visitor's device (or the Node test runner) is set to.
function zonedParts(date, timeZone) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric', month: 'numeric', day: 'numeric',
  }).formatToParts(date);
  const p = Object.fromEntries(parts.map((x) => [x.type, Number(x.value)]));
  return { year: p.year, month: p.month, day: p.day };
}

// Sunset instant for a civil date (year/month/day in the zone),
// by the NOAA algorithm. Returns a Date.
export function sunsetTime(year, month, day, { lat = TORONTO.lat, lon = TORONTO.lon } = {}) {
  const start = Date.UTC(year, 0, 0);
  const dayOfYear = Math.round((Date.UTC(year, month - 1, day) - start) / 86400000);
  const leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  // Fractional year at local noon, per NOAA.
  const gamma = (2 * Math.PI / (leap ? 366 : 365)) * (dayOfYear - 1);
  const eqtime = 229.18 * (
    0.000075
    + 0.001868 * Math.cos(gamma)
    - 0.032077 * Math.sin(gamma)
    - 0.014615 * Math.cos(2 * gamma)
    - 0.040849 * Math.sin(2 * gamma)
  ); // minutes
  const decl = 0.006918
    - 0.399912 * Math.cos(gamma)
    + 0.070257 * Math.sin(gamma)
    - 0.006758 * Math.cos(2 * gamma)
    + 0.000907 * Math.sin(2 * gamma)
    - 0.002697 * Math.cos(3 * gamma)
    + 0.00148 * Math.sin(3 * gamma); // radians
  const cosHa = Math.cos(90.833 * RAD) / (Math.cos(lat * RAD) * Math.cos(decl))
    - Math.tan(lat * RAD) * Math.tan(decl);
  const haDeg = Math.acos(Math.min(1, Math.max(-1, cosHa))) / RAD;
  // Sunset in minutes UTC on that civil date; may pass 1440 in
  // summer (Toronto sunset falls after midnight UTC), which the
  // Date arithmetic below absorbs.
  const sunsetUtcMin = 720 - 4 * (lon - haDeg) - eqtime;
  return new Date(Date.UTC(year, month - 1, day) + sunsetUtcMin * 60000);
}

// The Hebrew day containing `date`.
// Returns {
//   date:        effective Date — `date` shifted +1 day when it
//                falls after local sunset, so its civil weekday
//                and calendar date are the Hebrew day's;
//   weekday:     weekday index, 0 = Sunday … 6 = Saturday
//                (Sefer Yetzirah, Sunday first);
//   afterSunset: true when the Hebrew day has already turned;
//   sunset:      the sunset instant that bounds this civil date.
// }
// Before sunset — including the small hours after civil midnight,
// which belong to the day that began at the previous sunset —
// the Hebrew weekday is the civil weekday and nothing shifts.
export function hebrewNow(date = new Date(), options = {}) {
  const { lat = TORONTO.lat, lon = TORONTO.lon, timeZone = TORONTO.timeZone } = options;
  const { year, month, day } = zonedParts(date, timeZone);
  const sunset = sunsetTime(year, month, day, { lat, lon });
  const afterSunset = date.getTime() >= sunset.getTime();
  const civilWeekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  return {
    date: afterSunset ? new Date(date.getTime() + 86400000) : new Date(date.getTime()),
    weekday: (civilWeekday + (afterSunset ? 1 : 0)) % 7,
    afterSunset,
    sunset,
  };
}

// Just the Hebrew weekday index for `date` (default: now).
export function hebrewWeekday(date = new Date(), options = {}) {
  return hebrewNow(date, options).weekday;
}
