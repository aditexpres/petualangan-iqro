import type { Question, Stage, IqroVolume } from './types';
import { iqro1Data } from './iqro1';
import { iqro2Data } from './iqro2';
import { iqro3Data } from './iqro3';
import { iqro4Data } from './iqro4';
import { iqro5Data } from './iqro5';
import { iqro6Data } from './iqro6';

// Base datasets of Hijaiyah letters and diacritics
const H_FATHAH = [
  { ar: "اَ", id: "A" }, { ar: "بَ", id: "Ba" }, { ar: "تَ", id: "Ta" }, { ar: "ثَ", id: "Tsa" },
  { ar: "جَ", id: "Ja" }, { ar: "حَ", id: "Ha" }, { ar: "خَ", id: "Kho" }, { ar: "دَ", id: "Da" },
  { ar: "ذَ", id: "Dza" }, { ar: "رَ", id: "Ro" }, { ar: "زَ", id: "Za" }, { ar: "سَ", id: "Sa" },
  { ar: "شَ", id: "Sya" }, { ar: "صَ", id: "Sho" }, { ar: "ضَ", id: "Dho" }, { ar: "طَ", id: "Tho" },
  { ar: "ظَ", id: "Zho" }, { ar: "عَ", id: "'A" }, { ar: "غَ", id: "Gho" }, { ar: "فَ", id: "Fa" },
  { ar: "قَ", id: "Qo" }, { ar: "كَ", id: "Ka" }, { ar: "لَ", id: "La" }, { ar: "مَ", id: "Ma" },
  { ar: "نَ", id: "Na" }, { ar: "وَ", id: "Wa" }, { ar: "هَ", id: "Ha" }, { ar: "يَ", id: "Ya" },
];

const H_KASRAH = [
  { ar: "اِ", id: "I" }, { ar: "بِ", id: "Bi" }, { ar: "تِ", id: "Ti" }, { ar: "ثِ", id: "Tsi" },
  { ar: "جِ", id: "Ji" }, { ar: "حِ", id: "Hi" }, { ar: "خِ", id: "Khi" }, { ar: "دِ", id: "Di" },
  { ar: "ذِ", id: "Dzi" }, { ar: "رِ", id: "Ri" }, { ar: "زِ", id: "Zi" }, { ar: "سِ", id: "Si" },
  { ar: "شِ", id: "Syi" }, { ar: "صِ", id: "Shi" }, { ar: "ضِ", id: "Dhi" }, { ar: "طِ", id: "Thi" },
  { ar: "ظِ", id: "Zhi" }, { ar: "عِ", id: "'I" }, { ar: "غِ", id: "Ghi" }, { ar: "فِ", id: "Fi" },
  { ar: "قِ", id: "Qi" }, { ar: "كِ", id: "Ki" }, { ar: "لِ", id: "Li" }, { ar: "مِ", id: "Mi" },
  { ar: "نِ", id: "Ni" }, { ar: "وِ", id: "Wi" }, { ar: "هِ", id: "Hi" }, { ar: "يِ", id: "Yi" },
];

const H_DHAMMAH = [
  { ar: "اُ", id: "U" }, { ar: "بُ", id: "Bu" }, { ar: "تُ", id: "Tu" }, { ar: "ثُ", id: "Tsu" },
  { ar: "جُ", id: "Ju" }, { ar: "حُ", id: "Hu" }, { ar: "خُ", id: "Khu" }, { ar: "دُ", id: "Du" },
  { ar: "ذُ", id: "Dzu" }, { ar: "رُ", id: "Ru" }, { ar: "زُ", id: "Zu" }, { ar: "سُ", id: "Su" },
  { ar: "شُ", id: "Syu" }, { ar: "صُ", id: "Shu" }, { ar: "ضُ", id: "Dhu" }, { ar: "طُ", id: "Thu" },
  { ar: "ظُ", id: "Zhu" }, { ar: "عُ", id: "'U" }, { ar: "غُ", id: "Ghu" }, { ar: "فُ", id: "Fu" },
  { ar: "قُ", id: "Qu" }, { ar: "كُ", id: "Ku" }, { ar: "لُ", id: "Lu" }, { ar: "مُ", id: "Mu" },
  { ar: "نُ", id: "Nu" }, { ar: "وُ", id: "Wu" }, { ar: "هُ", id: "Hu" }, { ar: "يُ", id: "Yu" },
];

const CONNECTED_BASE = [
  { ar: "ب", id: "Ba" }, { ar: "ت", id: "Ta" }, { ar: "ث", id: "Tsa" },
  { ar: "ج", id: "Ja" }, { ar: "ح", id: "Ha" }, { ar: "خ", id: "Kho" },
  { ar: "د", id: "Da" }, { ar: "ذ", id: "Dza" }, { ar: "ر", id: "Ro" },
  { ar: "ز", id: "Za" }, { ar: "س", id: "Sa" }, { ar: "ش", id: "Sya" },
  { ar: "ص", id: "Sho" }, { ar: "ض", id: "Dho" }, { ar: "ط", id: "Tho" },
  { ar: "ظ", id: "Zho" }, { ar: "ع", id: "'A" }, { ar: "غ", id: "Gho" },
  { ar: "ف", id: "Fa" }, { ar: "ق", id: "Qo" }, { ar: "ك", id: "Ka" },
  { ar: "ل", id: "La" }, { ar: "م", id: "Ma" }, { ar: "ن", id: "Na" },
  { ar: "ه", id: "Ha" }, { ar: "ي", id: "Ya" }
];

// Authentic 14 Huruf Al-Qamariyah (Lam sukun dibaca jelas)
const QAMARIYAH_LETTERS = [
  { ar: "أ", id: "A" }, { ar: "ب", id: "Ba" }, { ar: "ج", id: "Ja" }, { ar: "ح", id: "Ha" },
  { ar: "خ", id: "Kho" }, { ar: "ع", id: "'A" }, { ar: "غ", id: "Gho" }, { ar: "ف", id: "Fa" },
  { ar: "ق", id: "Qo" }, { ar: "ك", id: "Ka" }, { ar: "م", id: "Ma" }, { ar: "و", id: "Wa" },
  { ar: "ه", id: "Ha" }, { ar: "ي", id: "Ya" }
];

// Authentic 14 Huruf Asy-Syamsiyah (Lam melebur ke huruf berikutnya)
const SYAMSIYAH_LETTERS = [
  { ar: "ت", id: "Ta" }, { ar: "ث", id: "Tsa" }, { ar: "د", id: "Da" }, { ar: "ذ", id: "Dza" },
  { ar: "ر", id: "Ro" }, { ar: "ز", id: "Za" }, { ar: "س", id: "Sa" }, { ar: "ش", id: "Sya" },
  { ar: "ص", id: "Sho" }, { ar: "ض", id: "Dho" }, { ar: "ط", id: "Tho" }, { ar: "ظ", id: "Zho" },
  { ar: "ل", id: "La" }, { ar: "ن", id: "Na" }
];

// Authentic 6 Huruf Idzhar Halqi
const IDZHAR_LETTERS = [
  { ar: "أ", id: "A" }, { ar: "ه", id: "Ha" }, { ar: "ع", id: "'A" },
  { ar: "ح", id: "Ha" }, { ar: "غ", id: "Gho" }, { ar: "خ", id: "Kho" }
];

// Authentic 15 Huruf Ikhfa Haqiqi
const IKHFA_LETTERS = [
  { ar: "ت", id: "Ta" }, { ar: "ث", id: "Tsa" }, { ar: "ج", id: "Ja" }, { ar: "د", id: "Da" },
  { ar: "ذ", id: "Dza" }, { ar: "ز", id: "Za" }, { ar: "س", id: "Sa" }, { ar: "ش", id: "Sya" },
  { ar: "ص", id: "Sho" }, { ar: "ض", id: "Dho" }, { ar: "ط", id: "Tho" }, { ar: "ظ", id: "Zho" },
  { ar: "ف", id: "Fa" }, { ar: "ق", id: "Qo" }, { ar: "ك", id: "Ka" }
];

// Helper functions for transliterating Arabic letter sounds accurately
function getLetterRoot(id: string): string {
  if (id === "'A") return "'";
  if (id === "A") return "";
  return id.replace(/[ao]$/i, '');
}

function toMadFathah(id: string): string {
  if (id.endsWith('o')) return `${id}o`;
  return `${id}a`;
}

function toKasrah(id: string): string {
  if (id === "'A") return "'I";
  if (id === "A") return "I";
  const root = getLetterRoot(id);
  return `${root}i`;
}

function toDhammah(id: string): string {
  if (id === "'A") return "'U";
  if (id === "A") return "U";
  const root = getLetterRoot(id);
  return `${root}u`;
}

function toTanwinAn(id: string): string {
  if (id === "'A") return "'An";
  if (id === "A") return "An";
  const root = getLetterRoot(id);
  if (["Kh", "R", "Sh", "Dh", "Th", "Zh", "Gh", "Q"].includes(root)) {
    return `${root}on`;
  }
  return `${root}an`;
}

function toTanwinIn(id: string): string {
  if (id === "'A") return "'In";
  if (id === "A") return "In";
  const root = getLetterRoot(id);
  return `${root}in`;
}

function toTanwinUn(id: string): string {
  if (id === "'A") return "'Un";
  if (id === "A") return "Un";
  const root = getLetterRoot(id);
  return `${root}un`;
}

function toSukun(id: string): string {
  if (id === "'A") return "A'";
  if (id === "A") return "A";
  const root = getLetterRoot(id);
  return `A${root.toLowerCase()}`;
}

// TTS audio maps for isolated Hijaiyah letters
const FATHAH_AUDIO_MAP = new Map<string, string>();
H_FATHAH.forEach(l => {
  FATHAH_AUDIO_MAP.set(l.ar, l.ar === 'اَ' ? 'أَ' : l.ar + 'ا');
});

const KASRAH_AUDIO_MAP = new Map<string, string>();
H_KASRAH.forEach(l => {
  KASRAH_AUDIO_MAP.set(l.ar, l.ar === 'اِ' ? 'إِ' : l.ar + 'ي');
});

const DHAMMAH_AUDIO_MAP = new Map<string, string>();
H_DHAMMAH.forEach(l => {
  DHAMMAH_AUDIO_MAP.set(l.ar, l.ar === 'اُ' ? 'أُ' : l.ar + 'و');
});

function makeSeparatedAudioCue(letters: { ar: string }[]): string {
  return letters
    .map(l => FATHAH_AUDIO_MAP.get(l.ar) || l.ar + 'ا')
    .join(' ، ');
}

function makeKasrahAudioCue(letters: { ar: string }[]): string {
  return letters
    .map(l => KASRAH_AUDIO_MAP.get(l.ar) || l.ar + 'ي')
    .join(' ، ');
}

function makeDhammahAudioCue(letters: { ar: string }[]): string {
  return letters
    .map(l => DHAMMAH_AUDIO_MAP.get(l.ar) || l.ar + 'و')
    .join(' ، ');
}

// Map of original base questions to their recorded offline audio IDs
const EXACT_BASE_AUDIO_MAP = new Map<string, string>();

[iqro1Data, iqro2Data, iqro3Data, iqro4Data, iqro5Data, iqro6Data].forEach(vol => {
  vol.stages.forEach(stg => {
    stg.questions.forEach(q => {
      EXACT_BASE_AUDIO_MAP.set(q.arabic, q.id);
    });
  });
});

// Seeded pseudo-random generator
function seededRng(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

function finalizeFourChoices(correct: string, candidates: string[], rng: () => number): string[] {
  const set = new Set<string>([correct]);
  for (const c of candidates) {
    if (set.size >= 4) break;
    if (c && c !== correct) set.add(c);
  }
  const fallbackPool = ["A", "Ba", "Ta", "Tsa", "Ja", "Ha", "Kho", "Da", "Ro", "Sa", "Sho", "Ka", "La", "Ma"];
  let fIdx = 0;
  while (set.size < 4) {
    const candidate = fallbackPool[fIdx % fallbackPool.length];
    if (candidate !== correct) set.add(candidate);
    fIdx++;
  }
  return Array.from(set).sort(() => rng() - 0.5);
}

// Generate 4 distinct, pedagogically sound multiple-choice options
function generateSmartOptions(_arabic: string, correct: string, pool: string[], rng: () => number): string[] {
  // 0. Ha Besar (ه) special label
  if (correct === "Ha (Besar)") {
    return finalizeFourChoices(correct, ["Ha (Bersih)", "Kho", "Kha"], rng);
  }

  // 1. Single tanwin question (e.g. Bin, Ban, Bun, 'An, 'In, 'Un...)
  if (correct === "'An" || correct === "'In" || correct === "'Un") {
    const baseVowel = correct === "'In" ? "'I" : (correct === "'Un" ? "'U" : "'A");
    return finalizeFourChoices(correct, ["'An", "'In", "'Un", baseVowel], rng);
  }
  const tanwinMatch = correct.match(/^([A-Z'][a-z'A-Z]*?)(an|in|un|on)$/);
  if (tanwinMatch && !correct.includes(' - ') && !correct.includes(' ')) {
    const root = tanwinMatch[1];
    const ending = tanwinMatch[2];
    const isHeavy = ["Kh", "R", "Sh", "Dh", "Th", "Zh", "Gh", "Q"].includes(root);
    const an = isHeavy ? `${root}on` : `${root}an`;
    const inOpt = `${root}in`;
    const un = `${root}un`;
    const baseVowel = ending === 'in' ? `${root}i` : (ending === 'un' ? `${root}u` : (isHeavy ? `${root}o` : `${root}a`));
    return finalizeFourChoices(correct, [an, inOpt, un, baseVowel], rng);
  }

  // 2. Single kasrah question (e.g. I, 'I, Bi, Ti, Tsi, Ji, Hi, Khi...)
  if (correct === "I") {
    return finalizeFourChoices(correct, ["A", "U", "Bi"], rng);
  }
  if (correct === "'I") {
    return finalizeFourChoices(correct, ["'A", "'U", "I"], rng);
  }
  const kasrahMatch = correct.match(/^([A-Z'][a-z'A-Z]*?)i$/);
  if (kasrahMatch && !correct.includes(' - ') && !correct.includes(' ') && !correct.includes('(')) {
    const root = kasrahMatch[1];
    const isHeavy = ["Kh", "R", "Sh", "Dh", "Th", "Zh", "Gh", "Q"].includes(root);
    const a = isHeavy ? `${root}o` : `${root}a`;
    const u = `${root}u`;
    const altRoot = root === 'B' ? 'T' : (root === 'T' ? 'B' : (root === 'J' ? 'H' : 'B'));
    return finalizeFourChoices(correct, [a, u, `${altRoot}i`], rng);
  }

  // 3. Single dhammah question (e.g. U, 'U, Bu, Tu, Tsu, Ju, Hu, Khu...)
  if (correct === "U") {
    return finalizeFourChoices(correct, ["A", "I", "Bu"], rng);
  }
  if (correct === "'U") {
    return finalizeFourChoices(correct, ["'A", "'I", "U"], rng);
  }
  const dhammahMatch = correct.match(/^([A-Z'][a-z'A-Z]*?)u$/);
  if (dhammahMatch && !correct.includes(' - ') && !correct.includes(' ') && !correct.includes('(')) {
    const root = dhammahMatch[1];
    const isHeavy = ["Kh", "R", "Sh", "Dh", "Th", "Zh", "Gh", "Q"].includes(root);
    const a = isHeavy ? `${root}o` : `${root}a`;
    const i = `${root}i`;
    const altRoot = root === 'B' ? 'T' : (root === 'T' ? 'B' : (root === 'J' ? 'H' : 'B'));
    return finalizeFourChoices(correct, [a, i, `${altRoot}u`], rng);
  }

  // 4. Single fathah letter (e.g. 'A, Gho, Ha, Fa...)
  if (!correct.includes(' ') && !correct.includes('-') && !correct.includes('(') && correct.length <= 4) {
    const singleFathahPool = H_FATHAH.map(h => h.id).filter(h => h !== correct).sort(() => rng() - 0.5);
    return finalizeFourChoices(correct, singleFathahPool, rng);
  }

  // 5. Single sukun question (e.g. Ab (Sukun), At (Sukun)...)
  const sukunMatch = correct.match(/^A([a-z'A-Z]+)\s*\(Sukun\)$/);
  if (sukunMatch) {
    const root = sukunMatch[1];
    return finalizeFourChoices(correct, [`A${root}a`, `A${root}u`, `I${root}`], rng);
  }

  // 6. Alif Lam Qamariyah & Syamsiyah
  const qamariyahMatch = correct.match(/^Al - ([A-Z'a-z]+) \(Qamariyah\)$/);
  if (qamariyahMatch) {
    const body = qamariyahMatch[1];
    const r = getLetterRoot(body.slice(0, 3).replace(/[iu]$/i, 'a')).toLowerCase() || 'b';
    return finalizeFourChoices(correct, [
      `A${r} - ${body} (Syamsiyah)`,
      `A - ${body}`,
      `El - ${body}`
    ], rng);
  }

  const syamsiyahMatch = correct.match(/^(A[a-z']+) - ([A-Z'a-z]+) \(Syamsiyah\)$/);
  if (syamsiyahMatch) {
    const body = syamsiyahMatch[2];
    return finalizeFourChoices(correct, [
      `Al - ${body} (Qamariyah)`,
      `A - ${body}`,
      `El - ${body}`
    ], rng);
  }

  // 7. Waqaf questions
  const waqafSukunMatch = correct.match(/^([A-Z'a-z]+) \(Sukun Waqaf\)$/);
  if (waqafSukunMatch) {
    const stem = waqafSukunMatch[1];
    return finalizeFourChoices(correct, [
      `${stem}in (Tetap Tanwin)`,
      `${stem}i (Dibaca Pendek)`,
      `${stem}un`
    ], rng);
  }

  const waqafTaMatch = correct.match(/^([A-Z'a-z]+)h \(Ta Marbuthah jadi Ha\)$/);
  if (waqafTaMatch) {
    const stem = waqafTaMatch[1];
    return finalizeFourChoices(correct, [
      `${stem}tun (Tetap Tanwin)`,
      `${stem}t (Dibaca Ta Sukun)`,
      `${stem}tu`
    ], rng);
  }

  // 8. Tajwid Stage 6.1: Idzhar & Ikhfa
  const idzharMatch = correct.match(/^(Min|Man|'An) ([A-Z'a-z-]+) \(Idzhar\)$/);
  if (idzharMatch) {
    const [, pref, word] = idzharMatch;
    const ikhfaPref = pref === 'Min' ? 'Ming' : (pref === 'Man' ? 'Mang' : "'Ang");
    const iqlabPref = pref === 'Min' ? 'Mim' : (pref === 'Man' ? 'Mam' : "'Am");
    return finalizeFourChoices(correct, [
      `${ikhfaPref} ${word} (Ikhfa)`,
      `${iqlabPref} ${word} (Iqlab)`,
      `${pref.slice(0, -1)}-${word.toLowerCase()} (Idgham)`
    ], rng);
  }

  const ikhfaMatch = correct.match(/^(Ming|Mang|'Ang) ([A-Z'a-z-]+) \(Ikhfa\)$/);
  if (ikhfaMatch) {
    const [, pref, word] = ikhfaMatch;
    const clearPref = pref.replace(/ng$/, 'n');
    const iqlabPref = pref.replace(/ng$/, 'm');
    return finalizeFourChoices(correct, [
      `${clearPref} ${word} (Idzhar)`,
      `${iqlabPref} ${word} (Iqlab)`,
      `${clearPref.slice(0, -1)}-${word.toLowerCase()} (Idgham)`
    ], rng);
  }

  // 9. Tajwid Stage 6.2: Idgham & Iqlab
  const idghamIqlabMatch = correct.match(/^(May|Miw|Mim|Min|Mir|Mil|Mam)-([a-z'-]+) \((Idgham Bighunnah|Idgham Bilaghunnah|Iqlab)\)$/);
  if (idghamIqlabMatch) {
    const [, pref, word, rule] = idghamIqlabMatch;
    const isA = pref.startsWith('Ma');
    const clearN = isA ? 'Man' : 'Min';
    const samarNg = isA ? 'Mang' : 'Ming';
    const altRule = rule === 'Iqlab'
      ? `${isA ? 'May' : 'Mir'}-${word} (Idgham)`
      : `${isA ? 'Mam' : 'Mim'}-${word} (Iqlab)`;
    return finalizeFourChoices(correct, [
      `${clearN}-${word} (Idzhar / Jelas)`,
      `${samarNg}-${word} (Ikhfa)`,
      altRule
    ], rng);
  }

  // 10. Multi-part compound: "X - Y" or "X - Y - Z"
  if (correct.includes(' - ')) {
    const parts = correct.split(' - ');
    const samePartCountPool = pool.filter(p => p && p !== correct && p.split(' - ').length === parts.length);
    const candidates: string[] = [];

    if (parts.length === 2) {
      const [p1, p2] = parts;
      candidates.push(`${p2} - ${p1}`);
      const sameFirst = samePartCountPool.filter(p => p.startsWith(`${p1} - `));
      const sameLast = samePartCountPool.filter(p => p.endsWith(` - ${p2}`));
      if (sameFirst.length > 0) candidates.push(sameFirst[Math.floor(rng() * sameFirst.length)]);
      if (sameLast.length > 0) candidates.push(sameLast[Math.floor(rng() * sameLast.length)]);
    } else if (parts.length === 3) {
      const [p1, p2, p3] = parts;
      candidates.push(`${p2} - ${p1} - ${p3}`, `${p1} - ${p3} - ${p2}`, `${p3} - ${p2} - ${p1}`);
    }

    const shuffledSame = [...samePartCountPool].sort(() => rng() - 0.5);
    candidates.push(...shuffledSame.slice(0, 6));
    return finalizeFourChoices(correct, candidates, rng);
  }

  // General fallback: pick 3 distinct items of similar length/shape from stage pool
  const distractors = Array.from(new Set(pool.filter(p => p && p !== correct))).sort(() => rng() - 0.5);
  return finalizeFourChoices(correct, distractors, rng);
}

// Global uniqueness tracking to guarantee 2,700 unique items across all 18 stages
const globalSeenArabic = new Set<string>();

type RawItem = { ar: string; id: string; exp?: string; audioCue?: string };

function buildStageQuestions(
  volId: number,
  stageNumber: number,
  baseQuestions: Question[],
  itemsEmitter: (emit: (ar: string, id: string, exp?: string, audioCue?: string) => void) => void
): Question[] {
  const rng = seededRng(volId * 1000 + stageNumber * 100 + 42);
  const questions: Question[] = [];
  const basePool = baseQuestions.map(q => q.correctAnswer);
  const stagePool: string[] = [...basePool];

  let qIndex = 1;

  // 1. Add base questions first if not seen yet
  for (const bq of baseQuestions) {
    if (questions.length < 150 && !globalSeenArabic.has(bq.arabic)) {
      globalSeenArabic.add(bq.arabic);
      const exactAudioId = EXACT_BASE_AUDIO_MAP.get(bq.arabic);
      questions.push({
        ...bq,
        id: `q-${volId}-${stageNumber}-${qIndex++}`,
        baseAudioId: exactAudioId
      });
      stagePool.push(bq.correctAnswer);
    }
  }

  // 2. Collect raw items from stage generator
  const rawItems: RawItem[] = [];
  itemsEmitter((ar, id, exp, audioCue) => {
    if (!globalSeenArabic.has(ar)) {
      globalSeenArabic.add(ar);
      rawItems.push({ ar, id, exp, audioCue });
      stagePool.push(id);
    }
  });

  // 3. Fill remaining up to exactly 150
  for (const item of rawItems) {
    if (questions.length >= 150) break;
    const exactAudioId = EXACT_BASE_AUDIO_MAP.get(item.ar);
    questions.push({
      id: `q-${volId}-${stageNumber}-${qIndex++}`,
      arabic: item.ar,
      correctAnswer: item.id,
      options: generateSmartOptions(item.ar, item.id, stagePool, rng),
      explanation: item.exp || `Dibaca dengan fasih dan benar: '${item.id}'.`,
      phoneticAudioCue: item.audioCue || item.ar,
      baseAudioId: exactAudioId
    });
  }

  return questions.slice(0, 150);
}

// Authentic Qur'anic verses & short clauses (Juz 'Amma, Al-Fatihah, Ayat Pilihan) for Iqro 6 Stage 3
const AUTHENTIC_QURAN_VERSES: { ar: string; id: string; cue: string; surah: string }[] = [
  // Al-Fatihah
  { ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", id: "Bismillaahir-rohmaanir-rohiim", cue: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمْ", surah: "QS. Al-Fatihah: 1" },
  { ar: "الرَّحْمَٰنِ الرَّحِيمِ", id: "Ar-rohmaanir-rohiim", cue: "الرَّحْمَنِ الرَّحِيمْ", surah: "QS. Al-Fatihah: 3" },
  { ar: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ", id: "Shiroothol-ladziina an'amta 'alayhim", cue: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ", surah: "QS. Al-Fatihah: 7" },
  { ar: "غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ", id: "Ghoyril-maghdhuubi 'alayhim waladh-dhoolliin", cue: "غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينْ", surah: "QS. Al-Fatihah: 7" },

  // Al-Ikhlas
  { ar: "اللَّهُ الصَّمَدُ", id: "Alloohush-shomad", cue: "اللَّهُ الصَّمَدْ", surah: "QS. Al-Ikhlas: 2" },
  { ar: "لَمْ يَلِدْ وَلَمْ يُولَدْ", id: "Lam yalid walam yuulad", cue: "لَمْ يَلِدْ وَلَمْ يُولَدْ", surah: "QS. Al-Ikhlas: 3" },
  { ar: "وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ", id: "Walam yakul-lahuu kufuwan ahad", cue: "وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدْ", surah: "QS. Al-Ikhlas: 4" },

  // Al-Falaq
  { ar: "مِنْ شَرِّ مَا خَلَقَ", id: "Min syarri maa kholaq", cue: "مِنْ شَرِّ مَا خَلَقْ", surah: "QS. Al-Falaq: 2" },
  { ar: "وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ", id: "Wamin syarri ghoosiqin idzaa waqob", cue: "وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبْ", surah: "QS. Al-Falaq: 3" },
  { ar: "وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ", id: "Wamin syarrin-naffaatsaati fil-'uqod", cue: "وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدْ", surah: "QS. Al-Falaq: 4" },
  { ar: "وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ", id: "Wamin syarri haasidin idzaa hasad", cue: "وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدْ", surah: "QS. Al-Falaq: 5" },

  // An-Nas
  { ar: "مَلِكِ النَّاسِ", id: "Malikin-naas", cue: "مَلِكِ النَّاسْ", surah: "QS. An-Nas: 2" },
  { ar: "إِلَٰهِ النَّاسِ", id: "Ilaahin-naas", cue: "إِلَهِ النَّاسْ", surah: "QS. An-Nas: 3" },
  { ar: "مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ", id: "Min syarril-waswaasil-khonnaas", cue: "مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسْ", surah: "QS. An-Nas: 4" },
  { ar: "الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ", id: "Alladzii yuwaswisu fii shuduurin-naas", cue: "الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسْ", surah: "QS. An-Nas: 5" },
  { ar: "مِنَ الْجِنَّةِ وَالنَّاسِ", id: "Minal-jinnati wan-naas", cue: "مِنَ الْجِنَّةِ وَالنَّاسْ", surah: "QS. An-Nas: 6" },

  // Al-Lahab
  { ar: "تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ", id: "Tabbat yadaa abii lahabiw-watabb", cue: "تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبْ", surah: "QS. Al-Lahab: 1" },
  { ar: "مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ", id: "Maa aghnaa 'anhu maaluhuu wamaa kasab", cue: "مَا أَغْنَى عَنْهُ مَالُهُ وَمَا كَسَبْ", surah: "QS. Al-Lahab: 2" },
  { ar: "سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ", id: "Sayashlaa naaron dzaata lahab", cue: "سَيَصْلَى نَارًا ذَاتَ لَهَبْ", surah: "QS. Al-Lahab: 3" },
  { ar: "وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ", id: "Wamro-atuhuu hammaalatal-hathob", cue: "وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبْ", surah: "QS. Al-Lahab: 4" },
  { ar: "فِي جِيدِهَا حَبْلٌ مِنْ مَسَدٍ", id: "Fii jiidihaa hablum-mim-masad", cue: "فِي جِيدِهَا حَبْلٌ مِنْ مَسَدْ", surah: "QS. Al-Lahab: 5" },

  // An-Nasr
  { ar: "إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ", id: "Idzaa jaa-a nashrulloohi wal-fath", cue: "إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحْ", surah: "QS. An-Nasr: 1" },
  { ar: "وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا", id: "Waro-aytan-naasa yadkhuluuna fii diinillaahi afwaajaa", cue: "وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجَا", surah: "QS. An-Nasr: 2" },
  { ar: "فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ", id: "Fasabbih bihamdi robbika wastaghfirh", cue: "فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهْ", surah: "QS. An-Nasr: 3" },
  { ar: "إِنَّهُ كَانَ تَوَّابًا", id: "Innahuu kaana tawwaabaa", cue: "إِنَّهُ كَانَ تَوَّابَا", surah: "QS. An-Nasr: 3" },

  // Al-Kafirun
  { ar: "قُلْ يَا أَيُّهَا الْكَافِرُونَ", id: "Qul yaa ayyuhal-kaafiruun", cue: "قُلْ يَا أَيُّهَا الْكَافِرُونْ", surah: "QS. Al-Kafirun: 1" },
  { ar: "لَا أَعْبُدُ مَا تَعْبُدُونَ", id: "Laa a'budu maa ta'buduun", cue: "لَا أَعْبُدُ مَا تَعْبُدُونْ", surah: "QS. Al-Kafirun: 2" },
  { ar: "وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ", id: "Walaa antum 'aabiduuna maa a'bud", cue: "وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدْ", surah: "QS. Al-Kafirun: 3" },
  { ar: "وَلَا أَنَا عَابِدٌ مَا عَبَدْتُمْ", id: "Walaa ana 'aabidum-maa 'abattum", cue: "وَلَا أَنَا عَابِدٌ مَا عَبَدْتُمْ", surah: "QS. Al-Kafirun: 4" },
  { ar: "لَكُمْ دِينُكُمْ وَلِيَ دِينِ", id: "Lakum diinukum waliya diin", cue: "لَكُمْ دِينُكُمْ وَلِيَ دِينْ", surah: "QS. Al-Kafirun: 6" },

  // Al-Kautsar
  { ar: "إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ", id: "Inna syaani-aka huwal-abtar", cue: "إِنَّ شَانِئَكَ هُوَ الْأَبْتَرْ", surah: "QS. Al-Kautsar: 3" },

  // Al-Ma'un
  { ar: "أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ", id: "Aro-aytal-ladzii yukadz-dzibu bid-diin", cue: "أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينْ", surah: "QS. Al-Ma'un: 1" },
  { ar: "فَذَٰلِكَ الَّذِي يَدُعُّ الْيَتِيمَ", id: "Fadzaalikal-ladzii yadu''ul-yatiim", cue: "فَذَلِكَ الَّذِي يَدُعُّ الْيَتِيمْ", surah: "QS. Al-Ma'un: 2" },
  { ar: "وَلَا يَحُضُّ عَلَىٰ طَعَامِ الْمِسْكِينِ", id: "Walaa yahudh-dhu 'alaa tho'aamil-miskiin", cue: "وَلَا يَحُضُّ عَلَى طَعَامِ الْمِسْكِينْ", surah: "QS. Al-Ma'un: 3" },
  { ar: "فَوَيْلٌ لِلْمُصَلِّينَ", id: "Fawaylul-lil-musholliin", cue: "فَوَيْلٌ لِلْمُصَلِّينْ", surah: "QS. Al-Ma'un: 4" },
  { ar: "الَّذِينَ هُمْ عَنْ صَلَاتِهِمْ سَاهُونَ", id: "Alladziina hum 'an sholaatihim saahuun", cue: "الَّذِينَ هُمْ عَنْ صَلَاتِهِمْ سَاهُونْ", surah: "QS. Al-Ma'un: 5" },
  { ar: "الَّذِينَ هُمْ يُرَاءُونَ", id: "Alladziina hum yuroo-uun", cue: "الَّذِينَ هُمْ يُرَاءُونْ", surah: "QS. Al-Ma'un: 6" },
  { ar: "وَيَمْنَعُونَ الْمَاعُونَ", id: "Wayamna'uunal-maa'uun", cue: "وَيَمْنَعُونَ الْمَاعُونْ", surah: "QS. Al-Ma'un: 7" },

  // Quraisy
  { ar: "لِإِيلَافِ قُرَيْشٍ", id: "Li-iilaafi quroysy", cue: "لِإِيلَافِ قُرَيْشْ", surah: "QS. Quraisy: 1" },
  { ar: "إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ", id: "Iilaafihim rihlatasy-syitaa-i wash-shoyf", cue: "إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفْ", surah: "QS. Quraisy: 2" },
  { ar: "فَلْيَعْبُدُوا رَبَّ هَٰذَا الْبَيْتِ", id: "Fal-ya'buduu robba haadzal-bayt", cue: "فَلْيَعْبُدُوا رَبَّ هَذَا الْبَيْتْ", surah: "QS. Quraisy: 3" },
  { ar: "الَّذِي أَطْعَمَهُمْ مِنْ جُوعٍ", id: "Alladzii ath'amahum min juu'", cue: "الَّذِي أَطْعَمَهُمْ مِنْ جُوعْ", surah: "QS. Quraisy: 4" },
  { ar: "وَآمَنَهُمْ مِنْ خَوْفٍ", id: "Wa aamanahum min khowf", cue: "وَآمَنَهُمْ مِنْ خَوْفْ", surah: "QS. Quraisy: 4" },

  // Al-Fil
  { ar: "أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ", id: "Alam taro kayfa fa'ala robbuka bi-ash-haabil-fiil", cue: "أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلْ", surah: "QS. Al-Fil: 1" },
  { ar: "أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ", id: "Alam yaj'al kaydahum fii tadhliil", cue: "أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلْ", surah: "QS. Al-Fil: 2" },
  { ar: "وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ", id: "Wa arsala 'alayhim thoyron abaabiil", cue: "وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلْ", surah: "QS. Al-Fil: 3" },
  { ar: "تَرْمِيهِمْ بِحِجَارَةٍ مِنْ سِجِّيلٍ", id: "Tarmiihim bihijaarotim-min sijjiil", cue: "تَرْمِيهِمْ بِحِجَارَةٍ مِنْ سِجِّيلْ", surah: "QS. Al-Fil: 4" },
  { ar: "فَجَعَلَهُمْ كَعَصْفٍ مَأْكُولٍ", id: "Faja'alahum ka'ashfim-ma'kuul", cue: "فَجَعَلَهُمْ كَعَصْفٍ مَأْكُولْ", surah: "QS. Al-Fil: 5" },

  // Al-Humazah
  { ar: "وَيْلٌ لِكُلِّ هُمَزَةٍ لُمَزَةٍ", id: "Waylul-likulli humazatil-lumazah", cue: "وَيْلٌ لِكُلِّ هُمَزَةٍ لُمَزَهْ", surah: "QS. Al-Humazah: 1" },
  { ar: "الَّذِي جَمَعَ مَالًا وَعَدَّدَهُ", id: "Alladzii jama'a maalaw-wa'addadah", cue: "الَّذِي جَمَعَ مَالًا وَعَدَّدَهْ", surah: "QS. Al-Humazah: 2" },
  { ar: "يَحْسَبُ أَنَّ مَالَهُ أَخْلَدَهُ", id: "Yahsabu anna maalahuu akhladah", cue: "يَحْسَبُ أَنَّ مَالَهُ أَخْلَدَهْ", surah: "QS. Al-Humazah: 3" },
  { ar: "كَلَّا لَيُنْبَذَنَّ فِي الْحُطَمَةِ", id: "Kallaa layumbadzanna fil-huthomah", cue: "كَلَّا لَيُنْبَذَنَّ فِي الْحُطَمَهْ", surah: "QS. Al-Humazah: 4" },
  { ar: "وَمَا أَدْرَاكَ مَا الْحُطَمَةُ", id: "Wamaa adrooka mal-huthomah", cue: "وَمَا أَدْرَاكَ مَا الْحُطَمَهْ", surah: "QS. Al-Humazah: 5" },
  { ar: "نَارُ اللَّهِ الْمُوقَدَةُ", id: "Naarulloohil-muuqodah", cue: "نَارُ اللَّهِ الْمُوقَدَهْ", surah: "QS. Al-Humazah: 6" },
  { ar: "الَّتِي تَطَّلِعُ عَلَى الْأَفْئِدَةِ", id: "Allatii tath-tholi'u 'alal-af-idah", cue: "الَّتِي تَطَّلِعُ عَلَى الْأَفْئِدَهْ", surah: "QS. Al-Humazah: 7" },
  { ar: "إِنَّهَا عَلَيْهِمْ مُؤْصَدَةٌ", id: "Innahaa 'alayhim mu'shodah", cue: "إِنَّهَا عَلَيْهِمْ مُؤْصَدَهْ", surah: "QS. Al-Humazah: 8" },
  { ar: "فِي عَمَدٍ مُمَدَّدَةٍ", id: "Fii 'amadim-mumaddadah", cue: "فِي عَمَدٍ مُمَدَّدَهْ", surah: "QS. Al-Humazah: 9" },

  // Al-'Asr
  { ar: "وَالْعَصْرِ", id: "Wal-'ashr", cue: "وَالْعَصْرْ", surah: "QS. Al-'Asr: 1" },
  { ar: "إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ", id: "Innal-insaana lafii khusr", cue: "إِنَّ الْإِنْسَانَ لَفِي خُسْرْ", surah: "QS. Al-'Asr: 2" },
  { ar: "إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ", id: "Illal-ladziina aamanuu wa'amilush-shoolihaat", cue: "إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتْ", surah: "QS. Al-'Asr: 3" },
  { ar: "وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ", id: "Watawaashow bil-haqqi watawaashow bish-shobr", cue: "وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرْ", surah: "QS. Al-'Asr: 3" },

  // At-Takatsur
  { ar: "أَلْهَاكُمُ التَّكَاثُرُ", id: "Alhaakumut-takaatsur", cue: "أَلْهَاكُمُ التَّكَاثُرْ", surah: "QS. At-Takatsur: 1" },
  { ar: "حَتَّىٰ زُرْتُمُ الْمَقَابِرَ", id: "Hattaa zurtumul-maqoobir", cue: "حَتَّى زُرْتُمُ الْمَقَابِرْ", surah: "QS. At-Takatsur: 2" },
  { ar: "كَلَّا سَوْفَ تَعْلَمُونَ", id: "Kallaa sawfa ta'lamuun", cue: "كَلَّا سَوْفَ تَعْلَمُونْ", surah: "QS. At-Takatsur: 3" },
  { ar: "ثُمَّ كَلَّا سَوْفَ تَعْلَمُونَ", id: "Tsumma kallaa sawfa ta'lamuun", cue: "ثُمَّ كَلَّا سَوْفَ تَعْلَمُونْ", surah: "QS. At-Takatsur: 4" },
  { ar: "كَلَّا لَوْ تَعْلَمُونَ عِلْمَ الْيَقِينِ", id: "Kallaa law ta'lamuuna 'ilmal-yaqiin", cue: "كَلَّا لَوْ تَعْلَمُونَ عِلْمَ الْيَقِينْ", surah: "QS. At-Takatsur: 5" },
  { ar: "لَتَرَوُنَّ الْجَحِيمَ", id: "Latarowunnal-jahiim", cue: "لَتَرَوُنَّ الْجَحِيمْ", surah: "QS. At-Takatsur: 6" },
  { ar: "ثُمَّ لَتَرَوُنَّهَا عَيْنَ الْيَقِينِ", id: "Tsumma latarowunnahaa 'aynal-yaqiin", cue: "ثُمَّ لَتَرَوُنَّهَا عَيْنَ الْيَقِينْ", surah: "QS. At-Takatsur: 7" },
  { ar: "ثُمَّ لَتُسْأَلُنَّ يَوْمَئِذٍ عَنِ النَّعِيمِ", id: "Tsumma latus-alunna yawma-idzin 'anin-na'iim", cue: "ثُمَّ لَتُسْأَلُنَّ يَوْمَئِذٍ عَنِ النَّعِيمْ", surah: "QS. At-Takatsur: 8" },

  // Al-Qari'ah
  { ar: "الْقَارِعَةُ", id: "Al-qoori'ah", cue: "الْقَارِعَهْ", surah: "QS. Al-Qari'ah: 1" },
  { ar: "مَا الْقَارِعَةُ", id: "Mal-qoori'ah", cue: "مَا الْقَارِعَهْ", surah: "QS. Al-Qari'ah: 2" },
  { ar: "وَمَا أَدْرَاكَ مَا الْقَارِعَةُ", id: "Wamaa adrooka mal-qoori'ah", cue: "وَمَا أَدْرَاكَ مَا الْقَارِعَهْ", surah: "QS. Al-Qari'ah: 3" },
  { ar: "يَوْمَ يَكُونُ النَّاسُ كَالْفَرَاشِ الْمَبْثُوثِ", id: "Yawma yakuunun-naasu kal-faroosyil-mabtsuuts", cue: "يَوْمَ يَكُونُ النَّاسُ كَالْفَرَاشِ الْمَبْثُوثْ", surah: "QS. Al-Qari'ah: 4" },
  { ar: "وَتَكُونُ الْجِبَالُ كَالْعِهْنِ الْمَنْفُوشِ", id: "Watakuunul-jibaalu kal-'ihnil-manfuusy", cue: "وَتَكُونُ الْجِبَالُ كَالْعِهْنِ الْمَنْفُوشْ", surah: "QS. Al-Qari'ah: 5" },
  { ar: "فَأَمَّا مَنْ ثَقُلَتْ مَوَازِينُهُ", id: "Fa-ammaa man tsaqulat mawaaziinuh", cue: "فَأَمَّا مَنْ ثَقُلَتْ مَوَازِينُهْ", surah: "QS. Al-Qari'ah: 6" },
  { ar: "فَهُوَ فِي عِيشَةٍ رَاضِيَةٍ", id: "Fahuwa fii 'iisyatir-roodhiyah", cue: "فَهُوَ فِي عِيشَةٍ رَاضِيَهْ", surah: "QS. Al-Qari'ah: 7" },
  { ar: "وَأَمَّا مَنْ خَفَّتْ مَوَازِينُهُ", id: "Wa-ammaa man khoffat mawaaziinuh", cue: "وَأَمَّا مَنْ خَفَّتْ مَوَازِينُهْ", surah: "QS. Al-Qari'ah: 8" },
  { ar: "فَأُمُّهُ هَاوِيَةٌ", id: "Fa-ummuhuu haawiyah", cue: "فَأُمُّهُ هَاوِيَهْ", surah: "QS. Al-Qari'ah: 9" },
  { ar: "نَارٌ حَامِيَةٌ", id: "Naarun haamiyah", cue: "نَارٌ حَامِيَهْ", surah: "QS. Al-Qari'ah: 11" },

  // Al-'Adiyat
  { ar: "وَالْعَادِيَاتِ ضَبْحًا", id: "Wal-'aadiyaati dhobhaa", cue: "وَالْعَادِيَاتِ ضَبْحَا", surah: "QS. Al-'Adiyat: 1" },
  { ar: "فَالْمُورِيَاتِ قَدْحًا", id: "Fal-muuriyaati qodhaa", cue: "فَالْمُورِيَاتِ قَدْحَا", surah: "QS. Al-'Adiyat: 2" },
  { ar: "فَالْمُغِيرَاتِ صُبْحًا", id: "Fal-mughiirooti shubhaa", cue: "فَالْمُغِيرَاتِ صُبْحَا", surah: "QS. Al-'Adiyat: 3" },
  { ar: "فَأَثَرْنَ بِهِ نَقْعًا", id: "Fa-atsarna bihii naq'aa", cue: "فَأَثَرْنَ بِهِ نَقْعَا", surah: "QS. Al-'Adiyat: 4" },
  { ar: "فَوَسَطْنَ بِهِ جَمْعًا", id: "Fawasathna bihii jam'aa", cue: "فَوَسَطْنَ بِهِ جَمْعَا", surah: "QS. Al-'Adiyat: 5" },
  { ar: "إِنَّ الْإِنْسَانَ لِرَبِّهِ لَكَنُودٌ", id: "Innal-insaana lirobbihii lakanuud", cue: "إِنَّ الْإِنْسَانَ لِرَبِّهِ لَكَنُودْ", surah: "QS. Al-'Adiyat: 6" },
  { ar: "وَإِنَّهُ عَلَىٰ ذَٰلِكَ لَشَهِيدٌ", id: "Wa-innahuu 'alaa dzaalika lasyahiid", cue: "وَإِنَّهُ عَلَى ذَلِكَ لَشَهِيدْ", surah: "QS. Al-'Adiyat: 7" },
  { ar: "وَإِنَّهُ لِحُبِّ الْخَيْرِ لَشَدِيدٌ", id: "Wa-innahuu lihubbil-khoyri lasyadiid", cue: "وَإِنَّهُ لِحُبِّ الْخَيْرِ لَشَدِيدْ", surah: "QS. Al-'Adiyat: 8" },

  // Az-Zalzalah
  { ar: "إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا", id: "Idzaa zulzilatil-ardhu zilzaalahaa", cue: "إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا", surah: "QS. Az-Zalzalah: 1" },
  { ar: "وَأَخْرَجَتِ الْأَرْضُ أَثْقَالَهَا", id: "Wa-akhrojatil-ardhu atsqoolahaa", cue: "وَأَخْرَجَتِ الْأَرْضُ أَثْقَالَهَا", surah: "QS. Az-Zalzalah: 2" },
  { ar: "وَقَالَ الْإِنْسَانُ مَا لَهَا", id: "Waqoolal-insaanu maa lahaa", cue: "وَقَالَ الْإِنْسَانُ مَا لَهَا", surah: "QS. Az-Zalzalah: 3" },
  { ar: "يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا", id: "Yawma-idzin tuhadditsu akhbaarohaa", cue: "يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا", surah: "QS. Az-Zalzalah: 4" },
  { ar: "بِأَنَّ رَبَّكَ أَوْحَىٰ لَهَا", id: "Bi-anna robbaka awhaa lahaa", cue: "بِأَنَّ رَبَّكَ أَوْحَى لَهَا", surah: "QS. Az-Zalzalah: 5" },
  { ar: "فَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ", id: "Famay-ya'mal mitsqoola dzarrotin khoyroy-yaroh", cue: "فَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهْ", surah: "QS. Az-Zalzalah: 7" },
  { ar: "وَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ", id: "Wamay-ya'mal mitsqoola dzarrotin syarroy-yaroh", cue: "وَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهْ", surah: "QS. Az-Zalzalah: 8" },

  // Al-Qadr
  { ar: "إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ", id: "Innaa anzalnaahu fii laylatil-qodr", cue: "إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةِ الْقَدْرْ", surah: "QS. Al-Qadr: 1" },
  { ar: "وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ", id: "Wamaa adrooka maa laylatul-qodr", cue: "وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرْ", surah: "QS. Al-Qadr: 2" },
  { ar: "لَيْلَةُ الْقَدْرِ خَيْرٌ مِنْ أَلْفِ شَهْرٍ", id: "Laylatul-qodri khoyrum-min alfi syahr", cue: "لَيْلَةُ الْقَدْرِ خَيْرٌ مِنْ أَلْفِ شَهْرْ", surah: "QS. Al-Qadr: 3" },
  { ar: "سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ", id: "Salaamun hiya hattaa mathla'il-fajr", cue: "سَلَامٌ هِيَ حَتَّى مَطْلَعِ الْفَجْرْ", surah: "QS. Al-Qadr: 5" },

  // Al-'Alaq
  { ar: "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ", id: "Iqro' bismi robbikal-ladzii kholaq", cue: "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقْ", surah: "QS. Al-'Alaq: 1" },
  { ar: "خَلَقَ الْإِنْسَانَ مِنْ عَلَقٍ", id: "Kholaqol-insaana min 'alaq", cue: "خَلَقَ الْإِنْسَانَ مِنْ عَلَقْ", surah: "QS. Al-'Alaq: 2" },
  { ar: "اقْرَأْ وَرَبُّكَ الْأَكْرَمُ", id: "Iqro' warobbukal-akrom", cue: "اقْرَأْ وَرَبُّكَ الْأَكْرَمْ", surah: "QS. Al-'Alaq: 3" },
  { ar: "الَّذِي عَلَّمَ بِالْقَلَمِ", id: "Alladzii 'allama bil-qolam", cue: "الَّذِي عَلَّمَ بِالْقَلَمْ", surah: "QS. Al-'Alaq: 4" },
  { ar: "عَلَّمَ الْإِنْسَانَ مَا لَمْ يَعْلَمْ", id: "Allamal-insaana maa lam ya'lam", cue: "عَلَّمَ الْإِنْسَانَ مَا لَمْ يَعْلَمْ", surah: "QS. Al-'Alaq: 5" },

  // At-Tin
  { ar: "وَالتِّينِ وَالزَّيْتُونِ", id: "Wat-tiini waz-zaytuun", cue: "وَالتِّينِ وَالزَّيْتُونْ", surah: "QS. At-Tin: 1" },
  { ar: "وَطُورِ سِينِينَ", id: "Wathuuri siiniin", cue: "وَطُورِ سِينِينْ", surah: "QS. At-Tin: 2" },
  { ar: "وَهَٰذَا الْبَلَدِ الْأَمِينِ", id: "Wahaadzal-baladil-amiin", cue: "وَهَذَا الْبَلَدِ الْأَمِينْ", surah: "QS. At-Tin: 3" },
  { ar: "لَقَدْ خَلَقْنَا الْإِنْسَانَ فِي أَحْسَنِ تَقْوِيمٍ", id: "Laqod kholaqnal-insaana fii ahsani taqwiim", cue: "لَقَدْ خَلَقْنَا الْإِنْسَانَ فِي أَحْسَنِ تَقْوِيمْ", surah: "QS. At-Tin: 4" },
  { ar: "ثُمَّ رَدَدْنَاهُ أَسْفَلَ سَافِلِينَ", id: "Tsumma rodadnaahu asfala saafiliin", cue: "ثُمَّ رَدَدْنَاهُ أَسْفَلَ سَافِلِينْ", surah: "QS. At-Tin: 5" },
  { ar: "فَلَهُمْ أَجْرٌ غَيْرُ مَمْنُونٍ", id: "Falahum ajrun ghoyru mamnuun", cue: "فَلَهُمْ أَجْرٌ غَيْرُ مَمْنُونْ", surah: "QS. At-Tin: 6" },
  { ar: "فَمَا يُكَذِّبُكَ بَعْدُ بِالدِّينِ", id: "Famaa yukadz-dzibuka ba'du bid-diin", cue: "فَمَا يُكَذِّبُكَ بَعْدُ بِالدِّينْ", surah: "QS. At-Tin: 7" },
  { ar: "أَلَيْسَ اللَّهُ بِأَحْكَمِ الْحَاكِمِينَ", id: "Alaysalloohu bi-ahkamil-haakimiin", cue: "أَلَيْسَ اللَّهُ بِأَحْكَمِ الْحَاكِمِينْ", surah: "QS. At-Tin: 8" },

  // Al-Insyirah
  { ar: "أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ", id: "Alam nasyroh laka shodrok", cue: "أَلَمْ نَشْرَحْ لَكَ صَدْرَكْ", surah: "QS. Al-Insyirah: 1" },
  { ar: "وَوَضَعْنَا عَنْكَ وِزْرَكَ", id: "Wawadho'naa 'anka wizrok", cue: "وَوَضَعْنَا عَنْكَ وِزْرَكْ", surah: "QS. Al-Insyirah: 2" },
  { ar: "الَّذِي أَنْقَضَ ظَهْرَكَ", id: "Alladzii anqodho zhohrok", cue: "الَّذِي أَنْقَضَ ظَهْرَكْ", surah: "QS. Al-Insyirah: 3" },
  { ar: "وَرَفَعْنَا لَكَ ذِكْرَكَ", id: "Warofa'naa laka dzikrok", cue: "وَرَفَعْنَا لَكَ ذِكْرَكْ", surah: "QS. Al-Insyirah: 4" },
  { ar: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا", id: "Fa-inna ma'al-'usri yusroo", cue: "فَإِنَّ مَعَ الْعُسْرِ يُسْرَا", surah: "QS. Al-Insyirah: 5" },
  { ar: "إِنَّ مَعَ الْعُسْرِ يُسْرًا", id: "Inna ma'al-'usri yusroo", cue: "إِنَّ مَعَ الْعُسْرِ يُسْرَا", surah: "QS. Al-Insyirah: 6" },
  { ar: "فَإِذَا فَرَغْتَ فَانْصَبْ", id: "Fa-idzaa faroghta fanshob", cue: "فَإِذَا فَرَغْتَ فَانْصَبْ", surah: "QS. Al-Insyirah: 7" },
  { ar: "وَإِلَىٰ رَبِّكَ فَارْغَبْ", id: "Wa ilaa robbika farghob", cue: "وَإِلَى رَبِّكَ فَارْغَبْ", surah: "QS. Al-Insyirah: 8" },

  // Ad-Dhuha
  { ar: "وَالضُّحَىٰ", id: "Wadh-dhuhaa", cue: "وَالضُّحَى", surah: "QS. Ad-Dhuha: 1" },
  { ar: "وَاللَّيْلِ إِذَا سَجَىٰ", id: "Wal-layli idzaa sajaa", cue: "وَاللَّيْلِ إِذَا سَجَى", surah: "QS. Ad-Dhuha: 2" },
  { ar: "مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ", id: "Maa wadda'aka robbuka wamaa qolaa", cue: "مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَى", surah: "QS. Ad-Dhuha: 3" },
  { ar: "وَلَلْآخِرَةُ خَيْرٌ لَكَ مِنَ الْأُولَىٰ", id: "Walal-aakhirotu khoyrul-laka minal-uulaa", cue: "وَلَلْآخِرَةُ خَيْرٌ لَكَ مِنَ الْأُولَى", surah: "QS. Ad-Dhuha: 4" },
  { ar: "وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ", id: "Walasawfa yu'thiika robbuka fatardhoo", cue: "وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَى", surah: "QS. Ad-Dhuha: 5" },
  { ar: "أَلَمْ يَجِدْكَ يَتِيمًا فَآوَىٰ", id: "Alam yajidka yatiiman fa-aawaa", cue: "أَلَمْ يَجِدْكَ يَتِيمًا فَآوَى", surah: "QS. Ad-Dhuha: 6" },
  { ar: "وَوَجَدَكَ ضَالًّا فَهَدَىٰ", id: "Wawajadaka dhoollan fahadaa", cue: "وَوَجَدَكَ ضَالًّا فَهَدَى", surah: "QS. Ad-Dhuha: 7" },
  { ar: "وَوَجَدَكَ عَائِلًا فَأَغْنَىٰ", id: "Wawajadaka 'aa-ilan fa-aghnaa", cue: "وَوَجَدَكَ عَائِلًا فَأَغْنَى", surah: "QS. Ad-Dhuha: 8" },
  { ar: "فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ", id: "Fa-ammal-yatiima falaa taqhar", cue: "فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ", surah: "QS. Ad-Dhuha: 9" },
  { ar: "وَأَمَّا السَّائِلَ فَلَا تَنْهَرْ", id: "Wa-ammas-saa-ila falaa tanhar", cue: "وَأَمَّا السَّائِلَ فَلَا تَنْهَرْ", surah: "QS. Ad-Dhuha: 10" },
  { ar: "وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ", id: "Wa-ammaa bini'mati robbika fahaddits", cue: "وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ", surah: "QS. Ad-Dhuha: 11" },

  // Al-Lail
  { ar: "وَاللَّيْلِ إِذَا يَغْشَىٰ", id: "Wal-layli idzaa yaghsyaa", cue: "وَاللَّيْلِ إِذَا يَغْشَى", surah: "QS. Al-Lail: 1" },
  { ar: "وَالنَّهَارِ إِذَا تَجَلَّىٰ", id: "Wan-nahaari idzaa tajallaa", cue: "وَالنَّهَارِ إِذَا تَجَلَّى", surah: "QS. Al-Lail: 2" },
  { ar: "إِنَّ سَعْيَكُمْ لَشَتَّىٰ", id: "Inna sa'yakum lasyattaa", cue: "إِنَّ سَعْيَكُمْ لَشَتَّى", surah: "QS. Al-Lail: 4" },
  { ar: "فَأَمَّا مَنْ أَعْطَىٰ وَاتَّقَىٰ", id: "Fa-ammaa man a'thoo wattaqoo", cue: "فَأَمَّا مَنْ أَعْطَى وَاتَّقَى", surah: "QS. Al-Lail: 5" },
  { ar: "وَصَدَّقَ بِالْحُسْنَىٰ", id: "Washoddaqo bil-husnaa", cue: "وَصَدَّقَ بِالْحُسْنَى", surah: "QS. Al-Lail: 6" },
  { ar: "فَسَنُيَسِّرُهُ لِلْيُسْرَىٰ", id: "Fasanuyassiruhuu lil-yusroo", cue: "فَسَنُيَسِّرُهُ لِلْيُسْرَى", surah: "QS. Al-Lail: 7" },
  { ar: "وَإِنَّ لَنَا لَلْآخِرَةَ وَالْأُولَىٰ", id: "Wa-inna lanaa lal-aakhirota wal-uulaa", cue: "وَإِنَّ لَنَا لَلْآخِرَةَ وَالْأُولَى", surah: "QS. Al-Lail: 13" },

  // Asy-Syams
  { ar: "وَالشَّمْسِ وَضُحَاهَا", id: "Wasy-syamsi wadhuhaahaa", cue: "وَالشَّمْسِ وَضُحَاهَا", surah: "QS. Asy-Syams: 1" },
  { ar: "وَالْقَمَرِ إِذَا تَلَاهَا", id: "Wal-qomari idzaa talaahaa", cue: "وَالْقَمَرِ إِذَا تَلَاهَا", surah: "QS. Asy-Syams: 2" },
  { ar: "وَالنَّهَارِ إِذَا جَلَّاهَا", id: "Wan-nahaari idzaa jallaahaa", cue: "وَالنَّهَارِ إِذَا جَلَّاهَا", surah: "QS. Asy-Syams: 3" },
  { ar: "وَاللَّيْلِ إِذَا يَغْشَاهَا", id: "Wal-layli idzaa yaghsyaahaa", cue: "وَاللَّيْلِ إِذَا يَغْشَاهَا", surah: "QS. Asy-Syams: 4" },
  { ar: "وَالسَّمَاءِ وَمَا بَنَاهَا", id: "Was-samaa-i wamaa banaahaa", cue: "وَالسَّمَاءِ وَمَا بَنَاهَا", surah: "QS. Asy-Syams: 5" },
  { ar: "وَالْأَرْضِ وَمَا طَحَاهَا", id: "Wal-ardhi wamaa thohaahaa", cue: "وَالْأَرْضِ وَمَا طَحَاهَا", surah: "QS. Asy-Syams: 6" },
  { ar: "وَنَفْسٍ وَمَا سَوَّاهَا", id: "Wanafsiw-wamaa sawwaahaa", cue: "وَنَفْسٍ وَمَا سَوَّاهَا", surah: "QS. Asy-Syams: 7" },
  { ar: "قَدْ أَفْلَحَ مَنْ زَكَّاهَا", id: "Qod aflaha man zakkaahaa", cue: "قَدْ أَفْلَحَ مَنْ زَكَّاهَا", surah: "QS. Asy-Syams: 9" },
  { ar: "وَقَدْ خَابَ مَنْ دَسَّاهَا", id: "Waqod khooba man dassaahaa", cue: "وَقَدْ خَابَ مَنْ دَسَّاهَا", surah: "QS. Asy-Syams: 10" },

  // Al-A'la
  { ar: "سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى", id: "Sabbihisma robbikal-a'laa", cue: "سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى", surah: "QS. Al-A'la: 1" },
  { ar: "الَّذِي خَلَقَ فَسَوَّىٰ", id: "Alladzii kholaqo fasawwaa", cue: "الَّذِي خَلَقَ فَسَوَّى", surah: "QS. Al-A'la: 2" },
  { ar: "وَالَّذِي قَدَّرَ فَهَدَىٰ", id: "Walladzii qoddaro fahadaa", cue: "وَالَّذِي قَدَّرَ فَهَدَى", surah: "QS. Al-A'la: 3" },
  { ar: "وَالَّذِي أَخْرَجَ الْمَرْعَىٰ", id: "Walladzii akhrojal-mar'aa", cue: "وَالَّذِي أَخْرَجَ الْمَرْعَى", surah: "QS. Al-A'la: 4" },
  { ar: "سَنُقْرِئُكَ فَلَا تَنْسَىٰ", id: "Sanuqri-uka falaa tansaa", cue: "سَنُقْرِئُكَ فَلَا تَنْسَى", surah: "QS. Al-A'la: 6" },
  { ar: "وَنُيَسِّرُكَ لِلْيُسْرَىٰ", id: "Wanuyassiruka lil-yusroo", cue: "وَنُيَسِّرُكَ لِلْيُسْرَى", surah: "QS. Al-A'la: 8" },
  { ar: "فَذَكِّرْ إِنْ نَفَعَتِ الذِّكْرَىٰ", id: "Fadzakkir in nafa'atidz-dzikroo", cue: "فَذَكِّرْ إِنْ نَفَعَتِ الذِّكْرَى", surah: "QS. Al-A'la: 9" },
  { ar: "سَيَذَّكَّرُ مَنْ يَخْشَىٰ", id: "Sayadz-dzakkaru may-yakhsyaa", cue: "سَيَذَّكَّرُ مَنْ يَخْشَى", surah: "QS. Al-A'la: 10" },
  { ar: "قَدْ أَفْلَحَ مَنْ تَزَكَّىٰ", id: "Qod aflaha man tazakkaa", cue: "قَدْ أَفْلَحَ مَنْ تَزَكَّى", surah: "QS. Al-A'la: 14" },
  { ar: "وَذَكَرَ اسْمَ رَبِّهِ فَصَلَّىٰ", id: "Wadzakaro isma robbihii fashollaa", cue: "وَذَكَرَ اسْمَ رَبِّهِ فَصَلَّى", surah: "QS. Al-A'la: 15" },
  { ar: "بَلْ تُؤْثِرُونَ الْحَيَاةَ الدُّنْيَا", id: "Bal tu'tsiruunal-hayaatad-dunyaa", cue: "بَلْ تُؤْثِرُونَ الْحَيَاةَ الدُّنْيَا", surah: "QS. Al-A'la: 16" },
  { ar: "وَالْآخِرَةُ خَيْرٌ وَأَبْقَىٰ", id: "Wal-aakhirotu khoyruw-wa abqoo", cue: "وَالْآخِرَةُ خَيْرٌ وَأَبْقَى", surah: "QS. Al-A'la: 17" },
  { ar: "صُحُفِ إِبْرَاهِيمَ وَمُوسَىٰ", id: "Shuhufi ibroohiima wamuusaa", cue: "صُحُفِ إِبْرَاهِيمَ وَمُوسَى", surah: "QS. Al-A'la: 19" },

  // Ath-Thariq, Al-Ghasyiyah, Al-Fajr, Al-Balad, An-Naba', Yasin, Ar-Rahman, Al-Mulk, Doa Al-Qur'an
  { ar: "وَالسَّمَاءِ وَالطَّارِقِ", id: "Was-samaa-i wath-thooriq", cue: "وَالسَّمَاءِ وَالطَّارِقْ", surah: "QS. Ath-Thariq: 1" },
  { ar: "وَمَا أَدْرَاكَ مَا الطَّارِقُ", id: "Wamaa adrooka math-thooriq", cue: "وَمَا أَدْرَاكَ مَا الطَّارِقْ", surah: "QS. Ath-Thariq: 2" },
  { ar: "النَّجْمُ الثَّاقِبُ", id: "An-najmuts-tsaaqib", cue: "النَّجْمُ الثَّاقِبْ", surah: "QS. Ath-Thariq: 3" },
  { ar: "إِنْ كُلُّ نَفْسٍ لَمَّا عَلَيْهَا حَافِظٌ", id: "In kullu nafsil-lammaa 'alayhaa haafizh", cue: "إِنْ كُلُّ نَفْسٍ لَمَّا عَلَيْهَا حَافِظْ", surah: "QS. Ath-Thariq: 4" },
  { ar: "إِنَّهُ عَلَىٰ رَجْعِهِ لَقَادِرٌ", id: "Innahuu 'alaa roj'ihii laqoodir", cue: "إِنَّهُ عَلَى رَجْعِهِ لَقَادِرْ", surah: "QS. Ath-Thariq: 8" },
  { ar: "إِنَّهُ لَقَوْلٌ فَصْلٌ", id: "Innahuu laqowlun fashl", cue: "إِنَّهُ لَقَوْلٌ فَصْلْ", surah: "QS. Ath-Thariq: 13" },
  { ar: "وَمَا هُوَ بِالْهَزْلِ", id: "Wamaa huwa bil-hazl", cue: "وَمَا هُوَ بِالْهَزْلْ", surah: "QS. Ath-Thariq: 14" },
  { ar: "هَلْ أَتَاكَ حَدِيثُ الْغَاشِيَةِ", id: "Hal ataaka hadiitsul-ghoosyiyah", cue: "هَلْ أَتَاكَ حَدِيثُ الْغَاشِيَهْ", surah: "QS. Al-Ghasyiyah: 1" },
  { ar: "وُجُوهٌ يَوْمَئِذٍ نَاعِمَةٌ", id: "Wujuuhuy-yawma-idzin naa'imah", cue: "وُجُوهٌ يَوْمَئِذٍ نَاعِمَهْ", surah: "QS. Al-Ghasyiyah: 8" },
  { ar: "لِسَعْيِهَا رَاضِيَةٌ", id: "Lisa'yihaa roodhiyah", cue: "لِسَعْيِهَا رَاضِيَهْ", surah: "QS. Al-Ghasyiyah: 9" },
  { ar: "فِي جَنَّةٍ عَالِيَةٍ", id: "Fii jannatin 'aaliyah", cue: "فِي جَنَّةٍ عَالِيَهْ", surah: "QS. Al-Ghasyiyah: 10" },
  { ar: "فِيهَا عَيْنٌ جَارِيَةٌ", id: "Fiihaa 'aynun jaariyah", cue: "فِيهَا عَيْنٌ جَارِيَهْ", surah: "QS. Al-Ghasyiyah: 12" },
  { ar: "فِيهَا سُرُرٌ مَرْفُوعَةٌ", id: "Fiihaa sururum-marfuu'ah", cue: "فِيهَا سُرُرٌ مَرْفُوعَهْ", surah: "QS. Al-Ghasyiyah: 13" },
  { ar: "وَأَكْوَابٌ مَوْضُوعَةٌ", id: "Wa-akwaabum-mawdhuu'ah", cue: "وَأَكْوَابٌ مَوْضُوعَهْ", surah: "QS. Al-Ghasyiyah: 14" },
  { ar: "أَفَلَا يَنْظُرُونَ إِلَى الْإِبِلِ كَيْفَ خُلِقَتْ", id: "Afalaa yanzhuruuna ilal-ibili kayfa khuliqot", cue: "أَفَلَا يَنْظُرُونَ إِلَى الْإِبِلِ كَيْفَ خُلِقَتْ", surah: "QS. Al-Ghasyiyah: 17" },
  { ar: "وَإِلَى السَّمَاءِ كَيْفَ رُفِعَتْ", id: "Wa-ilas-samaa-i kayfa rufi'at", cue: "وَإِلَى السَّمَاءِ كَيْفَ رُفِعَتْ", surah: "QS. Al-Ghasyiyah: 18" },
  { ar: "وَإِلَى الْجِبَالِ كَيْفَ نُصِبَتْ", id: "Wa-ilal-jibaali kayfa nushibat", cue: "وَإِلَى الْجِبَالِ كَيْفَ نُصِبَتْ", surah: "QS. Al-Ghasyiyah: 19" },
  { ar: "وَإِلَى الْأَرْضِ كَيْفَ سُطِحَتْ", id: "Wa-ilal-ardhi kayfa suthihat", cue: "وَإِلَى الْأَرْضِ كَيْفَ سُطِحَتْ", surah: "QS. Al-Ghasyiyah: 20" },
  { ar: "وَالْفَجْرِ", id: "Wal-fajr", cue: "وَالْفَجْرْ", surah: "QS. Al-Fajr: 1" },
  { ar: "وَلَيَالٍ عَشْرٍ", id: "Walayaalin 'asyr", cue: "وَلَيَالٍ عَشْرْ", surah: "QS. Al-Fajr: 2" },
  { ar: "وَالشَّفْعِ وَالْوَتْرِ", id: "Wasy-syaf'i wal-watr", cue: "وَالشَّفْعِ وَالْوَتْرْ", surah: "QS. Al-Fajr: 3" },
  { ar: "يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّةُ", id: "Yaa ayyatuhan-nafsul-muthma-innah", cue: "يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّهْ", surah: "QS. Al-Fajr: 27" },
  { ar: "ارْجِعِي إِلَىٰ رَبِّكِ رَاضِيَةً مَرْضِيَّةً", id: "Irji'ii ilaa robbiki roodhiyatam-mardhiyyah", cue: "ارْجِعِي إِلَى رَبِّكِ رَاضِيَةً مَرْضِيَّهْ", surah: "QS. Al-Fajr: 28" },
  { ar: "فَادْخُلِي فِي عِبَادِي", id: "Fadkhulii fii 'ibaadii", cue: "فَادْخُلِي فِي عِبَادِي", surah: "QS. Al-Fajr: 29" },
  { ar: "وَادْخُلِي جَنَّتِي", id: "Wadkhulii jannatii", cue: "وَادْخُلِي جَنَّتِي", surah: "QS. Al-Fajr: 30" },
  { ar: "لَا أُقْسِمُ بِهَٰذَا الْبَلَدِ", id: "Laa uqsimu bihaadzal-balad", cue: "لَا أُقْسِمُ بِهَذَا الْبَلَدْ", surah: "QS. Al-Balad: 1" },
  { ar: "وَهَدَيْنَاهُ النَّجْدَيْنِ", id: "Wahadaynaahun-najdayn", cue: "وَهَدَيْنَاهُ النَّجْدَيْنْ", surah: "QS. Al-Balad: 10" },
  { ar: "عَمَّ يَتَسَاءَلُونَ", id: "'Amma yatasaa-aluun", cue: "عَمَّ يَتَسَاءَلُونْ", surah: "QS. An-Naba': 1" },
  { ar: "عَنِ النَّبَإِ الْعَظِيمِ", id: "'Anin-naba-il-'azhiim", cue: "عَنِ النَّبَإِ الْعَظِيمْ", surah: "QS. An-Naba': 2" },
  { ar: "وَخَلَقْنَاكُمْ أَزْوَاجًا", id: "Wakholaqnaakum azwaajaa", cue: "وَخَلَقْنَاكُمْ أَزْوَاجَا", surah: "QS. An-Naba': 8" },
  { ar: "وَجَعَلْنَا نَوْمَكُمْ سُبَاتًا", id: "Waja'alnaa nawmakum subaataa", cue: "وَجَعَلْنَا نَوْمَكُمْ سُبَاتَا", surah: "QS. An-Naba': 9" },
  { ar: "وَجَعَلْنَا اللَّيْلَ لِبَاسًا", id: "Waja'alnal-layla libaasaa", cue: "وَجَعَلْنَا اللَّيْلَ لِبَاسَا", surah: "QS. An-Naba': 10" },
  { ar: "وَجَعَلْنَا النَّهَارَ مَعَاشًا", id: "Waja'alnan-nahaaro ma'aasyaa", cue: "وَجَعَلْنَا النَّهَارَ مَعَاشَا", surah: "QS. An-Naba': 11" },
  { ar: "وَجَعَلْنَا سِرَاجًا وَهَّاجًا", id: "Waja'alnaa siroojaw-wahhaajaa", cue: "وَجَعَلْنَا سِرَاجًا وَهَّاجَا", surah: "QS. An-Naba': 13" },
  { ar: "إِنَّ يَوْمَ الْفَصْلِ كَانَ مِيقَاتًا", id: "Inna yawmal-fashli kaana miiqootaa", cue: "إِنَّ يَوْمَ الْفَصْلِ كَانَ مِيقَاتَا", surah: "QS. An-Naba': 17" },
  { ar: "إِنَّ لِلْمُتَّقِينَ مَفَازًا", id: "Inna lil-muttaqiina mafaazaa", cue: "إِنَّ لِلْمُتَّقِينَ مَفَازَا", surah: "QS. An-Naba': 31" },
  { ar: "الرَّحْمَٰنُ عَلَّمَ الْقُرْآنَ", id: "Ar-rohmaanu 'allamal-qur-aan", cue: "الرَّحْمَنُ عَلَّمَ الْقُرْآنْ", surah: "QS. Ar-Rahman: 1-2" },
  { ar: "خَلَقَ الْإِنْسَانَ عَلَّمَهُ الْبَيَانَ", id: "Kholaqol-insaana 'allamahul-bayaan", cue: "خَلَقَ الْإِنْسَانَ عَلَّمَهُ الْبَيَانْ", surah: "QS. Ar-Rahman: 3-4" },
  { ar: "الشَّمْسُ وَالْقَمَرُ بِحُسْبَانٍ", id: "Asy-syamsu wal-qomaru bihusbaan", cue: "الشَّمْسُ وَالْقَمَرُ بِحُسْبَانْ", surah: "QS. Ar-Rahman: 5" },
  { ar: "وَالنَّجْمُ وَالشَّجَرُ يَسْجُدَانِ", id: "Wan-najmu wasy-syajaru yasjudaan", cue: "وَالنَّجْمُ وَالشَّجَرُ يَسْجُدَانْ", surah: "QS. Ar-Rahman: 6" },
  { ar: "فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ", id: "Fabi-ayyi aalaa-i robbikumaa tukadz-dzibaan", cue: "فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانْ", surah: "QS. Ar-Rahman: 13" },
  { ar: "كُلُّ مَنْ عَلَيْهَا فَانٍ", id: "Kullu man 'alayhaa faan", cue: "كُلُّ مَنْ عَلَيْهَا فَانْ", surah: "QS. Ar-Rahman: 26" },
  { ar: "هَلْ جَزَاءُ الْإِحْسَانِ إِلَّا الْإِحْسَانُ", id: "Hal jazaa-ul-ihsaani illal-ihsaan", cue: "هَلْ جَزَاءُ الْإِحْسَانِ إِلَّا الْإِحْسَانْ", surah: "QS. Ar-Rahman: 60" },
  { ar: "وَالْقُرْآنِ الْحَكِيمِ", id: "Wal-qur-aanil-hakiim", cue: "وَالْقُرْآنِ الْحَكِيمْ", surah: "QS. Yasin: 2" },
  { ar: "إِنَّكَ لَمِنَ الْمُرْسَلِينَ", id: "Innaka laminal-mursaliin", cue: "إِنَّكَ لَمِنَ الْمُرْسَلِينْ", surah: "QS. Yasin: 3" },
  { ar: "عَلَىٰ صِرَاطٍ مُسْتَقِيمٍ", id: "'Alaa shiroothim-mustaqiim", cue: "عَلَى صِرَاطٍ مُسْتَقِيمْ", surah: "QS. Yasin: 4" },
  { ar: "تَنْزِيلَ الْعَزِيزِ الرَّحِيمِ", id: "Tanziilal-'aziizir-rohiim", cue: "تَنْزِيلَ الْعَزِيزِ الرَّحِيمْ", surah: "QS. Yasin: 5" },
  { ar: "سَلَامٌ قَوْلًا مِنْ رَبٍّ رَحِيمٍ", id: "Salaamun qowlam-mir-robbir-rohiim", cue: "سَلَامٌ قَوْلًا مِنْ رَبٍّ رَحِيمْ", surah: "QS. Yasin: 58" },
  { ar: "تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ", id: "Tabaarokal-ladzii biyadihil-mulk", cue: "تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكْ", surah: "QS. Al-Mulk: 1" },
  { ar: "وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ", id: "Wahuwa 'alaa kulli syay-in qodiir", cue: "وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرْ", surah: "QS. Al-Mulk: 1" },
  { ar: "وَهُوَ الْعَزِيزُ الْغَفُورُ", id: "Wahuwal-'aziizul-ghofuur", cue: "وَهُوَ الْعَزِيزُ الْغَفُورْ", surah: "QS. Al-Mulk: 2" },
  { ar: "رَبِّ اشْرَحْ لِي صَدْرِي", id: "Robbisy-roh lii shodrii", cue: "رَبِّ اشْرَحْ لِي صَدْرِي", surah: "QS. Thaha: 25" },
  { ar: "وَيَسِّرْ لِي أَمْرِي", id: "Wayassir lii amrii", cue: "وَيَسِّرْ لِي أَمْرِي", surah: "QS. Thaha: 26" },
  { ar: "وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي", id: "Wahlul 'uqdatam-mil-lisaanii", cue: "وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي", surah: "QS. Thaha: 27" },
  { ar: "يَفْقَهُوا قَوْلِي", id: "Yafqohuu qowlii", cue: "يَفْقَهُوا قَوْلِي", surah: "QS. Thaha: 28" },
  { ar: "وَقُلْ رَبِّ زِدْنِي عِلْمًا", id: "Waqur-robbi zidnii 'ilmaa", cue: "وَقُلْ رَبِّ زِدْنِي عِلْمَا", surah: "QS. Thaha: 114" },
  { ar: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ", id: "Alloohu laa ilaaha illaa huwal-hayyul-qoyyuum", cue: "اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومْ", surah: "QS. Al-Baqarah: 255" },
  { ar: "لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ", id: "Laa ta'khudzuhuu sinatuw-walaa nawm", cue: "لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمْ", surah: "QS. Al-Baqarah: 255" },
  { ar: "وَهُوَ الْعَلِيُّ الْعَظِيمُ", id: "Wahuwal-'aliyyul-'azhiim", cue: "وَهُوَ الْعَلِيُّ الْعَظِيمْ", surah: "QS. Al-Baqarah: 255" },
  { ar: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً", id: "Robbanaa aatinaa fid-dunyaa hasanah", cue: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَهْ", surah: "QS. Al-Baqarah: 201" },
  { ar: "وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ", id: "Wafil-aakhiroti hasanataw-waqinaa 'adzaaban-naar", cue: "وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارْ", surah: "QS. Al-Baqarah: 201" },
  { ar: "سَمِعْنَا وَأَطَعْنَا غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ", id: "Sami'naa wa-atho'naa ghufroonaka robbanaa wa-ilaykal-mashiir", cue: "سَمِعْنَا وَأَطَعْنَا غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرْ", surah: "QS. Al-Baqarah: 285" },
  { ar: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا", id: "Laa yukallifulloohu nafsan illaa wus'ahaa", cue: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا", surah: "QS. Al-Baqarah: 286" },
  { ar: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ", id: "Hasbunalloohu wani'mal-wakiil", cue: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلْ", surah: "QS. Ali 'Imran: 173" },
  { ar: "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ", id: "Innallooha ma'ash-shoobiriin", cue: "إِنَّ اللَّهَ مَعَ الصَّابِرِينْ", surah: "QS. Al-Baqarah: 153" },
  { ar: "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي", id: "Fadzkuruunii adzkurkum wasykuruu lii", cue: "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي", surah: "QS. Al-Baqarah: 152" },
  { ar: "وَلَسَوْفَ يَرْضَىٰ", id: "Walasawfa yardhoo", cue: "وَلَسَوْفَ يَرْضَى", surah: "QS. Al-Lail: 21" },
  { ar: "إِنَّ إِلَىٰ رَبِّكَ الرُّجْعَىٰ", id: "Inna ilaa robbikar-ruj'aa", cue: "إِنَّ إِلَى رَبِّكَ الرُّجْعَى", surah: "QS. Al-'Alaq: 8" },
  { ar: "وَاسْجُدْ وَاقْتَرِبْ", id: "Wasjud waqtarib", cue: "وَاسْجُدْ وَاقْتَرِبْ", surah: "QS. Al-'Alaq: 19" },
  { ar: "بَلْ هُوَ قُرْآنٌ مَجِيدٌ", id: "Bal huwa qur-aanum-majiid", cue: "بَلْ هُوَ قُرْآنٌ مَجِيدْ", surah: "QS. Al-Buruj: 21" },
  { ar: "فِي لَوْحٍ مَحْفُوظٍ", id: "Fii lawhim-mahfuuzh", cue: "فِي لَوْحٍ مَحْفُوظْ", surah: "QS. Al-Buruj: 22" },
  { ar: "إِنَّ بَطْشَ رَبِّكَ لَشَدِيدٌ", id: "Inna bathsya robbika lasyadiid", cue: "إِنَّ بَطْشَ رَبِّكَ لَشَدِيدْ", surah: "QS. Al-Buruj: 12" },
  { ar: "وَهُوَ الْغَفُورُ الْوَدُودُ", id: "Wahuwal-ghofuurul-waduud", cue: "وَهُوَ الْغَفُورُ الْوَدُودْ", surah: "QS. Al-Buruj: 14" },
  { ar: "إِنَّ الْأَبْرَارَ لَفِي نَعِيمٍ", id: "Innal-abrooro lafii na'iim", cue: "إِنَّ الْأَبْرَارَ لَفِي نَعِيمْ", surah: "QS. Al-Infithar: 13" },
  { ar: "فَأَيْنَ تَذْهَبُونَ", id: "Fa-ayna tadzhabuun", cue: "فَأَيْنَ تَذْهَبُونْ", surah: "QS. At-Takwir: 26" },
  { ar: "إِنْ هُوَ إِلَّا ذِكْرٌ لِلْعَالَمِينَ", id: "In huwa illaa dzikrul-lil-'aalamiin", cue: "إِنْ هُوَ إِلَّا ذِكْرٌ لِلْعَالَمِينْ", surah: "QS. At-Takwir: 27" }
];

// Master generator function that builds all 6 volumes, each with 3 stages of 150 unique questions = 2,700 unique items
export function generateFullIqroData(): IqroVolume[] {
  globalSeenArabic.clear();

  // IQRO 1: 3 stages
  const iqro1Stages: Stage[] = [
    // Stage 1.1: Alif to Kho (7 letters)
    {
      ...iqro1Data.stages[0],
      stageNumber: 1,
      questions: buildStageQuestions(1, 1, iqro1Data.stages[0].questions, (emit) => {
        const L = H_FATHAH.slice(0, 7);
        for (const l of L) emit(l.ar, l.id, `Huruf tunggal '${l.id}' berharakat fathah.`, makeSeparatedAudioCue([l]));
        for (let i = 0; i < L.length; i++) {
          for (let j = 0; j < L.length; j++) {
            emit(`${L[i].ar} - ${L[j].ar}`, `${L[i].id} - ${L[j].id}`, `Dua huruf terpisah: dibaca '${L[i].id} - ${L[j].id}'.`, makeSeparatedAudioCue([L[i], L[j]]));
          }
        }
        for (let i = 0; i < L.length; i++) {
          for (let j = 0; j < L.length; j++) {
            for (let k = 0; k < L.length; k++) {
              emit(`${L[i].ar} - ${L[j].ar} - ${L[k].ar}`, `${L[i].id} - ${L[j].id} - ${L[k].id}`, `Tiga huruf berturut-turut: '${L[i].id} - ${L[j].id} - ${L[k].id}'.`, makeSeparatedAudioCue([L[i], L[j], L[k]]));
            }
          }
        }
      })
    },
    // Stage 1.2: Dal to Ghoin (12 letters)
    {
      ...iqro1Data.stages[1],
      stageNumber: 2,
      questions: buildStageQuestions(1, 2, iqro1Data.stages[1].questions, (emit) => {
        const L = H_FATHAH.slice(7, 19);
        for (const l of L) emit(l.ar, l.id, `Huruf tunggal '${l.id}' berharakat fathah.`, makeSeparatedAudioCue([l]));
        for (let i = 0; i < L.length; i++) {
          for (let j = 0; j < L.length; j++) {
            emit(`${L[i].ar} - ${L[j].ar}`, `${L[i].id} - ${L[j].id}`, `Dua huruf terpisah: '${L[i].id} - ${L[j].id}'.`, makeSeparatedAudioCue([L[i], L[j]]));
          }
        }
        for (let i = 0; i < L.length; i++) {
          for (let j = 0; j < L.length; j++) {
            for (let k = 0; k < L.length; k++) {
              emit(`${L[i].ar} - ${L[j].ar} - ${L[k].ar}`, `${L[i].id} - ${L[j].id} - ${L[k].id}`, `Tiga huruf: '${L[i].id} - ${L[j].id} - ${L[k].id}'.`, makeSeparatedAudioCue([L[i], L[j], L[k]]));
            }
          }
        }
      })
    },
    // Stage 1.3: Fa to Ya (9 letters) & Campuran
    {
      ...iqro1Data.stages[2],
      stageNumber: 3,
      questions: buildStageQuestions(1, 3, iqro1Data.stages[2].questions, (emit) => {
        const L = H_FATHAH.slice(19);
        for (const l of L) {
          const label = l.ar === 'هَ' ? 'Ha (Besar)' : l.id;
          const exp = l.ar === 'هَ'
            ? `Huruf Ha besar (keluar dari pangkal tenggorokan dada): 'Ha'.`
            : `Huruf tunggal '${l.id}' berharakat fathah.`;
          emit(l.ar, label, exp, makeSeparatedAudioCue([l]));
        }
        for (let i = 0; i < L.length; i++) {
          for (let j = 0; j < L.length; j++) {
            emit(`${L[i].ar} - ${L[j].ar}`, `${L[i].id} - ${L[j].id}`, `Dua huruf: '${L[i].id} - ${L[j].id}'.`, makeSeparatedAudioCue([L[i], L[j]]));
          }
        }
        for (let i = 0; i < L.length; i++) {
          for (let j = 0; j < H_FATHAH.length; j++) {
            for (let k = 0; k < L.length; k++) {
              emit(`${L[i].ar} - ${H_FATHAH[j].ar} - ${L[k].ar}`, `${L[i].id} - ${H_FATHAH[j].id} - ${L[k].id}`, `Gabungan huruf hijaiyah: '${L[i].id} - ${H_FATHAH[j].id} - ${L[k].id}'.`, makeSeparatedAudioCue([L[i], H_FATHAH[j], L[k]]));
            }
          }
        }
      })
    }
  ];

  // IQRO 2: 3 stages
  const iqro2Stages: Stage[] = [
    // Stage 2.1: 2-letter connected words
    {
      ...iqro2Data.stages[0],
      stageNumber: 1,
      questions: buildStageQuestions(2, 1, iqro2Data.stages[0].questions, (emit) => {
        for (let i = 0; i < CONNECTED_BASE.length; i++) {
          for (let j = 0; j < CONNECTED_BASE.length; j++) {
            const ar = `${CONNECTED_BASE[i].ar}\u064E${CONNECTED_BASE[j].ar}\u064E`;
            const id = `${CONNECTED_BASE[i].id} - ${CONNECTED_BASE[j].id}`;
            emit(ar, id, `Bentuk dua huruf bersambung: '${id}'.`);
          }
        }
      })
    },
    // Stage 2.2: 3-letter connected words
    {
      ...iqro2Data.stages[1],
      stageNumber: 2,
      questions: buildStageQuestions(2, 2, iqro2Data.stages[1].questions, (emit) => {
        for (let i = 0; i < CONNECTED_BASE.length; i++) {
          for (let j = 0; j < CONNECTED_BASE.length; j++) {
            for (let k = 0; k < CONNECTED_BASE.length; k++) {
              const ar = `${CONNECTED_BASE[i].ar}\u064E${CONNECTED_BASE[j].ar}\u064E${CONNECTED_BASE[k].ar}\u064E`;
              const id = `${CONNECTED_BASE[i].id} - ${CONNECTED_BASE[j].id} - ${CONNECTED_BASE[k].id}`;
              emit(ar, id, `Kata tiga huruf bersambung: '${id}'.`);
            }
          }
        }
      })
    },
    // Stage 2.3: Mad Asli (Panjang 2 Harakat)
    {
      ...iqro2Data.stages[2],
      stageNumber: 3,
      questions: buildStageQuestions(2, 3, iqro2Data.stages[2].questions, (emit) => {
        for (let i = 0; i < CONNECTED_BASE.length; i++) {
          const madI = toMadFathah(CONNECTED_BASE[i].id);
          emit(`${CONNECTED_BASE[i].ar}\u064E\u0627`, `${madI} (Panjang 2 Harakat)`, `Fathah diikuti Alif dibaca panjang 2 ketukan: '${madI}'.`);
          for (let j = 0; j < CONNECTED_BASE.length; j++) {
            const ar = `${CONNECTED_BASE[i].ar}\u064E\u0627${CONNECTED_BASE[j].ar}\u064E`;
            const id = `${madI} - ${CONNECTED_BASE[j].id}`;
            emit(ar, id, `Mad Thabi'i: '${madI}' panjang 2 harakat, '${CONNECTED_BASE[j].id}' pendek.`);
          }
        }
      })
    }
  ];

  // IQRO 3: 3 stages
  const iqro3Stages: Stage[] = [
    // Stage 3.1: Kasrah (-i)
    {
      ...iqro3Data.stages[0],
      stageNumber: 1,
      questions: buildStageQuestions(3, 1, iqro3Data.stages[0].questions, (emit) => {
        for (const l of H_KASRAH) emit(l.ar, l.id, `Huruf berharakat kasrah dibaca '${l.id}'.`, makeKasrahAudioCue([l]));
        for (let i = 0; i < H_KASRAH.length; i++) {
          for (let j = 0; j < H_KASRAH.length; j++) {
            emit(`${H_KASRAH[i].ar} - ${H_KASRAH[j].ar}`, `${H_KASRAH[i].id} - ${H_KASRAH[j].id}`, `Dua huruf kasrah: '${H_KASRAH[i].id} - ${H_KASRAH[j].id}'.`, makeKasrahAudioCue([H_KASRAH[i], H_KASRAH[j]]));
          }
        }
        for (let i = 0; i < CONNECTED_BASE.length; i++) {
          for (let j = 0; j < CONNECTED_BASE.length; j++) {
            for (let k = 0; k < CONNECTED_BASE.length; k++) {
              const ar = `${CONNECTED_BASE[i].ar}\u064E${CONNECTED_BASE[j].ar}\u0650${CONNECTED_BASE[k].ar}\u064E`;
              const id = `${CONNECTED_BASE[i].id} - ${toKasrah(CONNECTED_BASE[j].id)} - ${CONNECTED_BASE[k].id}`;
              emit(ar, id, `Kata dengan kasrah di tengah: '${id}'.`);
            }
          }
        }
      })
    },
    // Stage 3.2: Dhammah (-u)
    {
      ...iqro3Data.stages[1],
      stageNumber: 2,
      questions: buildStageQuestions(3, 2, iqro3Data.stages[1].questions, (emit) => {
        for (const l of H_DHAMMAH) emit(l.ar, l.id, `Huruf berharakat dhammah dibaca '${l.id}'.`, makeDhammahAudioCue([l]));
        for (let i = 0; i < H_DHAMMAH.length; i++) {
          for (let j = 0; j < H_DHAMMAH.length; j++) {
            emit(`${H_DHAMMAH[i].ar} - ${H_DHAMMAH[j].ar}`, `${H_DHAMMAH[i].id} - ${H_DHAMMAH[j].id}`, `Dua huruf dhammah: '${H_DHAMMAH[i].id} - ${H_DHAMMAH[j].id}'.`, makeDhammahAudioCue([H_DHAMMAH[i], H_DHAMMAH[j]]));
          }
        }
        for (let i = 0; i < CONNECTED_BASE.length; i++) {
          for (let j = 0; j < CONNECTED_BASE.length; j++) {
            for (let k = 0; k < CONNECTED_BASE.length; k++) {
              const ar = `${CONNECTED_BASE[i].ar}\u064F${CONNECTED_BASE[j].ar}\u064F${CONNECTED_BASE[k].ar}\u064F`;
              const id = `${toDhammah(CONNECTED_BASE[i].id)} - ${toDhammah(CONNECTED_BASE[j].id)} - ${toDhammah(CONNECTED_BASE[k].id)}`;
              emit(ar, id, `Ketiganya berharakat dhammah: '${id}'.`);
            }
          }
        }
      })
    },
    // Stage 3.3: Mad Kasrah & Mad Dhammah
    {
      ...iqro3Data.stages[2],
      stageNumber: 3,
      questions: buildStageQuestions(3, 3, iqro3Data.stages[2].questions, (emit) => {
        for (let i = 0; i < CONNECTED_BASE.length; i++) {
          const ar = `${CONNECTED_BASE[i].ar}\u0650\u064A\u0652`;
          const cue = `${CONNECTED_BASE[i].ar}\u0650\u064A`;
          const id = `${toKasrah(CONNECTED_BASE[i].id)}i (Mad Kasrah)`;
          emit(ar, id, `Mad Kasrah dengan Ya sukun dibaca panjang 2 harakat: '${id}'.`, cue);
        }
        for (let i = 0; i < CONNECTED_BASE.length; i++) {
          const ar = `${CONNECTED_BASE[i].ar}\u064F\u0648\u0652`;
          const cue = `${CONNECTED_BASE[i].ar}\u064F\u0648`;
          const id = `${toDhammah(CONNECTED_BASE[i].id)}u (Mad Dhammah)`;
          emit(ar, id, `Mad Dhammah dengan Wawu sukun dibaca panjang 2 harakat: '${id}'.`, cue);
        }
        for (let i = 0; i < CONNECTED_BASE.length; i++) {
          for (let j = 0; j < CONNECTED_BASE.length; j++) {
            const ar1 = `${CONNECTED_BASE[i].ar}\u0650\u064A\u0652${CONNECTED_BASE[j].ar}\u064F`;
            const cue1 = `${CONNECTED_BASE[i].ar}\u0650\u064A${CONNECTED_BASE[j].ar}\u064F`;
            const id1 = `${toKasrah(CONNECTED_BASE[i].id)}i - ${toDhammah(CONNECTED_BASE[j].id)}`;
            emit(ar1, id1, `Mad Kasrah diikuti huruf hidup: '${id1}'.`, cue1);

            const ar2 = `${CONNECTED_BASE[i].ar}\u064F\u0648\u0652${CONNECTED_BASE[j].ar}\u064F`;
            const cue2 = `${CONNECTED_BASE[i].ar}\u064F\u0648${CONNECTED_BASE[j].ar}\u064F`;
            const id2 = `${toDhammah(CONNECTED_BASE[i].id)}u - ${toDhammah(CONNECTED_BASE[j].id)}`;
            emit(ar2, id2, `Mad Dhammah diikuti huruf hidup: '${id2}'.`, cue2);
          }
        }
      })
    }
  ];

  // IQRO 4: 3 stages
  const iqro4Stages: Stage[] = [
    // Stage 4.1: Tanwin (-an, -in, -un)
    {
      ...iqro4Data.stages[0],
      stageNumber: 1,
      questions: buildStageQuestions(4, 1, iqro4Data.stages[0].questions, (emit) => {
        for (let i = 0; i < CONNECTED_BASE.length; i++) {
          const c = CONNECTED_BASE[i];
          emit(`${c.ar}\u064B`, toTanwinAn(c.id), `Tanwin fathatain: berbunyi '${toTanwinAn(c.id)}'.`, `${c.ar}\u064E\u0646\u0652`);
          emit(`${c.ar}\u064D`, toTanwinIn(c.id), `Tanwin kasratain: berbunyi '${toTanwinIn(c.id)}'.`, `${c.ar}\u0650\u0646\u0652`);
          emit(`${c.ar}\u064C`, toTanwinUn(c.id), `Tanwin dhammatain: berbunyi '${toTanwinUn(c.id)}'.`, `${c.ar}\u064F\u0646\u0652`);
        }
        for (let i = 0; i < CONNECTED_BASE.length; i++) {
          for (let j = 0; j < CONNECTED_BASE.length; j++) {
            const c1 = CONNECTED_BASE[i];
            const c2 = CONNECTED_BASE[j];
            const ar1 = `${c1.ar}\u064E${c2.ar}\u064B\u0627`;
            const id1 = `${c1.id} - ${toTanwinAn(c2.id)}`;
            emit(ar1, id1, `Fathah dan Fathatain: '${id1}'.`, `${c1.ar}\u064E${c2.ar}\u064E\u0646\u0652`);

            const ar2 = `${c1.ar}\u064E${c2.ar}\u064C`;
            const id2 = `${c1.id} - ${toTanwinUn(c2.id)}`;
            emit(ar2, id2, `Fathah dan Dhammatain: '${id2}'.`, `${c1.ar}\u064E${c2.ar}\u064F\u0646\u0652`);

            const ar3 = `${c1.ar}\u064E${c2.ar}\u064D`;
            const id3 = `${c1.id} - ${toTanwinIn(c2.id)}`;
            emit(ar3, id3, `Fathah dan Kasratain: '${id3}'.`, `${c1.ar}\u064E${c2.ar}\u0650\u0646\u0652`);
          }
        }
      })
    },
    // Stage 4.2: Sukun & Qalqalah
    {
      ...iqro4Data.stages[1],
      stageNumber: 2,
      questions: buildStageQuestions(4, 2, iqro4Data.stages[1].questions, (emit) => {
        for (let i = 0; i < CONNECTED_BASE.length; i++) {
          const ar = `\u0627\u064E${CONNECTED_BASE[i].ar}\u0652`;
          const cue = `\u0623\u064E${CONNECTED_BASE[i].ar}\u0652`;
          const id = `${toSukun(CONNECTED_BASE[i].id)} (Sukun)`;
          emit(ar, id, `Huruf berharakat sukun dimatikan: '${id}'.`, cue);
        }
        for (let i = 0; i < CONNECTED_BASE.length; i++) {
          for (let j = 0; j < CONNECTED_BASE.length; j++) {
            const ar = `\u064A\u064E${CONNECTED_BASE[i].ar}\u0652${CONNECTED_BASE[j].ar}\u064F`;
            const id = `Ya${getLetterRoot(CONNECTED_BASE[i].id).toLowerCase()} - ${toDhammah(CONNECTED_BASE[j].id)}`;
            emit(ar, id, `Kata dengan huruf sukun: '${id}'.`);
          }
        }
      })
    },
    // Stage 4.3: Campuran Sukun & Tanwin
    {
      ...iqro4Data.stages[2],
      stageNumber: 3,
      questions: buildStageQuestions(4, 3, iqro4Data.stages[2].questions, (emit) => {
        for (let i = 0; i < CONNECTED_BASE.length; i++) {
          for (let j = 0; j < CONNECTED_BASE.length; j++) {
            const c1 = CONNECTED_BASE[i];
            const c2 = CONNECTED_BASE[j];
            const root2 = getLetterRoot(c2.id).toLowerCase();

            const ar1 = `${c1.ar}\u064E${c2.ar}\u0652\u062A\u064C`;
            const id1 = `${c1.id}${root2} - Tun`;
            emit(ar1, id1, `Campuran sukun dan dhammatain: '${id1}'.`, `${c1.ar}\u064E${c2.ar}\u0652\u062A\u064F\u0646\u0652`);

            const ar2 = `${c1.ar}\u064E${c2.ar}\u0652\u062F\u064B\u0627`;
            const id2 = `${c1.id}${root2} - Dan`;
            emit(ar2, id2, `Campuran sukun dan fathatain: '${id2}'.`, `${c1.ar}\u064E${c2.ar}\u0652\u062F\u064E\u0646\u0652`);

            const ar3 = `${c1.ar}\u064E${c2.ar}\u0652\u0646\u064D`;
            const id3 = `${c1.id}${root2} - Nin`;
            emit(ar3, id3, `Campuran sukun dan kasratain: '${id3}'.`, `${c1.ar}\u064E${c2.ar}\u0652\u0646\u0650\u0646\u0652`);
          }
        }
      })
    }
  ];

  // IQRO 5: 3 stages
  const iqro5Stages: Stage[] = [
    // Stage 5.1: Tasydid / Syaddah
    {
      ...iqro5Data.stages[0],
      stageNumber: 1,
      questions: buildStageQuestions(5, 1, iqro5Data.stages[0].questions, (emit) => {
        for (let i = 0; i < CONNECTED_BASE.length; i++) {
          for (let j = 0; j < CONNECTED_BASE.length; j++) {
            const c1 = CONNECTED_BASE[i];
            const c2 = CONNECTED_BASE[j];
            const gemRoot = getLetterRoot(c2.id).toLowerCase();

            const ar1 = `${c1.ar}\u064E${c2.ar}\u0651\u064E\u0627`;
            const id1 = `${c1.id}${gemRoot} - ${toMadFathah(c2.id)}`;
            emit(ar1, id1, `Tasydid ditekan dobel lalu dipanjangkan 2 harakat: '${id1}'.`);

            const ar2 = `${c1.ar}\u064E${c2.ar}\u0651\u064E\u0645\u064E`;
            const id2 = `${c1.id}${gemRoot} - ${c2.id} - Ma`;
            emit(ar2, id2, `Tasydid di tengah kata ditekan mantap: '${id2}'.`);

            const ar3 = `${c1.ar}\u064E${c2.ar}\u0651\u064E\u0631\u064E`;
            const id3 = `${c1.id}${gemRoot} - ${c2.id} - Ro`;
            emit(ar3, id3, `Tasydid di tengah kata dibaca dobel: '${id3}'.`);
          }
        }
      })
    },
    // Stage 5.2: Alif Lam Qamariyah & Syamsiyah (100% Authentic Tajwid)
    {
      ...iqro5Data.stages[1],
      stageNumber: 2,
      questions: buildStageQuestions(5, 2, iqro5Data.stages[1].questions, (emit) => {
        const maxPairs = Math.max(QAMARIYAH_LETTERS.length, SYAMSIYAH_LETTERS.length);
        for (let j = 0; j < CONNECTED_BASE.length; j++) {
          const c2 = CONNECTED_BASE[j];
          for (let i = 0; i < maxPairs; i++) {
            if (i < QAMARIYAH_LETTERS.length) {
              const qL = QAMARIYAH_LETTERS[i];
              const arQ = `\u0627\u064E\u0644\u0652${qL.ar}\u064E${c2.ar}\u064F`;
              const cueQ = `\u0623\u064E\u0644\u0652${qL.ar}\u064E${c2.ar}\u064F`;
              const idQ = `Al - ${qL.id}${toDhammah(c2.id).toLowerCase()} (Qamariyah)`;
              emit(arQ, idQ, `Alif Lam Qamariyah bertemu huruf '${qL.ar}': Lam sukun dibaca jelas '${idQ}'.`, cueQ);
            }
            if (i < SYAMSIYAH_LETTERS.length) {
              const sL = SYAMSIYAH_LETTERS[i];
              const sRoot = getLetterRoot(sL.id).toLowerCase();
              const arS = `\u0627\u064E\u0644${sL.ar}\u0651\u064E${c2.ar}\u064F`;
              const cueS = `\u0623\u064E\u0644${sL.ar}\u0651\u064E${c2.ar}\u064F`;
              const idS = `A${sRoot} - ${sL.id}${toDhammah(c2.id).toLowerCase()} (Syamsiyah)`;
              emit(arS, idS, `Alif Lam Syamsiyah bertemu huruf '${sL.ar}': Lam melebur menjadi '${idS}'.`, cueS);
            }
          }
        }
      })
    },
    // Stage 5.3: Cara Berhenti (Waqaf)
    {
      ...iqro5Data.stages[2],
      stageNumber: 3,
      questions: buildStageQuestions(5, 3, iqro5Data.stages[2].questions, (emit) => {
        for (let i = 0; i < CONNECTED_BASE.length; i++) {
          for (let j = 0; j < CONNECTED_BASE.length; j++) {
            const c1 = CONNECTED_BASE[i];
            const c2 = CONNECTED_BASE[j];
            const ar1 = `${c1.ar}\u064E${c2.ar}\u064D (Waqaf)`;
            const cue1 = `${c1.ar}\u064E${c2.ar}\u0652`;
            const id1 = `${c1.id}${getLetterRoot(c2.id).toLowerCase()} (Sukun Waqaf)`;
            emit(ar1, id1, `Saat berhenti (waqaf), huruf terakhir disukunkan: '${id1}'.`, cue1);

            const ar2 = `${c1.ar}\u064E${c2.ar}\u064E\u0629\u064C (Waqaf)`;
            const cue2 = `${c1.ar}\u064E${c2.ar}\u064E\u0647\u0652`;
            const id2 = `${c1.id}${c2.id.toLowerCase()}h (Ta Marbuthah jadi Ha)`;
            emit(ar2, id2, `Ta Marbuthah saat waqaf berubah bunyi menjadi Ha sukun: '${id2}'.`, cue2);
          }
        }
      })
    }
  ];

  // IQRO 6: 3 stages
  const iqro6Stages: Stage[] = [
    // Stage 6.1: Idzhar & Ikhfa (100% Authentic Tajwid)
    {
      ...iqro6Data.stages[0],
      stageNumber: 1,
      questions: buildStageQuestions(6, 1, iqro6Data.stages[0].questions, (emit) => {
        for (let j = 0; j < CONNECTED_BASE.length; j++) {
          const c2 = CONNECTED_BASE[j];
          const mad2 = toMadFathah(c2.id).toLowerCase();

          // Idzhar Halqi (6 huruf tenggorokan: dibaca jelas tanpa dengung)
          for (const h of IDZHAR_LETTERS) {
            const ar1 = `\u0645\u0650\u0646\u0652 ${h.ar}\u064E${c2.ar}\u064E\u0627`;
            const id1 = `Min ${h.id}${mad2} (Idzhar)`;
            emit(ar1, id1, `Idzhar Halqi: Nun sukun bertemu '${h.ar}' dibaca jelas tanpa dengung.`);

            const ar2 = `\u0645\u064E\u0646\u0652 ${h.ar}\u064E${c2.ar}\u064E\u0627`;
            const id2 = `Man ${h.id}${mad2} (Idzhar)`;
            emit(ar2, id2, `Idzhar Halqi: Nun sukun bertemu '${h.ar}' dibaca jelas '${id2}'.`);
          }

          // Ikhfa Haqiqi (15 huruf: dibaca samar mendengung 2 harakat)
          for (const k of IKHFA_LETTERS) {
            const arK = `\u0645\u0650\u0646\u0652 ${k.ar}\u064E${c2.ar}\u064E\u0627`;
            const idK = `Ming ${k.id}${mad2} (Ikhfa)`;
            emit(arK, idK, `Ikhfa Haqiqi: Nun sukun bertemu '${k.ar}' dibaca samar mendengung 2 harakat.`);
          }
        }
      })
    },
    // Stage 6.2: Idgham & Iqlab (100% Authentic Tajwid)
    {
      ...iqro6Data.stages[1],
      stageNumber: 2,
      questions: buildStageQuestions(6, 2, iqro6Data.stages[1].questions, (emit) => {
        for (let j = 0; j < CONNECTED_BASE.length; j++) {
          const c2 = CONNECTED_BASE[j];
          const mad2 = toMadFathah(c2.id).toLowerCase();

          // Idgham Bighunnah (ي، ن، م، و)
          emit(
            `\u0645\u064E\u0646\u0652 \u064A\u0651\u064E${c2.ar}\u064E\u0627`,
            `May-ya${mad2} (Idgham Bighunnah)`,
            `Nun sukun bertemu Ya melebur disertai dengung 2 harakat.`,
            `\u0645\u064E\u064A\u0651\u064E${c2.ar}\u064E\u0627`
          );
          emit(
            `\u0645\u0650\u0646\u0652 \u0648\u0651\u064E${c2.ar}\u064E\u0627`,
            `Miw-wa${mad2} (Idgham Bighunnah)`,
            `Nun sukun bertemu Wawu melebur disertai dengung 2 harakat.`,
            `\u0645\u0650\u0648\u0651\u064E${c2.ar}\u064E\u0627`
          );
          emit(
            `\u0645\u0650\u0646\u0652 \u0645\u0651\u064E${c2.ar}\u064E\u0627`,
            `Mim-ma${mad2} (Idgham Bighunnah)`,
            `Nun sukun bertemu Mim melebur disertai dengung 2 harakat.`,
            `\u0645\u0650\u0645\u0651\u064E${c2.ar}\u064E\u0627`
          );
          emit(
            `\u0645\u0650\u0646\u0652 \u0646\u0651\u064E${c2.ar}\u064E\u0627`,
            `Min-na${mad2} (Idgham Bighunnah)`,
            `Nun sukun bertemu Nun melebur disertai dengung 2 harakat.`,
            `\u0645\u0650\u0646\u0651\u064E${c2.ar}\u064E\u0627`
          );

          // Idgham Bilaghunnah (ل، ر)
          emit(
            `\u0645\u0650\u0646\u0652 \u0631\u0651\u064E${c2.ar}\u064E\u0627`,
            `Mir-ro${mad2} (Idgham Bilaghunnah)`,
            `Nun sukun bertemu Ro melebur jelas tanpa dengung.`,
            `\u0645\u0650\u0631\u0651\u064E${c2.ar}\u064E\u0627`
          );
          emit(
            `\u0645\u0650\u0646\u0652 \u0644\u0651\u064E${c2.ar}\u064E\u0627`,
            `Mil-la${mad2} (Idgham Bilaghunnah)`,
            `Nun sukun bertemu Lam melebur jelas tanpa dengung.`,
            `\u0645\u0650\u0644\u0651\u064E${c2.ar}\u064E\u0627`
          );

          // Iqlab (ب)
          emit(
            `\u0645\u0650\u0646\u0652 \u0628\u064E${c2.ar}\u064E\u0627`,
            `Mim-ba${mad2} (Iqlab)`,
            `Nun sukun bertemu Ba berubah bunyi menjadi Mim berdengung.`,
            `\u0645\u0650\u0645\u0652\u0628\u064E${c2.ar}\u064E\u0627`
          );
          emit(
            `\u0645\u064E\u0646\u0652 \u0628\u064E${c2.ar}\u064E\u0627`,
            `Mam-ba${mad2} (Iqlab)`,
            `Nun sukun bertemu Ba dibaca Iqlab menjadi Mim berdengung.`,
            `\u0645\u064E\u0645\u0652\u0628\u064E${c2.ar}\u064E\u0627`
          );
        }
      })
    },
    // Stage 6.3: Potongan Ayat Al-Qur'an (100% Authentic Verses)
    {
      ...iqro6Data.stages[2],
      stageNumber: 3,
      questions: buildStageQuestions(6, 3, iqro6Data.stages[2].questions, (emit) => {
        for (const v of AUTHENTIC_QURAN_VERSES) {
          emit(v.ar, v.id, `${v.surah} - Dibaca tartil: '${v.id}'.`, v.cue);
        }
      })
    }
  ];

  return [
    { ...iqro1Data, stages: iqro1Stages },
    { ...iqro2Data, stages: iqro2Stages },
    { ...iqro3Data, stages: iqro3Stages },
    { ...iqro4Data, stages: iqro4Stages },
    { ...iqro5Data, stages: iqro5Stages },
    { ...iqro6Data, stages: iqro6Stages }
  ];
}
