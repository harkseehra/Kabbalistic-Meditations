// Proto-Sinaitic pictograms (15 December 2026): the original
// signs, cleaned only enough to read, drawn in the site's own
// hand — hand-cut stroke, slight asymmetry kept, chalkboard
// character. Each letter's ancestor picture and the noun it
// was named for. Signs scholars argue over are marked
// reconstructed. Nothing here is a font; every sign is drawn.
export const PICTOGRAMS = {
  Alef: { noun: 'ox', svg: '<path d="M13 10 Q4 38 26 52 Q30 54 34 52" stroke-width="6"/><path d="M84 16 Q95 42 72 55" stroke-width="5"/><path d="M33 36 Q47 27 68 39 L60 78 Q52 88 44 80 L31 48 Q30 40 33 36 Z" stroke-width="5.5"/><circle cx="42" cy="53" r="3" fill="currentColor" stroke="none"/><circle cx="59" cy="51" r="2.4" fill="currentColor" stroke="none"/><path d="M32 45 L17 53" stroke-width="4.5"/><path d="M69 46 L83 51" stroke-width="4"/>' },
  Bet: { noun: 'house', svg: '<path d="M23 25 Q48 20 77 24 L75 79 Q68 81 58 79" stroke-width="6"/><path d="M42 80 Q32 82 25 78 L23 25" stroke-width="5"/>' },
  Gimel: { noun: 'camel', svg: '<path d="M78 14 Q52 34 34 52 Q46 66 66 88" stroke-width="6"/><path d="M78 14 Q70 26 58 36" stroke-width="4.5"/>' },
  Dalet: { noun: 'door', svg: '<path d="M26 82 L50 18 Q54 14 58 19 L78 80 Q52 86 26 82 Z" stroke-width="5.5"/><path d="M50 34 L52 80" stroke-width="4"/>' },
  He: { noun: 'behold', reconstructed: true, svg: '<circle cx="52" cy="20" r="8" stroke-width="5"/><path d="M50 30 Q48 52 46 68" stroke-width="5.5"/><path d="M49 40 L26 24 M49 40 L76 20" stroke-width="5"/><path d="M46 68 L34 90 M46 68 L62 88" stroke-width="5"/>' },
  Vav: { noun: 'hook', svg: '<circle cx="50" cy="24" r="13" stroke-width="5.5"/><path d="M52 36 Q50 62 48 90" stroke-width="6"/>' },
  Zayin: { noun: 'weapon', svg: '<path d="M28 20 Q50 15 74 21" stroke-width="6"/><path d="M51 19 Q49 50 52 82" stroke-width="5.5"/><path d="M30 84 Q52 79 72 83" stroke-width="6"/>' },
  Chet: { noun: 'fence', svg: '<path d="M24 16 L26 86 M50 14 L49 88 M76 17 L74 85" stroke-width="5.5"/><path d="M22 38 Q50 34 78 39 M23 64 Q50 60 76 63" stroke-width="5"/>' },
  Tet: { noun: 'wheel', reconstructed: true, svg: '<circle cx="50" cy="51" r="34" stroke-width="5.5"/><path d="M50 18 L49 84 M17 50 Q50 54 83 49" stroke-width="4.5"/>' },
  Yud: { noun: 'hand', svg: '<path d="M38 90 Q36 58 40 40" stroke-width="6"/><path d="M40 42 Q34 24 44 16 Q50 12 54 20 L56 34 Q64 22 72 28 Q78 34 70 48 Q60 62 46 58" stroke-width="5"/>' },
  Kaf: { noun: 'palm', svg: '<path d="M30 18 Q24 52 40 72 Q56 90 78 82 Q62 74 52 56 Q42 38 44 20" stroke-width="5.5"/><path d="M44 20 Q38 12 31 15" stroke-width="4.5"/>' },
  Lamed: { noun: 'goad', svg: '<path d="M64 90 Q60 54 62 30 Q63 14 50 12 Q36 11 34 24 Q33 36 46 38" stroke-width="6"/>' },
  Mem: { noun: 'water', svg: '<polyline points="6,40 21,23 37,39 52,26 68,41 84,24 94,36" stroke="#2e9be6" stroke-width="5.5"/><polyline points="8,70 24,55 39,68 55,53 70,69 87,56" stroke="#2e9be6" stroke-width="5"/>' },
  Nun: { noun: 'fish', svg: '<path d="M62 12 Q40 26 58 42 Q76 58 54 72 Q42 80 44 92" stroke-width="6"/><circle cx="60" cy="20" r="2.8" fill="currentColor" stroke="none"/>' },
  Samekh: { noun: 'support', reconstructed: true, svg: '<path d="M50 12 Q48 50 51 90" stroke-width="6"/><path d="M26 30 Q50 26 75 31 M27 56 Q50 52 74 57" stroke-width="5"/><path d="M34 84 Q50 80 68 84" stroke-width="5"/>' },
  Ayin: { noun: 'eye', svg: '<path d="M7 53 Q34 16 63 22 Q84 27 93 47 Q70 82 40 80 Q18 77 7 53 Z" stroke-width="5.5"/><circle cx="52" cy="49" r="14" stroke-width="5"/><circle cx="54" cy="47" r="5.2" fill="#a855f7" stroke="none"/>' },
  Peh: { noun: 'mouth', svg: '<path d="M18 34 Q50 20 82 36 Q86 58 62 72 Q36 84 20 62 Q14 46 18 34 Z" fill="#c45a6a" stroke="#8e3a47" stroke-width="4.5"/><path d="M24 50 Q50 42 78 50" stroke="#8e3a47" stroke-width="4"/>' },
  Tzadi: { noun: 'fishhook', reconstructed: true, svg: '<path d="M58 10 Q56 40 54 62 Q53 82 38 84 Q24 85 24 70 Q24 58 36 58" stroke-width="5.5"/><path d="M58 12 L76 26 M57 26 L74 38" stroke-width="4.5"/>' },
  Kuf: { noun: 'back of the head', svg: '<circle cx="50" cy="36" r="24" stroke-width="5.5"/><path d="M51 58 Q49 76 50 92" stroke-width="6"/>' },
  Resh: { noun: 'head', svg: '<path d="M34 84 Q30 56 34 38 Q40 16 60 15 Q82 16 84 38 Q85 54 72 62 L70 84 Z" fill="#ecc9a3" stroke="#2a2118" stroke-width="4.5"/><circle cx="62" cy="38" r="2.8" fill="#3a2a1c" stroke="none"/>' },
  Shin: { noun: 'tooth', svg: '<path d="M12 24 Q16 66 34 72 Q48 76 50 44 Q52 76 67 71 Q85 65 88 22 Q64 32 50 30 Q34 32 12 24 Z" fill="#ffffff" stroke="#2a2118" stroke-width="4.5"/>' },
  Tav: { noun: 'mark', svg: '<path d="M24 22 Q50 50 78 82" stroke-width="6"/><path d="M78 20 Q52 52 25 84" stroke-width="5.5"/>' },
};
