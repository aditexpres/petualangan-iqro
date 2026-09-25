import fs from 'fs';
import path from 'path';

const content = `import type { IqroVolume } from './types';

export const iqro4Data: IqroVolume = {
  id: 4,
  title: "Iqro 4",
  subtitle: "Tanwin (-an, -in, -un) dan Huruf Sukun (Mati)",
  color: "from-purple-500 to-indigo-600",
  badgeColor: "bg-purple-500",
  icon: "💎",
  description: "Mengenal bunyi ganda berakhiran 'n' (Tanwin) dan huruf sukun (mati) termasuk pantulan Qalqalah.",
  stages: [
    {
      id: "iqro4-s1",
      stageNumber: 1,
      title: "Tahap 1: Mengenal Tanwin (-an, -in, -un)",
      description: "Fathatain (-an), Kasratain (-in), dan Dhammatain (-un)",
      questions: [
        { id: "q-4-1", arabic: "بً", correctAnswer: "Ban", options: ["Ban", "Bin", "Bun", "Ba"], explanation: "Fathatain berbunyi '-an': 'Ban'.", phoneticAudioCue: "بَنْ" },
        { id: "q-4-2", arabic: "بٍ", correctAnswer: "Bin", options: ["Bin", "Ban", "Bun", "Bi"], explanation: "Kasratain berbunyi '-in': 'Bin'.", phoneticAudioCue: "بِنْ" },
        { id: "q-4-3", arabic: "بٌ", correctAnswer: "Bun", options: ["Bun", "Ban", "Bin", "Bu"], explanation: "Dhammatain berbunyi '-un': 'Bun'.", phoneticAudioCue: "بُنْ" },
        { id: "q-4-4", arabic: "كِتَابًا", correctAnswer: "Ki - Taa - Ban", options: ["Ki - Taa - Ban", "Ki - Ta - Ban", "Ka - Taa - Ban", "Ki - Taa - Ba"], explanation: "Ki pendek, Taa panjang, Ban tanwin: 'Ki - Taa - Ban'.", phoneticAudioCue: "كِتَابًا" },
        { id: "q-4-5", arabic: "عَلِيْمٌ", correctAnswer: "'A - Lii - Mun", options: ["'A - Lii - Mun", "'A - Li - Mun", "A - Lii - Man", "'A - Lii - Min"], explanation: "'A pendek, Lii panjang, Mun tanwin: ''A - Lii - Mun'.", phoneticAudioCue: "عَلِيمٌ" },
        { id: "q-4-6", arabic: "غَفُوْرًا", correctAnswer: "Gho - Fuu - Ron", options: ["Gho - Fuu - Ron", "Gho - Fu - Ron", "Ghoo - Fu - Ron", "Gho - Fuu - Rin"], explanation: "Gho pendek, Fuu mad dhammah, Ron fathatain: 'Gho - Fuu - Ron'.", phoneticAudioCue: "غَفُورًا" },
        { id: "q-4-7", arabic: "رَحِيْمٍ", correctAnswer: "Ro - Hii - Min", options: ["Ro - Hii - Min", "Ro - Hi - Min", "Ro - Hii - Man", "Ro - Hii - Mun"], explanation: "Ro pendek, Hii mad kasrah, Min kasratain: 'Ro - Hii - Min'.", phoneticAudioCue: "رَحِيمٍ" },
        { id: "q-4-8", arabic: "اَحَدٌ", correctAnswer: "A - Ha - Dun", options: ["A - Ha - Dun", "A - Ha - Dan", "A - Ha - Din", "Aa - Ha - Dun"], explanation: "Alif, Ha pendek, Dun dhammatain: 'A - Ha - Dun'.", phoneticAudioCue: "أَحَدٌ" },
        { id: "q-4-9", arabic: "صُحُفًا", correctAnswer: "Shu - Hu - Fan", options: ["Shu - Hu - Fan", "Sho - Ha - Fan", "Shu - Hu - Fin", "Shu - Hu - Fun"], explanation: "Shu dan Hu dhammah, Fan fathatain: 'Shu - Hu - Fan'.", phoneticAudioCue: "صُحُفًا" },
        { id: "q-4-10", arabic: "خَيْرٌ", correctAnswer: "Khow - Run", options: ["Khow - Run", "Kha - Yi - Run", "Khow - Rin", "Khow - Ran"], explanation: "Kho fathah bertemu Ya sukun (huruf liin), Run tanwin: 'Khow - Run'.", phoneticAudioCue: "خَيْرٌ" }
      ]
    },
    {
      id: "iqro4-s2",
      stageNumber: 2,
      title: "Tahap 2: Huruf Sukun & Pantulan Qalqalah",
      description: "Membaca huruf mati dan pantulan Qalqalah (ب - ج - د - ط - ق)",
      questions: [
        { id: "q-4-11", arabic: "اَبْ", correctAnswer: "Ab (Memantul / Qalqalah)", options: ["Ab (Memantul / Qalqalah)", "Ab (Tertahan)", "Aba", "Abu"], explanation: "Huruf Ba sukun memantul ringan: 'Ab'.", phoneticAudioCue: "أَبْ" },
        { id: "q-4-12", arabic: "اَجْ", correctAnswer: "Aj (Memantul / Qalqalah)", options: ["Aj (Memantul / Qalqalah)", "Aj (Tertahan)", "Aja", "Aji"], explanation: "Huruf Jim sukun adalah huruf qalqalah membal: 'Aj'.", phoneticAudioCue: "أَجْ" },
        { id: "q-4-13", arabic: "اَدْ", correctAnswer: "Ad (Memantul / Qalqalah)", options: ["Ad (Memantul / Qalqalah)", "Ad (Tertahan)", "Ada", "Adu"], explanation: "Huruf Dal sukun memantul: 'Ad'.", phoneticAudioCue: "أَدْ" },
        { id: "q-4-14", arabic: "يَعْلَمُ", correctAnswer: "Ya' - La - Mu", options: ["Ya' - La - Mu", "Yaa - La - Mu", "Ya - La - Mu", "Yal - 'A - Mu"], explanation: "'Ain sukun ditekan di tengah tenggorokan: 'Ya' - La - Mu'.", phoneticAudioCue: "يَعْلَمُ" },
        { id: "q-4-15", arabic: "اَكْبَرُ", correctAnswer: "Ak - Ba - Ru", options: ["Ak - Ba - Ru", "Ak - Bar", "A - Ka - Ba - Ru", "Ak - Bu - Ru"], explanation: "Kaf sukun berdesis halus (hams): 'Ak - Ba - Ru'.", phoneticAudioCue: "أَكْبَرُ" },
        { id: "q-4-16", arabic: "اَلْحَمْدُ", correctAnswer: "Al - Ham - Du", options: ["Al - Ham - Du", "A - La - Ham - Du", "Al - Ha - Ma - Du", "Al - Ham - Di"], explanation: "Lam sukun dan Mim sukun dibaca jelas: 'Al - Ham - Du'.", phoneticAudioCue: "اَلْحَمْدُ" },
        { id: "q-4-17", arabic: "يَخْلُقُ", correctAnswer: "Yakh - Lu - Qu", options: ["Yakh - Lu - Qu", "Yak - Lu - Qu", "Yaa - Lu - Qu", "Yakh - Lu - Ku"], explanation: "Kho sukun dibaca agak mendengkur: 'Yakh - Lu - Qu'.", phoneticAudioCue: "يَخْلُقُ" },
        { id: "q-4-18", arabic: "قُلْ", correctAnswer: "Qul", options: ["Qul", "Kul", "Qulu", "Qal"], explanation: "Qof dhammah bertemu Lam sukun dibaca jelas: 'Qul'.", phoneticAudioCue: "قُلْ" },
        { id: "q-4-19", arabic: "اَطْعَمَ", correctAnswer: "Ath - 'A - Ma", options: ["Ath - 'A - Ma", "At - 'A - Ma", "Ath - A - Ma", "Ath - 'A - Mi"], explanation: "Tho sukun memantul tebal (qalqalah): 'Ath - 'A - Ma'.", phoneticAudioCue: "أَطْعَمَ" },
        { id: "q-4-20", arabic: "سُبْحَانَ", correctAnswer: "Sub - Haa - Na", options: ["Sub - Haa - Na", "Su - Ba - Haa - Na", "Sub - Ha - Na", "Suub - Haa - Na"], explanation: "Ba sukun memantul (qalqalah), Haa panjang 2 harakat: 'Sub - Haa - Na'.", phoneticAudioCue: "سُبْحَانَ" }
      ]
    },
    {
      id: "iqro4-s3",
      stageNumber: 3,
      title: "Tahap 3: Latihan Campuran Sukun & Tanwin",
      description: "Membaca kata bersukun dan berharakat tanwin dengan lancar",
      questions: [
        { id: "q-4-21", arabic: "اَبْصَارُهُمْ", correctAnswer: "Ab - Shoo - Ru - Hum", options: ["Ab - Shoo - Ru - Hum", "Ab - Saa - Ru - Hum", "A - Ba - Shoo - Ru - Hum", "Ab - Shoo - Ru - Him"], explanation: "Ba sukun qalqalah, Shoo panjang, Hum mim sukun: 'Ab - Shoo - Ru - Hum'.", phoneticAudioCue: "أَبْصَارُهُمْ" },
        { id: "q-4-22", arabic: "كَيْدًا", correctAnswer: "Kay - Dan", options: ["Kay - Dan", "Kaa - Yi - Dan", "Kay - Din", "Kay - Dun"], explanation: "Kaf fathah bertemu Ya sukun (kay), Dan fathatain: 'Kay - Dan'.", phoneticAudioCue: "كَيْدًا" },
        { id: "q-4-23", arabic: "قَوْلًا", correctAnswer: "Qow - Lan", options: ["Qow - Lan", "Qoo - Wa - Lan", "Qow - Lin", "Kow - Lan"], explanation: "Qof fathah bertemu Wawu sukun (qow), Lan tanwin: 'Qow - Lan'.", phoneticAudioCue: "قَوْلًا" },
        { id: "q-4-24", arabic: "اَمْوَالٌ", correctAnswer: "Am - Waa - Lun", options: ["Am - Waa - Lun", "Am - Wa - Lun", "A - Ma - Waa - Lun", "Am - Waa - Lin"], explanation: "Am mim sukun, Waa panjang 2 harakat, Lun tanwin: 'Am - Waa - Lun'.", phoneticAudioCue: "أَمْوَالٌ" },
        { id: "q-4-25", arabic: "يُرْسِلُ", correctAnswer: "Yur - Si - Lu", options: ["Yur - Si - Lu", "Yuu - Si - Lu", "Yar - Si - Lu", "Yur - Syi - Lu"], explanation: "Yur ro sukun, Si kasrah, Lu dhammah: 'Yur - Si - Lu'.", phoneticAudioCue: "يُرْسِلُ" },
        { id: "q-4-26", arabic: "عَبْدًا", correctAnswer: "'Ab - Dan", options: ["'Ab - Dan", "'A - Ba - Dan", "Ab - Dan", "'Ab - Din"], explanation: "'Ain fathah bertemu Ba sukun membal (qalqalah), Dan tanwin: ''Ab - Dan'.", phoneticAudioCue: "عَبْدًا" },
        { id: "q-4-27", arabic: "اَفْوَاجًا", correctAnswer: "Af - Waa - Jan", options: ["Af - Waa - Jan", "Af - Wa - Jan", "A - Fa - Waa - Jan", "Af - Waa - Jin"], explanation: "Af fa sukun, Waa panjang, Jan tanwin: 'Af - Waa - Jan'.", phoneticAudioCue: "أَفْوَاجًا" },
        { id: "q-4-28", arabic: "حَبْلٌ", correctAnswer: "Hab - Lun", options: ["Hab - Lun", "Ha - Ba - Lun", "Hab - Lin", "Khab - Lun"], explanation: "Ba sukun memantul ringan: 'Hab - Lun'.", phoneticAudioCue: "حَبْلٌ" },
        { id: "q-4-29", arabic: "كَوْثَرَ", correctAnswer: "Kow - Tsa - Ro", options: ["Kow - Tsa - Ro", "Kow - Ta - Ro", "Kaa - Tsa - Ro", "Kow - Sa - Ro"], explanation: "Kow wawu sukun, Tsa, Ro: 'Kow - Tsa - Ro'.", phoneticAudioCue: "كَوْثَرَ" },
        { id: "q-4-30", arabic: "اَصْحَابُ", correctAnswer: "Ash - Haa - Bu", options: ["Ash - Haa - Bu", "As - Haa - Bu", "Ash - Ha - Bu", "A - Sho - Haa - Bu"], explanation: "Ash shod sukun, Haa mad alif 2 harakat, Bu: 'Ash - Haa - Bu'.", phoneticAudioCue: "أَصْحَابُ" }
      ]
    }
  ]
};
`;

fs.writeFileSync(path.resolve('src/data/iqro4.ts'), content, 'utf8');
console.log('Iqro 4 updated with improved phonetic cues!');
