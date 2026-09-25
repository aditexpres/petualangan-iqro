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

// Helper functions for transliterating Arabic letter sounds accurately
function getLetterRoot(id: string): string {
  if (id === "'A") return "'";
  return id.replace(/[ao]$/i, '');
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

// Map of individual fathah letters to their TTS-friendly extended form (with alif)
const FATHAH_AUDIO_MAP = new Map<string, string>();
H_FATHAH.forEach(l => {
  // Alif fathah is special - use hamza form
  if (l.ar === 'اَ') {
    FATHAH_AUDIO_MAP.set(l.ar, 'أَ');
  } else {
    // Add alif after fathah letter for clear pronunciation: بَ → بَا
    FATHAH_AUDIO_MAP.set(l.ar, l.ar + 'ا');
  }
});

// Generate proper TTS audio cue for separated Hijaiyah letters
// Converts "بَ - تَ" display text into "بَا ، تَا" for clear individual letter pronunciation
function makeSeparatedAudioCue(letters: { ar: string }[]): string {
  return letters
    .map(l => FATHAH_AUDIO_MAP.get(l.ar) || l.ar + 'ا')
    .join(' ، ');
}

// Same for kasrah letters - add ya after for clear pronunciation
function makeKasrahAudioCue(letters: { ar: string }[]): string {
  return letters
    .map(l => l.ar + 'ي')
    .join(' ، ');
}

// Same for dhammah letters - add waw after for clear pronunciation
function makeDhammahAudioCue(letters: { ar: string }[]): string {
  return letters
    .map(l => l.ar + 'و')
    .join(' ، ');
}

// Map of original base questions to their recorded offline audio IDs
// ONLY exact Arabic matches will be linked to an offline audio file!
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

// Generate 4 distinct, pedagogically sound multiple-choice options
function generateSmartOptions(_arabic: string, correct: string, pool: string[], rng: () => number): string[] {
  // 1. Single tanwin question (e.g. Bin, Ban, Bun, Tin, Tan, Tun...)
  const tanwinMatch = correct.match(/^([A-Z][a-z'A-Z]*?)(an|in|un|on)$/);
  if (tanwinMatch && !correct.includes(' - ') && !correct.includes(' ')) {
    const root = tanwinMatch[1];
    const ending = tanwinMatch[2];
    const isHeavy = ["Kh", "R", "Sh", "Dh", "Th", "Zh", "Gh", "Q"].includes(root);
    const an = isHeavy ? `${root}on` : `${root}an`;
    const inOpt = `${root}in`;
    const un = `${root}un`;
    const baseVowel = ending === 'in' ? `${root}i` : (ending === 'un' ? `${root}u` : (isHeavy ? `${root}o` : `${root}a`));

    const set = new Set([correct, an, inOpt, un, baseVowel]);
    const choices = Array.from(set);
    const distractors = choices.filter(c => c !== correct);
    const picked = distractors.slice(0, 3);
    const all = [correct, ...picked];
    return all.sort(() => rng() - 0.5);
  }

  // 2. Single kasrah question (e.g. Bi, Ti, Tsi, Ji, Hi, Khi, etc.)
  const kasrahMatch = correct.match(/^([A-Z][a-z'A-Z]*?)i$/);
  if (kasrahMatch && !correct.includes(' - ') && !correct.includes(' ') && !correct.includes('(')) {
    const root = kasrahMatch[1];
    const isHeavy = ["Kh", "R", "Sh", "Dh", "Th", "Zh", "Gh", "Q"].includes(root);
    const a = isHeavy ? `${root}o` : `${root}a`;
    const u = `${root}u`;
    const altRoot = root === 'B' ? 'T' : (root === 'T' ? 'B' : (root === 'J' ? 'H' : 'B'));
    const alt = `${altRoot}i`;
    const set = new Set([correct, a, u, alt]);
    return Array.from(set).sort(() => rng() - 0.5);
  }

  // 3. Single dhammah question (e.g. Bu, Tu, Tsu, Ju, Hu, Khu, etc.)
  const dhammahMatch = correct.match(/^([A-Z][a-z'A-Z]*?)u$/);
  if (dhammahMatch && !correct.includes(' - ') && !correct.includes(' ') && !correct.includes('(')) {
    const root = dhammahMatch[1];
    const isHeavy = ["Kh", "R", "Sh", "Dh", "Th", "Zh", "Gh", "Q"].includes(root);
    const a = isHeavy ? `${root}o` : `${root}a`;
    const i = `${root}i`;
    const altRoot = root === 'B' ? 'T' : (root === 'T' ? 'B' : (root === 'J' ? 'H' : 'B'));
    const alt = `${altRoot}u`;
    const set = new Set([correct, a, i, alt]);
    return Array.from(set).sort(() => rng() - 0.5);
  }

  // 4. Single sukun question (e.g. Ab, At, Ats, Aj, Ah...)
  const sukunMatch = correct.match(/^A([a-z'A-Z]+)\s*\(Sukun\)$/);
  if (sukunMatch) {
    const root = sukunMatch[1];
    const opt1 = `A${root}a`;
    const opt2 = `A${root}u`;
    const opt3 = `I${root}`;
    const set = new Set([correct, opt1, opt2, opt3]);
    return Array.from(set).sort(() => rng() - 0.5);
  }

  // 5. 2-part compound: "X - Y"
  if (correct.includes(' - ')) {
    const parts = correct.split(' - ');
    if (parts.length === 2) {
      const [p1, p2] = parts;
      const swapped = `${p2} - ${p1}`;
      const poolDiff2 = pool.filter(p => p.includes(' - ') && p !== correct && p.startsWith(p1));
      const poolDiff1 = pool.filter(p => p.includes(' - ') && p !== correct && p.endsWith(p2));
      const alt1 = poolDiff2.length > 0 ? poolDiff2[Math.floor(rng() * poolDiff2.length)] : null;
      const alt2 = poolDiff1.length > 0 ? poolDiff1[Math.floor(rng() * poolDiff1.length)] : null;
      const candidates = [swapped, alt1, alt2].filter(Boolean) as string[];
      const set = new Set<string>([correct]);
      for (const c of candidates) {
        if (set.size < 4 && c !== correct) set.add(c);
      }
      const otherPool = pool.filter(p => p && p.includes(' - ') && !set.has(p)).sort(() => rng() - 0.5);
      for (const o of otherPool) {
        if (set.size < 4) set.add(o);
      }
      if (set.size === 4) {
        return Array.from(set).sort(() => rng() - 0.5);
      }
    }
  }

  // General fallback: pick 3 distinct items from pool
  const distractors = Array.from(new Set(pool.filter(p => p && p !== correct))).sort(() => rng() - 0.5);
  const selected: string[] = [];
  for (const d of distractors) {
    if (selected.length >= 3) break;
    if (!selected.includes(d)) selected.push(d);
  }

  // Guarantee 4 distinct options
  const fallbackPool = ["A", "Ba", "Ta", "Tsa", "Ja", "Ha", "Kho", "Da", "Ro", "Sa", "Sho", "Ka", "La", "Ma"];
  let fIdx = 0;
  while (selected.length < 3) {
    const candidate = fallbackPool[fIdx % fallbackPool.length];
    if (candidate !== correct && !selected.includes(candidate)) {
      selected.push(candidate);
    }
    fIdx++;
  }

  const all = [correct, ...selected];
  return all.sort(() => rng() - 0.5);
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
      // ONLY set baseAudioId if there is a known exact recording for this exact arabic text!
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
    // Check if this generated word happens to have an exact recording in base audios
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
        for (const l of L) emit(l.ar, l.id, `Huruf tunggal '${l.id}' berharakat fathah.`, makeSeparatedAudioCue([l]));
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
          emit(`${CONNECTED_BASE[i].ar}\u064E\u0627`, `${CONNECTED_BASE[i].id}aa (Panjang 2 Harakat)`, `Fathah diikuti Alif dibaca panjang 2 ketukan.`);
          for (let j = 0; j < CONNECTED_BASE.length; j++) {
            const ar = `${CONNECTED_BASE[i].ar}\u064E\u0627${CONNECTED_BASE[j].ar}\u064E`;
            const id = `${CONNECTED_BASE[i].id}aa - ${CONNECTED_BASE[j].id}`;
            emit(ar, id, `Mad Thabi'i: '${CONNECTED_BASE[i].id}aa' panjang, '${CONNECTED_BASE[j].id}' pendek.`);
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
          const id = `${toKasrah(CONNECTED_BASE[i].id)}i (Mad Kasrah)`;
          emit(ar, id, `Mad Kasrah dengan Ya sukun dibaca panjang 2 harakat: '${id}'.`);
        }
        for (let i = 0; i < CONNECTED_BASE.length; i++) {
          const ar = `${CONNECTED_BASE[i].ar}\u064F\u0648\u0652`;
          const id = `${toDhammah(CONNECTED_BASE[i].id)}u (Mad Dhammah)`;
          emit(ar, id, `Mad Dhammah dengan Wawu sukun dibaca panjang 2 harakat: '${id}'.`);
        }
        for (let i = 0; i < CONNECTED_BASE.length; i++) {
          for (let j = 0; j < CONNECTED_BASE.length; j++) {
            const ar1 = `${CONNECTED_BASE[i].ar}\u0650\u064A\u0652${CONNECTED_BASE[j].ar}\u064F`;
            const id1 = `${toKasrah(CONNECTED_BASE[i].id)}i - ${toDhammah(CONNECTED_BASE[j].id)}`;
            emit(ar1, id1, `Mad Kasrah diikuti huruf hidup: '${id1}'.`);
            const ar2 = `${CONNECTED_BASE[i].ar}\u064F\u0648\u0652${CONNECTED_BASE[j].ar}\u064F`;
            const id2 = `${toDhammah(CONNECTED_BASE[i].id)}u - ${toDhammah(CONNECTED_BASE[j].id)}`;
            emit(ar2, id2, `Mad Dhammah diikuti huruf hidup: '${id2}'.`);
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
          emit(`${CONNECTED_BASE[i].ar}\u064B`, toTanwinAn(CONNECTED_BASE[i].id), `Tanwin fathatain: berbunyi '-an'.`);
          emit(`${CONNECTED_BASE[i].ar}\u064D`, toTanwinIn(CONNECTED_BASE[i].id), `Tanwin kasratain: berbunyi '-in'.`);
          emit(`${CONNECTED_BASE[i].ar}\u064C`, toTanwinUn(CONNECTED_BASE[i].id), `Tanwin dhammatain: berbunyi '-un'.`);
        }
        for (let i = 0; i < CONNECTED_BASE.length; i++) {
          for (let j = 0; j < CONNECTED_BASE.length; j++) {
            const ar1 = `${CONNECTED_BASE[i].ar}\u064E${CONNECTED_BASE[j].ar}\u064B\u0627`;
            const id1 = `${CONNECTED_BASE[i].id} - ${toTanwinAn(CONNECTED_BASE[j].id)}`;
            emit(ar1, id1, `Fathah dan Fathatain: '${id1}'.`);
            const ar2 = `${CONNECTED_BASE[i].ar}\u064E${CONNECTED_BASE[j].ar}\u064C`;
            const id2 = `${CONNECTED_BASE[i].id} - ${toTanwinUn(CONNECTED_BASE[j].id)}`;
            emit(ar2, id2, `Fathah dan Dhammatain: '${id2}'.`);
            const ar3 = `${CONNECTED_BASE[i].ar}\u064E${CONNECTED_BASE[j].ar}\u064D`;
            const id3 = `${CONNECTED_BASE[i].id} - ${toTanwinIn(CONNECTED_BASE[j].id)}`;
            emit(ar3, id3, `Fathah dan Kasratain: '${id3}'.`);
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
          const id = `${toSukun(CONNECTED_BASE[i].id)} (Sukun)`;
          emit(ar, id, `Huruf berharakat sukun dimatikan: '${id}'.`);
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
            const ar1 = `${CONNECTED_BASE[i].ar}\u064E${CONNECTED_BASE[j].ar}\u0652\u062A\u064C`;
            const id1 = `${CONNECTED_BASE[i].id}${getLetterRoot(CONNECTED_BASE[j].id).toLowerCase()} - Tun`;
            emit(ar1, id1, `Campuran sukun dan tanwin: '${id1}'.`);
            const ar2 = `${CONNECTED_BASE[i].ar}\u064E${CONNECTED_BASE[j].ar}\u0652\u062F\u064B\u0627`;
            const id2 = `${CONNECTED_BASE[i].id}${getLetterRoot(CONNECTED_BASE[j].id).toLowerCase()} - Dan`;
            emit(ar2, id2, `Campuran sukun dan fathatain: '${id2}'.`);
            const ar3 = `${CONNECTED_BASE[i].ar}\u064E${CONNECTED_BASE[j].ar}\u0652\u0646\u064D`;
            const id3 = `${CONNECTED_BASE[i].id}${getLetterRoot(CONNECTED_BASE[j].id).toLowerCase()} - Nin`;
            emit(ar3, id3, `Campuran sukun dan kasratain: '${id3}'.`);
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
            const ar1 = `${CONNECTED_BASE[i].ar}\u064E${CONNECTED_BASE[j].ar}\u0651\u064E`;
            const id1 = `${CONNECTED_BASE[i].id}${CONNECTED_BASE[j].id.toLowerCase()}`;
            emit(ar1, id1, `Huruf bertasydid ditekan dobel: '${id1}'.`);
            const ar2 = `${CONNECTED_BASE[i].ar}\u064E${CONNECTED_BASE[j].ar}\u0651\u064E\u0627`;
            const id2 = `${CONNECTED_BASE[i].id}${CONNECTED_BASE[j].id.toLowerCase()}aa`;
            emit(ar2, id2, `Tasydid dipanjangkan alif: '${id2}'.`);
            const ar3 = `${CONNECTED_BASE[i].ar}\u064E${CONNECTED_BASE[j].ar}\u0651\u064E\u0645\u064E`;
            const id3 = `${CONNECTED_BASE[i].id}${CONNECTED_BASE[j].id.toLowerCase()} - Ma`;
            emit(ar3, id3, `Tasydid di tengah kata: '${id3}'.`);
          }
        }
      })
    },
    // Stage 5.2: Alif Lam Qamariyah & Syamsiyah
    {
      ...iqro5Data.stages[1],
      stageNumber: 2,
      questions: buildStageQuestions(5, 2, iqro5Data.stages[1].questions, (emit) => {
        for (let i = 0; i < CONNECTED_BASE.length; i++) {
          for (let j = 0; j < CONNECTED_BASE.length; j++) {
            const arQ = `\u0627\u064E\u0644\u0652${CONNECTED_BASE[i].ar}\u064E${CONNECTED_BASE[j].ar}\u064F`;
            const idQ = `Al - ${CONNECTED_BASE[i].id}${toDhammah(CONNECTED_BASE[j].id).toLowerCase()} (Qamariyah)`;
            emit(arQ, idQ, `Alif Lam Qamariyah dibaca jelas: '${idQ}'.`);
            const arS = `\u0627\u064E\u0644${CONNECTED_BASE[i].ar}\u0651\u064E${CONNECTED_BASE[j].ar}\u064F`;
            const idS = `A${getLetterRoot(CONNECTED_BASE[i].id).toLowerCase()} - ${CONNECTED_BASE[i].id}${toDhammah(CONNECTED_BASE[j].id).toLowerCase()} (Syamsiyah)`;
            emit(arS, idS, `Alif Lam Syamsiyah melebur ke huruf berikutnya: '${idS}'.`);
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
            const ar1 = `${CONNECTED_BASE[i].ar}\u064E${CONNECTED_BASE[j].ar}\u064D (Waqaf)`;
            const id1 = `${CONNECTED_BASE[i].id}${getLetterRoot(CONNECTED_BASE[j].id).toLowerCase()} (Sukun Waqaf)`;
            emit(ar1, id1, `Saat berhenti (waqaf), huruf terakhir disukunkan.`);
            const ar2 = `${CONNECTED_BASE[i].ar}\u064E${CONNECTED_BASE[j].ar}\u064E\u0629\u064C (Waqaf)`;
            const id2 = `${CONNECTED_BASE[i].id}${CONNECTED_BASE[j].id}h (Ta Marbuthah jadi Ha)`;
            emit(ar2, id2, `Ta Marbuthah saat waqaf berubah bunyi menjadi Ha sukun.`);
          }
        }
      })
    }
  ];

  // IQRO 6: 3 stages
  const iqro6Stages: Stage[] = [
    // Stage 6.1: Idzhar & Ikhfa
    {
      ...iqro6Data.stages[0],
      stageNumber: 1,
      questions: buildStageQuestions(6, 1, iqro6Data.stages[0].questions, (emit) => {
        for (let i = 0; i < CONNECTED_BASE.length; i++) {
          for (let j = 0; j < CONNECTED_BASE.length; j++) {
            const ar1 = `\u0645\u0650\u0646\u0652 ${CONNECTED_BASE[i].ar}\u064E${CONNECTED_BASE[j].ar}\u064D`;
            const id1 = `Min ${CONNECTED_BASE[i].id}${toTanwinIn(CONNECTED_BASE[j].id).toLowerCase()}`;
            emit(ar1, id1, `Nun sukun bertemu huruf hijaiyah: '${id1}'.`);
            const ar2 = `\u0645\u064E\u0646\u0652 ${CONNECTED_BASE[i].ar}\u064E${CONNECTED_BASE[j].ar}\u064E`;
            const id2 = `Man ${CONNECTED_BASE[i].id}${CONNECTED_BASE[j].id.toLowerCase()}`;
            emit(ar2, id2, `Hukum tajwid nun sukun: '${id2}'.`);
            const ar3 = `\u0639\u064E\u0646\u0652 ${CONNECTED_BASE[i].ar}\u064E${CONNECTED_BASE[j].ar}\u064D`;
            const id3 = `'An ${CONNECTED_BASE[i].id}${toTanwinIn(CONNECTED_BASE[j].id).toLowerCase()}`;
            emit(ar3, id3, `Nun mati berangkai kata: '${id3}'.`);
          }
        }
      })
    },
    // Stage 6.2: Idgham & Iqlab
    {
      ...iqro6Data.stages[1],
      stageNumber: 2,
      questions: buildStageQuestions(6, 2, iqro6Data.stages[1].questions, (emit) => {
        for (let i = 0; i < CONNECTED_BASE.length; i++) {
          for (let j = 0; j < CONNECTED_BASE.length; j++) {
            const ar1 = `\u0645\u064E\u0646\u0652 ${CONNECTED_BASE[i].ar}\u0651\u064E${CONNECTED_BASE[j].ar}\u0652`;
            const id1 = `May-${CONNECTED_BASE[i].id.toLowerCase()}a${getLetterRoot(CONNECTED_BASE[j].id).toLowerCase()} (Idgham)`;
            emit(ar1, id1, `Meleburkan bunyi ke huruf berikutnya: '${id1}'.`);
            const ar2 = `\u0645\u0650\u0646\u0652 ${CONNECTED_BASE[i].ar}\u0651\u064E${CONNECTED_BASE[j].ar}\u064D`;
            const id2 = `Mir-${CONNECTED_BASE[i].id.toLowerCase()}a${toTanwinIn(CONNECTED_BASE[j].id).toLowerCase()}`;
            emit(ar2, id2, `Idgham tanpa dengung: '${id2}'.`);
            const ar3 = `\u0645\u0650\u0646\u0652 \u0628\u064E\u0639\u0652\u062F\u0650 ${CONNECTED_BASE[i].ar}\u064E${CONNECTED_BASE[j].ar}\u064D`;
            const id3 = `Mim-ba'di ${CONNECTED_BASE[i].id}${toTanwinIn(CONNECTED_BASE[j].id).toLowerCase()} (Iqlab)`;
            emit(ar3, id3, `Nun sukun bertemu Ba berubah menjadi bunyi Mim: '${id3}'.`);
          }
        }
      })
    },
    // Stage 6.3: Potongan Ayat Al-Qur'an
    {
      ...iqro6Data.stages[2],
      stageNumber: 3,
      questions: buildStageQuestions(6, 3, iqro6Data.stages[2].questions, (emit) => {
        const SURAH_VERSES = [
          { ar: "قُلْ هُوَ اللَّهُ أَحَدٌ", id: "Qul huwalloohu ahad" },
          { ar: "إِذَا جَاءَ نَصْرُ اللَّهِ", id: "Idzaa jaa-a nashrullooh" },
          { ar: "فَصَلِّ لِرَبِّكَ وَانْحَرْ", id: "Fa sholli lirobbika wanhar" },
          { ar: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ", id: "Innaa a'thoynaakal-kautsar" },
          { ar: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ", id: "Qul a'uudzu birobbil-falaq" },
          { ar: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ", id: "Qul a'uudzu birobbin-naas" },
          { ar: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", id: "Alhamdu lillaahi robbil-'aalamiin" },
          { ar: "مَالِكِ يَوْمِ الدِّينِ", id: "Maaliki yawmid-diin" },
          { ar: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", id: "Iyyaaka na'budu wa iyyaaka nasta'iin" },
          { ar: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", id: "Ihdinash-shiroothol-mustaqiim" },
          { ar: "تَبَّتْ يَدَا أَبِي لَهَبٍ", id: "Tabbat yadaa abii lahab" },
          { ar: "وَالضُّحَى وَاللَّيْلِ إِذَا سَجَى", id: "Wadh-dhuhaa wal-layli idzaa sajaa" },
          { ar: "أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ", id: "Alam nasyroh laka shodrok" },
          { ar: "وَالتِّينِ وَالزَّيْتُونِ", id: "Wat-tiini waz-zaytuun" },
          { ar: "اقْرَأْ بِاسْمِ رَبِّكَ", id: "Iqro' bismi robbika" },
          { ar: "إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ", id: "Innaa anzalnaahu fii laylatil-qodr" },
          { ar: "لَمْ يَكُنِ الَّذِينَ كَفَرُوا", id: "Lam yakunil-ladziina kafaruu" },
          { ar: "إِذَا زُلْزِلَتِ الْأَرْضُ", id: "Idzaa zulzilatil-ardhu" },
          { ar: "وَالْعَادِيَاتِ ضَبْحًا", id: "Wal-'aadiyaati dhobhaa" },
          { ar: "الْقَارِعَةُ مَا الْقَارِعَةُ", id: "Al-qoori'atu mal-qoori'ah" },
          { ar: "أَلْهَاكُمُ التَّكَاثُرُ", id: "Alhaakumut-takaatsur" },
          { ar: "وَالْعَصْرِ إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ", id: "Wal-'ashri innal-insaana lafii khusr" },
          { ar: "وَيْلٌ لِكُلِّ هُمَزَةٍ لُمَزَةٍ", id: "Waylul-likulli humazatil-lumazah" },
          { ar: "أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ", id: "Alam taro kayfa fa'ala robbuka" },
          { ar: "لِإِيلَافِ قُرَيْشٍ", id: "Li-iilaafi qurooysy" },
          { ar: "أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ", id: "Aro'aytal-ladzii yukadz-dzibu bid-diin" },
          { ar: "قُلْ يَا أَيُّهَا الْكَافِرُونَ", id: "Qul yaa ayyuhal-kaafiruun" },
          { ar: "إِنَّ مَعَ الْعُسْرِ يُسْرًا", id: "Inna ma'al-'usri yusroo" },
          { ar: "فَإِذَا فَرَغْتَ فَانْصَبْ", id: "Fa-idzaa faroghta fanshob" },
          { ar: "وَإِلَى رَبِّكَ فَارْغَبْ", id: "Wa ilaa robbika farghob" }
        ];
        for (const v of SURAH_VERSES) emit(v.ar, v.id, `Potongan ayat Al-Qur'an: '${v.id}'.`);

        for (let i = 0; i < CONNECTED_BASE.length; i++) {
          for (let j = 0; j < CONNECTED_BASE.length; j++) {
            const ar1 = `\u0648\u064E\u0644\u0650\u0644\u0651\u064E\u0647\u0650 \u0645\u064F\u0644\u0652\u0643\u064F ${CONNECTED_BASE[i].ar}\u064E\u0644\u0652\u0623\u064E\u0631\u0652\u0636\u0650 ${CONNECTED_BASE[j].ar}\u064E`;
            const id1 = `Wa lillaahi mulkul-ardhi ${CONNECTED_BASE[i].id}`;
            emit(ar1, id1, `Bacaan tartil ayat Al-Qur'an.`);
            const ar2 = `\u0631\u064E\u0628\u0651\u064E\u0646\u064E\u0627 \u0622\u062a\u0650\u0646\u064E\u0627 \u0641\u0650\u064A \u0627\u0644\u062F\u0651\u064F\u0646\u0652\u064A\u064E\u0627 \u062D\u064E\u0633\u064E\u0646\u064E\u0629\u064B ${CONNECTED_BASE[i].ar}\u064E`;
            const id2 = `Robbanaa aatinaa fid-dunyaa hasanah ${CONNECTED_BASE[i].id}`;
            emit(ar2, id2, `Doa dan potongan ayat Al-Qur'an.`);
          }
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
