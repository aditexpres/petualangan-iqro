import fs from 'fs';
import path from 'path';

const content = `import type { IqroVolume } from './types';

export const iqro2Data: IqroVolume = {
  id: 2,
  title: "Iqro 2",
  subtitle: "Huruf Bersambung & Bacaan Panjang (Mad Asli)",
  color: "from-sky-400 to-blue-600",
  badgeColor: "bg-sky-500",
  icon: "🌊",
  description: "Belajar menyambung huruf hijaiyah (awal, tengah, akhir) dan membaca panjang 2 harakat (Mad Thabi'i).",
  stages: [
    {
      id: "iqro2-s1",
      stageNumber: 1,
      title: "Tahap 1: Huruf Sambung 2 Huruf",
      description: "Perubahan bentuk huruf saat bersambung di depan dan belakang",
      questions: [
        { id: "q-2-1", arabic: "بَتَ", correctAnswer: "Ba - Ta (Pendek)", options: ["Ba - Ta (Pendek)", "Baa - Taa (Panjang)", "Ta - Ba", "Tsa - Ba"], explanation: "Huruf Ba disambung Ta, keduanya dibaca pendek 1 harakat.", phoneticAudioCue: "بَتَ" },
        { id: "q-2-2", arabic: "تَبَ", correctAnswer: "Ta - Ba", options: ["Ta - Ba", "Ba - Ta", "Na - Ba", "Ya - Ba"], explanation: "Huruf Ta di awal disambung Ba: 'Ta - Ba'.", phoneticAudioCue: "تَبَ" },
        { id: "q-2-3", arabic: "نَتَ", correctAnswer: "Na - Ta", options: ["Na - Ta", "Ba - Ta", "Ta - Na", "Ya - Ta"], explanation: "Nun bertitik 1 di atas disambung Ta: 'Na - Ta'.", phoneticAudioCue: "نَتَ" },
        { id: "q-2-4", arabic: "يَبَ", correctAnswer: "Ya - Ba", options: ["Ya - Ba", "Ta - Ba", "Ba - Ya", "Na - Ba"], explanation: "Ya bertitik 2 di bawah disambung Ba: 'Ya - Ba'.", phoneticAudioCue: "يَبَ" },
        { id: "q-2-5", arabic: "ثَبَ", correctAnswer: "Tsa - Ba", options: ["Tsa - Ba", "Ta - Ba", "Sa - Ba", "Ba - Tsa"], explanation: "Tsa bertitik 3 disambung Ba: 'Tsa - Ba'.", phoneticAudioCue: "ثَبَ" },
        { id: "q-2-6", arabic: "بَنَ", correctAnswer: "Ba - Na", options: ["Ba - Na", "Na - Ba", "Ba - Ta", "Ta - Na"], explanation: "Ba di depan disambung Nun di belakang: 'Ba - Na'.", phoneticAudioCue: "بَنَ" },
        { id: "q-2-7", arabic: "يَتَ", correctAnswer: "Ya - Ta", options: ["Ya - Ta", "Ta - Ya", "Na - Ta", "Ba - Ta"], explanation: "Ya di depan disambung Ta di belakang: 'Ya - Ta'.", phoneticAudioCue: "يَتَ" },
        { id: "q-2-8", arabic: "تَنَ", correctAnswer: "Ta - Na", options: ["Ta - Na", "Na - Ta", "Ba - Na", "Ya - Na"], explanation: "Ta di depan disambung Nun di belakang: 'Ta - Na'.", phoneticAudioCue: "تَنَ" },
        { id: "q-2-9", arabic: "كَتَ", correctAnswer: "Ka - Ta", options: ["Ka - Ta", "Qo - Ta", "La - Ta", "Ka - Ba"], explanation: "Bentuk Kaf di awal kata disambung Ta: 'Ka - Ta'.", phoneticAudioCue: "كَتَ" },
        { id: "q-2-10", arabic: "لَبَ", correctAnswer: "La - Ba", options: ["La - Ba", "A - Ba", "Ka - Ba", "La - Ta"], explanation: "Bentuk Lam di awal kata disambung Ba: 'La - Ba'.", phoneticAudioCue: "لَبَ" }
      ]
    },
    {
      id: "iqro2-s2",
      stageNumber: 2,
      title: "Tahap 2: Kata 3 Huruf Bersambung",
      description: "Membaca kata 3 huruf dengan lancar dan makhraj tepat",
      questions: [
        { id: "q-2-11", arabic: "كَتَبَ", correctAnswer: "Ka - Ta - Ba", options: ["Ka - Ta - Ba", "Ka - Ba - Ta", "Qo - Ta - Ba", "La - Ta - Ba"], explanation: "Kaf awal, Ta tengah, Ba akhir: 'Ka - Ta - Ba'.", phoneticAudioCue: "كَتَبَ" },
        { id: "q-2-12", arabic: "جَعَلَ", correctAnswer: "Ja - 'A - La", options: ["Ja - 'A - La", "Ha - 'A - La", "Ja - A - La", "Ja - 'A - Ka"], explanation: "Jim, 'Ain, dan Lam: 'Ja - 'A - La'.", phoneticAudioCue: "جَعَلَ" },
        { id: "q-2-13", arabic: "خَلَقَ", correctAnswer: "Kho - La - Qo", options: ["Kho - La - Qo", "Ha - La - Qo", "Kho - La - Ka", "Gho - La - Qo"], explanation: "Kho, Lam, dan Qof: 'Kho - La - Qo'.", phoneticAudioCue: "خَلَقَ" },
        { id: "q-2-14", arabic: "عَبَدَ", correctAnswer: "'A - Ba - Da", options: ["'A - Ba - Da", "Gho - Ba - Da", "A - Ba - Da", "'A - Ta - Da"], explanation: "'Ain awal disambung Ba dan Dal: ''A - Ba - Da'.", phoneticAudioCue: "عَبَدَ" },
        { id: "q-2-15", arabic: "نَصَرَ", correctAnswer: "Na - Sho - Ro", options: ["Na - Sho - Ro", "Na - Sa - Ro", "Ba - Sho - Ro", "Na - Dho - Ro"], explanation: "Nun awal, Shod tengah, Ro akhir: 'Na - Sho - Ro'.", phoneticAudioCue: "نَصَرَ" },
        { id: "q-2-16", arabic: "ظَلَمَ", correctAnswer: "Zho - La - Ma", options: ["Zho - La - Ma", "Tho - La - Ma", "Zho - Ka - Ma", "Dza - La - Ma"], explanation: "Zho awal, Lam tengah, Mim akhir: 'Zho - La - Ma'.", phoneticAudioCue: "ظَلَمَ" },
        { id: "q-2-17", arabic: "قَتَلَ", correctAnswer: "Qo - Ta - La", options: ["Qo - Ta - La", "Ka - Ta - La", "Qo - Ba - La", "Fa - Ta - La"], explanation: "Qof, Ta, Lam: 'Qo - Ta - La'.", phoneticAudioCue: "قَتَلَ" },
        { id: "q-2-18", arabic: "فَعَلَ", correctAnswer: "Fa - 'A - La", options: ["Fa - 'A - La", "Qo - 'A - La", "Fa - Gho - La", "Fa - A - La"], explanation: "Fa, 'Ain, Lam: 'Fa - 'A - La'.", phoneticAudioCue: "فَعَلَ" },
        { id: "q-2-19", arabic: "حَسَدَ", correctAnswer: "Ha - Sa - Da", options: ["Ha - Sa - Da", "Ja - Sa - Da", "Kho - Sa - Da", "Ha - Sya - Da"], explanation: "Ha bersih, Sin, Dal: 'Ha - Sa - Da'.", phoneticAudioCue: "حَسَدَ" },
        { id: "q-2-20", arabic: "كَسَبَ", correctAnswer: "Ka - Sa - Ba", options: ["Ka - Sa - Ba", "Ka - Sya - Ba", "La - Sa - Ba", "Ka - Sho - Ba"], explanation: "Kaf, Sin, Ba: 'Ka - Sa - Ba'.", phoneticAudioCue: "كَسَبَ" }
      ]
    },
    {
      id: "iqro2-s3",
      stageNumber: 3,
      title: "Tahap 3: Mad Asli (Panjang 2 Harakat)",
      description: "Fathah bertemu Alif atau fathah berdiri dibaca panjang 2 ketukan",
      questions: [
        { id: "q-2-21", arabic: "بَا", correctAnswer: "Baa (Panjang 2 Harakat)", options: ["Baa (Panjang 2 Harakat)", "Ba (Pendek)", "Taa", "A"], explanation: "Ba berharakat fathah diikuti Alif dibaca panjang 2 ketukan: 'Baa'.", phoneticAudioCue: "بَا" },
        { id: "q-2-22", arabic: "بَاتَ", correctAnswer: "Baa - Ta (Ba panjang, Ta pendek)", options: ["Baa - Ta (Ba panjang, Ta pendek)", "Ba - Taa (Ba pendek, Ta panjang)", "Ba - Ta (Keduanya pendek)", "Baa - Taa (Keduanya panjang)"], explanation: "Hanya Ba yang diikuti alif mad, jadi Ba panjang, Ta pendek.", phoneticAudioCue: "بَاتَ" },
        { id: "q-2-23", arabic: "تَابَ", correctAnswer: "Taa - Ba (Ta panjang, Ba pendek)", options: ["Taa - Ba (Ta panjang, Ba pendek)", "Ta - Baa (Ta pendek, Ba panjang)", "Ta - Ba (Keduanya pendek)", "Taa - Baa (Keduanya panjang)"], explanation: "Ta diikuti alif mad, dibaca panjang 2 ketukan: 'Taa - Ba'.", phoneticAudioCue: "تَابَ" },
        { id: "q-2-24", arabic: "قَامَ", correctAnswer: "Qoo - Ma", options: ["Qoo - Ma", "Qo - Maa", "Qo - Ma", "Kaa - Ma"], explanation: "Qof panjang 2 harakat, Mim pendek: 'Qoo - Ma'.", phoneticAudioCue: "قَامَ" },
        { id: "q-2-25", arabic: "سَارَ", correctAnswer: "Saa - Ro", options: ["Saa - Ro", "Sa - Roo", "Sa - Ro", "Syaa - Ro"], explanation: "Sin panjang 2 harakat, Ro pendek: 'Saa - Ro'.", phoneticAudioCue: "سَارَ" },
        { id: "q-2-26", arabic: "ذَالِكَ", correctAnswer: "Dzaa - Li - Ka", options: ["Dzaa - Li - Ka", "Dza - Li - Ka", "Dzaa - Lii - Ka", "Daa - Li - Ka"], explanation: "Dzal panjang 2 harakat, Li dan Ka dibaca pendek: 'Dzaa - Li - Ka'.", phoneticAudioCue: "ذَالِكَ" },
        { id: "q-2-27", arabic: "صَالِحَ", correctAnswer: "Shoo - Li - Ha", options: ["Shoo - Li - Ha", "Sho - Lii - Ha", "Saa - Li - Ha", "Shoo - Li - Haa"], explanation: "Shod panjang 2 harakat: 'Shoo - Li - Ha'.", phoneticAudioCue: "صَالِحَ" },
        { id: "q-2-28", arabic: "نَادَى", correctAnswer: "Naa - Daa (Keduanya panjang)", options: ["Naa - Daa (Keduanya panjang)", "Na - Daa", "Naa - Da", "Na - Da"], explanation: "Nun alif mad, Dal alif maqshurah, keduanya panjang 2 harakat: 'Naa - Daa'.", phoneticAudioCue: "نَادَى" },
        { id: "q-2-29", arabic: "كَانَ", correctAnswer: "Kaa - Na", options: ["Kaa - Na", "Ka - Naa", "Ka - Na", "Qoo - Na"], explanation: "Kaf panjang 2 harakat, Nun pendek: 'Kaa - Na'.", phoneticAudioCue: "كَانَ" },
        { id: "q-2-30", arabic: "صَابَرَ", correctAnswer: "Shoo - Ba - Ro", options: ["Shoo - Ba - Ro", "Sho - Baa - Ro", "Sho - Ba - Roo", "Saa - Ba - Ro"], explanation: "Shod panjang 2 harakat, Ba dan Ro pendek: 'Shoo - Ba - Ro'.", phoneticAudioCue: "صَابَرَ" }
      ]
    }
  ]
};
`;

fs.writeFileSync(path.resolve('src/data/iqro2.ts'), content, 'utf8');
console.log('Iqro 2 updated: 30 questions (10 per stage)!');
