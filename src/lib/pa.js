// The Punjabi (Shahmukhi) strings for the /pa/ Prayer page — DRAFTS for
// the author's correction. He reads Perso-Arabic script and speaks
// Punjabi, and these are his to correct line by line. Nothing here is
// final, and nothing here is his words.
//
// Only two things on the fork are Punjabi: the page heading and the
// 32 prayer verses. Everything else on the page is English, exactly
// as on the original Prayer page — the labels, names, facts and
// captions were reverted on his word ("not every damn thing, just
// the prayer").
//
// The verses are drafted from the English on the page (Sefaria
// Community Translation, Genesis 1) — no published Punjabi Bible
// translation was reproduced. The English of each verse sits beside
// its Punjabi, so the author can check the translation line by line.
// "God" is rendered خدا (Khuda); "firmament" is rendered فلک
// (falak, sky); "luminaries" is rendered چانن والے (light-bearers);
// "swarm" is rendered جاندار بھر جان (living things fill). Those
// four are the hard calls — he will say if they are right.

// The page heading: "Below is prayer."
export const PA_TITLE = 'دعا';
export const PA_HEADING = 'ہیٹھاں دعا اے';

// The 32 prayer verses, in Genesis order: [english, punjabi].
export const PA_VERSES = [
  ['In the beginning God created', 'شروع وچ خدا نے پیدا کیتا'],
  ['The spirit of God hovered', 'خدا دی روح منڈلا رہی سی'],
  ['God said, let there be light', 'خدا نے آکھیا، چانن ہووے'],
  ['God saw the light that it was good', 'خدا نے چانن ویکھیا کہ اوہ چنگا سی'],
  ['God divided between the light and darkness', 'خدا نے چانن تے ہنیرے وچ ونڈ کیتی'],
  ['God called the light day', 'خدا نے چانن نوں دِن آکھیا'],
  ['God said, let there be a firmament', 'خدا نے آکھیا، اک فلک ہووے'],
  ['God made the firmament', 'خدا نے فلک بنایا'],
  ['God called the firmament heaven', 'خدا نے فلک نوں اسمان آکھیا'],
  ['God said, let the waters be gathered', 'خدا نے آکھیا، پانی اکٹھے ہوون'],
  ['God called the dry land earth', 'خدا نے سکّی زمین نوں زمین آکھیا'],
  ['God saw that it was good', 'خدا نے ویکھیا کہ اوہ چنگا سی'],
  ['God said, let the earth be vegetated', 'خدا نے آکھیا، زمین ہری بھری ہووے'],
  ['God saw that it was good', 'خدا نے ویکھیا کہ اوہ چنگا سی'],
  ['God said, let there be luminaries', 'خدا نے آکھیا، چانن والے ہوون'],
  ['God made two luminaries', 'خدا نے دو چانن والے بنائے'],
  ['God placed them in the firmament', 'خدا نے اوہناں نوں فلک وچ رکھیا'],
  ['God saw that it was good', 'خدا نے ویکھیا کہ اوہ چنگا سی'],
  ['God said, let the waters swarm', 'خدا نے آکھیا، پانی وچ جاندار بھر جان'],
  ['God created great whales', 'خدا نے وڈیاں وہیل مچھیاں پیدا کیتیاں'],
  ['God saw that it was good', 'خدا نے ویکھیا کہ اوہ چنگا سی'],
  ['God blessed them, be fruitful and multiply', 'خدا نے اوہناں نوں برکت دتی، پھلو تے ودھو'],
  ['God said, let the earth bring forth animals', 'خدا نے آکھیا، زمین جانور پیدا کرے'],
  ['God made the beasts of the field', 'خدا نے میدان دے جانور بنائے'],
  ['God saw that it was good', 'خدا نے ویکھیا کہ اوہ چنگا سی'],
  ['God said, let us make man', 'خدا نے آکھیا، آؤ انسان بنائیے'],
  ['God created man', 'خدا نے انسان پیدا کیتا'],
  ['In the form of God He created him', 'خدا دی صورت وچ اوس نے اوہنوں پیدا کیتا'],
  ['God blessed them', 'خدا نے اوہناں نوں برکت دتی'],
  ['God said, be fruitful and multiply', 'خدا نے آکھیا، پھلو تے ودھو'],
  ['God said, behold I have given you', 'خدا نے آکھیا، ویکھو میں توانوں دتا اے'],
  ['God saw all that He had made', 'خدا نے سبھ کجھ ویکھیا جو اوس نے بنایا سی'],
];

export function paVerse(n) {
  const row = PA_VERSES[n - 1];
  return row ? row[1] : '';
}
