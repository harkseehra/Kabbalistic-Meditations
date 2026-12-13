// The continuation chains — the author's own initiation, worked out
// 12 December 2026, not the text of Sefer Yetzirah. A letter becomes
// the entity: its full name is spelled out, and the letter its name
// ends with continues the chain, letter handing over to letter until
// the chain bounces into its final form.
//
// The ending letter is read from the site's own gates table
// (letters.js): the last letter of the full-name spelling. Nothing
// is typed twice — change a spelling there and the chain follows.
//
// Five kinds of chain:
//   loop        Alef and Pe end in each other and keep running —
//               continuous, by exchange. Alef–Pe is supreme, No. 1.
//   door        He, Kaph, Qoph and Samekh walk into the Alef–Pe
//               loop and stay there; the chain keeps running.
//   enhancifier Vav, Mem and Nun end in themselves — their own
//               final forms, final in themselves, resting in
//               themselves rather than exchanging.
//   vav         the chain ends at Vav (through Tav, the mouth:
//               speaking, then Vav, hearing — the Tav–Vav rule).
//   nun         the chain ends at Nun.

import { GATES, canonicalName } from './letters.js';

// The letter a letter's full name ends with.
export function endingOf(name) {
  const gates = GATES[canonicalName(name)];
  return gates[gates.length - 1];
}

export const CHAIN_CATEGORIES = {
  loop: 'Continuous — the loop',
  door: 'A door into the loop',
  enhancifier: 'Enhancifier — final in itself',
  vav: 'Ends at Vav',
  nun: 'Ends at Nun',
};

// One letter's continuation chain: the ordered letters it bounces
// through, its kind, and whether it keeps running. For the loop and
// the doors the sequence is shown running into the exchange —
// Alef → Pe → Alef → Pe … — because it does not stop.
export function chainOf(name) {
  const start = canonicalName(name);
  const seq = [start];
  let cur = start;
  // Walk the endings until the chain settles: a letter that ends in
  // itself (an enhancifier), or the Alef–Pe exchange.
  for (let guard = 0; guard < 30; guard++) {
    const next = endingOf(cur);
    if (next === cur) {
      // Ends in itself. The letter itself is the whole chain if it
      // started here; otherwise it is the final form arrived at.
      return {
        letter: start,
        seq,
        kind: seq.length === 1 ? 'enhancifier' : (cur === 'Vav' ? 'vav' : 'nun'),
        running: false,
        final: cur,
      };
    }
    if (seq.includes(next)) {
      // Back to a letter already visited: the Alef–Pe loop. Show
      // the exchange running twice more so the note can carry the
      // ellipsis honestly.
      const loopAt = seq.indexOf(next);
      const shown = [...seq, next, endingOf(next), next];
      return {
        letter: start,
        seq: shown,
        kind: loopAt === 0 ? 'loop' : 'door',
        running: true,
        final: null,
      };
    }
    seq.push(next);
    cur = next;
  }
  throw new Error('chainOf: no settling for ' + name);
}

// Every letter's chain, canonical names, alphabet order.
export const CHAINS = Object.fromEntries(
  Object.keys(GATES).map((l) => [l, chainOf(l)]),
);

// The five kinds, in hierarchy order, each with its letters in
// alphabet order: 2 loop + 4 doors + 3 enhancifiers + 9 ending at
// Vav + 4 ending at Nun = 22.
export const CHAIN_GROUPS = Object.keys(CHAIN_CATEGORIES).map((kind) => ({
  kind,
  label: CHAIN_CATEGORIES[kind],
  letters: Object.keys(GATES).filter((l) => CHAINS[l].kind === kind),
}));
