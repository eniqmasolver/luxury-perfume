import { products } from '../../data/products';

/* The guided conversation flow. Each step asks one question and scores
   the catalogue against the answer via keyword matching. */
export const flow = [
  {
    key: 'who',
    ask: 'Wonderful. First — who will be wearing this fragrance?',
    options: ['Men', 'Women', 'Unisex'],
  },
  {
    key: 'mood',
    ask: 'Which scent personality feels most like you (or them)?',
    options: ['Fresh & Citrusy', 'Sweet & Warm', 'Floral & Romantic', 'Bold & Spicy'],
  },
  {
    key: 'occasion',
    ask: 'And where will the fragrance mostly be worn?',
    options: ['Office / Daily', 'Party / Evening', 'Wedding / Festive', 'Date Night'],
  },
  {
    key: 'budget',
    ask: 'Finally, what budget should I stay within?',
    options: ['Under ₹4,000', '₹4,000 – ₹6,000', '₹6,000+'],
  },
];

const BUDGET_RANGES = {
  'Under ₹4,000': [0, 4000],
  '₹4,000 – ₹6,000': [4000, 6000],
  '₹6,000+': [6000, Infinity],
};

/* English + Hindi/Hinglish keyword matching. Scores every product
   against the four collected answers; returns ranked suggestions. */
export function recommend(answers) {
  const { who, mood, occasion, budget } = answers;
  const text = `${mood} ${occasion}`.toLowerCase();

  const noteKeywords = {
    'fresh': ['citrus', 'bergamot', 'lime', 'mint', 'fig', 'marine', 'sea salt', 'aquatic', 'lemon', 'water lily'],
    'sweet': ['vanilla', 'tonka', 'honey', 'amber', 'caramel', 'benzoin', 'rum', 'almond', 'cinnamon', 'date'],
    'floral': ['rose', 'jasmine', 'magnolia', 'peony', 'iris', 'musk', 'freesia', 'ylang', 'lotus', 'orange blossom'],
    'bold': ['oud', 'leather', 'tobacco', 'saffron', 'spice', 'truffle', 'patchouli', 'cedar', 'pepper', 'cardamom', 'smoke'],
    'office': ['musk', 'citrus', 'vetiver', 'lotus', 'fig', 'iris', 'magnolia', 'bergamot'],
    'party': ['oud', 'tobacco', 'amber', 'leather', 'saffron', 'vanilla', 'rum', 'cognac'],
    'wedding': ['rose', 'attar', 'saffron', 'oud', 'jasmine', 'honey', 'amber'],
    'date': ['jasmine', 'vanilla', 'musk', 'rose', 'amber', 'leather', 'iris'],
  };

  const scored = products.map((p) => {
    let score = 0;
    if (who && p.gender === who) score += 3;
    if (budget) {
      const [lo, hi] = BUDGET_RANGES[budget] || [0, Infinity];
      if (p.price >= lo && p.price < hi) score += 3;
      else if (hi !== Infinity && p.price < lo) score += 1; // cheaper is a bonus
    }
    const hay = [...p.notes.top, ...p.notes.heart, ...p.notes.base, p.tagline, p.name]
      .join(' ')
      .toLowerCase();
    for (const [group, words] of Object.entries(noteKeywords)) {
      if (!text.includes(group)) continue;
      for (const w of words) if (hay.includes(w)) score += 2;
    }
    // direct note-word hits regardless of mood group
    const qWords = text.split(/[^a-z]+/).filter((w) => w.length > 3);
    for (const w of qWords) if (hay.includes(w)) score += 1;
    return { product: p, score: score + p.rating / 10 };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((s) => s.product);
}

/* Hindi / Hinglish keyword support for the free-text box. */
const hindiMap = {
  'sasta': { budget: 'Under ₹4,000', note: 'cheap' },
  'sasti': { budget: 'Under ₹4,000', note: 'cheap' },
  'mehnga': { budget: '₹6,000+', note: 'premium' },
  'paisa': { note: 'budget' },
  'paise': { note: 'budget' },
  'khushbu': { note: 'fragrance' },
  'khushboo': { note: 'fragrance' },
  'itra': { note: 'attar' },
  'attar': { note: 'attar' },
  'shadi': { occasion: 'Wedding / Festive' },
  'shaadi': { occasion: 'Wedding / Festive' },
  'daawat': { occasion: 'Party / Evening' },
  'party': { occasion: 'Party / Evening' },
  'office': { occasion: 'Office / Daily' },
  'kaam': { occasion: 'Office / Daily' },
  'date': { occasion: 'Date Night' },
  'gift': { note: 'gift' },
  'tohfa': { note: 'gift' },
  'mard': { who: 'Men' },
  'aadmi': { who: 'Men' },
  'ladki': { who: 'Women' },
  'ladka': { who: 'Men' },
  'aurat': { who: 'Women' },
  'mahila': { who: 'Women' },
  'stree': { who: 'Women' },
  'gulab': { note: 'rose' },
  'phool': { note: 'floral' },
  'chamak': { note: 'fresh' },
  'meetha': { note: 'sweet' },
  'garam': { note: 'spicy' },
  'teekha': { note: 'spicy' },
  'thagda': { note: 'bold' },
  'mazboot': { note: 'bold' },
};

/* Parse a free-text message against the current flow step. Returns
   { patch, reply } or null if nothing matched. */
export function parseFreeText(message, stepKey) {
  const m = message.toLowerCase();
  const patch = {};

  for (const [word, map] of Object.entries(hindiMap)) {
    if (!m.includes(word)) continue;
    if (map.who) patch.who = map.who;
    if (map.occasion && stepKey === 'occasion') patch.occasion = map.occasion;
    if (map.budget && stepKey === 'budget') patch.budget = map.budget;
  }

  if (stepKey === 'who') {
    if (/\b(men|man|male|he|him|boys?)\b/.test(m)) patch.who = 'Men';
    else if (/\b(women|woman|female|she|her|girls?)\b/.test(m)) patch.who = 'Women';
    else if (/\b(unisex|both|anyone|any)\b/.test(m)) patch.who = 'Unisex';
  }
  if (stepKey === 'mood') {
    if (/\b(fresh|citrus|light|cool|thanda)\b/.test(m)) patch.mood = 'Fresh & Citrusy';
    else if (/\b(sweet|warm|vanilla|gourmand|meetha)\b/.test(m)) patch.mood = 'Sweet & Warm';
    else if (/\b(floral|rose|flower|phool|romantic|soft)\b/.test(m)) patch.mood = 'Floral & Romantic';
    else if (/\b(bold|spicy|oud|strong|leather|intense|tagda)\b/.test(m)) patch.mood = 'Bold & Spicy';
  }
  if (stepKey === 'occasion') {
    if (/\b(office|daily|work|college|kaam)\b/.test(m)) patch.occasion = 'Office / Daily';
    else if (/\b(party|evening|night out|club|daawat)\b/.test(m)) patch.occasion = 'Party / Evening';
    else if (/\b(wedding|festive|shaadi|festival|diwali)\b/.test(m)) patch.occasion = 'Wedding / Festive';
    else if (/\b(date|romantic|dinner)\b/.test(m)) patch.occasion = 'Date Night';
  }
  if (stepKey === 'budget') {
    if (/\b(under|below|less than|kam|sasta)\b.*\d+|\b(3|under 4)|under ?₹?4/.test(m) || /sasta|sasti/.test(m))
      patch.budget = 'Under ₹4,000';
    else if (/\b(6\+|above 6|expensive|mehnga|premium)\b|\d{4,}/.test(m)) patch.budget = '₹6,000+';
    else if (/\b(4|5|mid|middle)\b/.test(m)) patch.budget = '₹4,000 – ₹6,000';
  }

  return Object.keys(patch).length ? patch : null;
}
