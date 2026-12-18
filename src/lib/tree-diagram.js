// The original Tree of Life mobile diagram, shared.
// Extracted verbatim from tree-of-life.astro (General, Dec 18:
// in the 231 Gates use the same Tree we already built on the
// Tree of Life page, especially its mobile view — not a new
// diagram). The Tree page and the 231 Gates both render this.
export const TREE_PATHS = [
  { letter: 'He', from: 'Keter', to: 'Chakhmah', t: 0.5 },
  { letter: 'Vav', from: 'Keter', to: 'Binah', t: 0.5 },
  { letter: 'Dalet', from: 'Keter', to: 'Tiferet', t: 0.678 },
  { letter: 'Shin', from: 'Binah', to: 'Chakhmah', t: 0.5 },
  { letter: 'Gimel', from: 'Binah', to: 'Gevurah', t: 0.75 },
  { letter: 'Kuf', from: 'Binah', to: 'Chesed', t: 0.28 },
  { letter: 'Ayin', from: 'Binah', to: 'Tiferet', t: 0.4 },
  { letter: 'Bet', from: 'Chakhmah', to: 'Chesed', t: 0.75 },
  { letter: 'Zayin', from: 'Chakhmah', to: 'Gevurah', t: 0.28 },
  { letter: 'Tet', from: 'Chakhmah', to: 'Tiferet', t: 0.4 },
  { letter: 'Alef', from: 'Gevurah', to: 'Chesed', t: 0.5 },
  { letter: 'Tzadi', from: 'Gevurah', to: 'Tiferet', t: 0.5 },
  { letter: 'Peh', from: 'Gevurah', to: 'Hod', t: 0.5 },
  { letter: 'Chet', from: 'Chesed', to: 'Tiferet', t: 0.5 },
  { letter: 'Kaf', from: 'Chesed', to: 'Netzach', t: 0.5 },
  { letter: 'Yud', from: 'Tiferet', to: 'Netzach', t: 0.5 },
  { letter: 'Samekh', from: 'Tiferet', to: 'Hod', t: 0.5 },
  { letter: 'Resh', from: 'Tiferet', to: 'Yesod', t: 0.29 },
  { letter: 'Mem', from: 'Netzach', to: 'Hod', t: 0.5 },
  { letter: 'Nun', from: 'Netzach', to: 'Yesod', t: 0.5 },
  { letter: 'Lamed', from: 'Hod', to: 'Yesod', t: 0.5 },
  { letter: 'Tav', from: 'Yesod', to: 'Malkhut', t: 0.5 },
];
export const MOBILE_NODES = {
  Keter: { x: 820, y: 375 }, Binah: { x: 240, y: 975 },
  Chakhmah: { x: 1400, y: 975 }, Daat: { x: 820, y: 1762.5 },
  Gevurah: { x: 240, y: 2550 }, Chesed: { x: 1400, y: 2550 },
  Tiferet: { x: 820, y: 3000 }, Hod: { x: 240, y: 3900 },
  Netzach: { x: 1400, y: 3900 }, Yesod: { x: 820, y: 4575 },
  Malkhut: { x: 820, y: 5550 },
};
export const TREE_DIVINE = {
  Chesed: { name: 'El', pointed: 'אֵל' },
  Gevurah: { name: 'Elohim', pointed: 'אֱלֹהִים' },
  Tiferet: { name: 'YHWH', pointed: 'יְהוָה' },
  Netzach: { name: 'YHWH Tzvaot', pointed: 'יְהוָה צְבָאוֹת' },
  Hod: { name: 'Elohim Tzvaot', pointed: 'אֱלֹהִים צְבָאוֹת' },
  Yesod: { name: 'Shaddai', pointed: 'שַׁדַּי' },
  Malkhut: { name: 'Adonai', pointed: 'אֲדֹנָי' },
};
export const TREE_COLOURS = { Chesed: 'chesed', Gevurah: 'gevurah', Tiferet: 'tiferet', Malkhut: 'malkhut' };
export const TREE_BODY_PART = {
  Chesed: 'right arm', Gevurah: 'left arm', Tiferet: 'torso',
  Netzach: 'right thigh', Hod: 'left thigh', Yesod: 'culmination',
  Malkhut: 'mouth', Chakhmah: 'brain', Binah: 'heart',
  Keter: 'Crown of Kingship',
};
const RADIUS = 180, DAAT_RADIUS = 150;
function pathDir(p) {
  const a = MOBILE_NODES[p.from], b = MOBILE_NODES[p.to];
  return b.y - a.y === 0 ? 'horiz' : b.x - a.x === 0 ? 'vert' : 'diag';
}
for (const p of TREE_PATHS) p.dir = pathDir(p);
const DIR_SEFIROT = { horiz: new Set(), vert: new Set(), diag: new Set() };
for (const p of TREE_PATHS) { DIR_SEFIROT[p.dir].add(p.from); DIR_SEFIROT[p.dir].add(p.to); }
function sefirahDirs(name) { return ['horiz', 'vert', 'diag'].filter((d) => DIR_SEFIROT[d].has(name)); }

// The plain Tree laid out for a phone — the original mobile
// diagram exactly: same topology, circles, text, glyphs at the
// same t along their paths. opts: glyphs {letter:glyph},
// sefirot [{name,pointed,divine,colour}], routes (prophet
// segments, Tree page only), highlight [letter,letter] — a
// gate's two paths stand strong (tree-allgates-line, the
// original All Gates highlight), the rest dim; uid keeps
// gradient/marker ids unique when many stand on one page.
export function mobileTreeSvg(opts = {}) {
  const glyphs = opts.glyphs || {};
  const sefirot = opts.sefirot || [];
  const routes = opts.routes || [];
  const highlight = opts.highlight || [];
  const uid = opts.uid || 'M';
  const gradId = 'sefirahGrad' + uid, arrowId = 'routeArrow' + uid;
  let s = '<svg class="tree-svg tree-svg-mobile" viewBox="0 0 1640 5790" role="img" aria-label="The Tree of Life: ten sefirot joined by twenty-two paths, one for each Hebrew letter">';
  s += '<defs><radialGradient id="' + gradId + '" cx="38%" cy="30%" r="80%">'
    + '<stop offset="0%" class="grad-stop-hi" />'
    + '<stop offset="55%" class="grad-stop-mid" />'
    + '<stop offset="100%" class="grad-stop-edge" />'
    + '</radialGradient>'
    + '<marker id="' + arrowId + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" class="tree-route-arrowhead" /></marker></defs>';
  s += '<rect x="0" y="0" width="1640" height="5790" class="tree-ground" />';
  for (const p of TREE_PATHS) {
    const a = MOBILE_NODES[p.from], b = MOBILE_NODES[p.to];
    const t = p.t ?? 0.5;
    const gx = a.x + (b.x - a.x) * t, gy = a.y + (b.y - a.y) * t;
    const lit = highlight.includes(p.letter);
    const dim = highlight.length && !lit ? ' tree-allgates-dim' : '';
    s += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" class="tree-line tree-line-${p.dir}${lit ? ' tree-allgates-line' : dim}" data-dir="${p.dir}" data-letter="${p.letter}" />`;
    s += `<text x="${gx}" y="${gy}" class="tree-letter${dim}" data-dir="${p.dir}" data-letter="${p.letter}" text-anchor="middle" dominant-baseline="central">${glyphs[p.letter] || ''}</text>`;
    s += `<g class="tree-order-badge" data-letter="${p.letter}"><rect x="${gx - 52}" y="${gy - 233}" width="104" height="96" rx="48" data-cx="${gx}" class="tree-order-badge-box" /><text x="${gx}" y="${gy - 185}" class="tree-order-badge-num" text-anchor="middle" dominant-baseline="central"></text></g>`;
  }
  for (const seg of routes) {
    s += `<line x1="${seg.x1}" y1="${seg.y1}" x2="${seg.x2}" y2="${seg.y2}" class="tree-route-overlay" data-route-entry="${seg.entry}" data-route-letter="${seg.letter}" marker-end="url(#${arrowId})" />`;
  }
  const d = MOBILE_NODES.Daat;
  s += `<g class="tree-sefirah" data-dirs="" data-name="Daat">`
    + `<circle cx="${d.x}" cy="${d.y}" r="${DAAT_RADIUS}" class="tree-circle tree-circle-m tree-circle-daat" style="fill:url(#${gradId})" />`
    + `<circle cx="${d.x}" cy="${d.y}" r="${DAAT_RADIUS - 15}" class="tree-circle-ring" />`
    + `<text x="${d.x}" y="${d.y - 27}" class="tree-sefirah-name" text-anchor="middle">Da’at</text>`
    + `<text x="${d.x}" y="${d.y + 48}" class="tree-sefirah-heb" text-anchor="middle">דַּעַת</text></g>`;
  for (const sf of sefirot) {
    const n = MOBILE_NODES[sf.name];
    if (!n) continue;
    s += `<g class="tree-sefirah" data-dirs="${sefirahDirs(sf.name).join(' ')}" data-name="${sf.name}">`
      + `<circle cx="${n.x}" cy="${n.y}" r="${RADIUS}" class="tree-circle tree-circle-m" style="fill:url(#${gradId})" />`
      + (sf.colour ? `<circle cx="${n.x}" cy="${n.y}" r="${RADIUS - 2.625}" class="tree-tint tree-tint-${sf.colour}" />` : '')
      + `<circle cx="${n.x}" cy="${n.y}" r="${RADIUS - 18}" class="tree-circle-ring" />`
      + `<text x="${n.x}" y="${n.y - 57}" class="tree-sefirah-name" text-anchor="middle">${sf.name}</text>`
      + `<text x="${n.x}" y="${n.y + 15}" class="tree-sefirah-heb" text-anchor="middle">${sf.pointed}</text>`
      + `<text x="${n.x}" y="${n.y + 57}" class="tree-sefirah-body" text-anchor="middle">${TREE_BODY_PART[sf.name]}</text>`
      + (sf.divine ? `<text x="${n.x}" y="${n.y + 102}" class="tree-sefirah-divine" text-anchor="middle">${sf.divine.name}</text>` : '')
      + (sf.divine ? `<text x="${n.x}" y="${n.y + 130}" class="tree-sefirah-divine-heb" text-anchor="middle">${sf.divine.pointed}</text>` : '')
      + `</g>`;
  }
  s += '</svg>';
  return s;
}
