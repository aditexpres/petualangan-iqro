import fs from 'fs';
import path from 'path';

const content = `import type { IqroVolume } from './types';

export const iqro3Data: IqroVolume = {
  id: 3,
  title: "Iqro 3",
  subtitle: "Harakat Kasrah (i), Dhammah (u), dan Mad Kasrah/Dhammah",
  color: "from-amber-400 to-orange-500",
  badgeColor: "bg-amber-500",
  icon: "☀️",
  description: "Mengenal bunyi I (garis bawah) dan bunyi U (kumis atas) serta bacaan panjangnya.",
  stages: [
    {
      id: "iqro3-s1",
      stageNumber: 1,
      title: "Tahap 1: Harakat Kasrah (Bunyi i)",
      description: "Garis di bawah huruf berbunyi 'i'",
      questions: [
        { id: "q-3-1", arabic: "اِ", correctAnswer: "I", options: ["I", "A", "U", "Bi"], explanation: "Alif kasrah dibaca 'I'.", phoneticAudioCue: "إِ" },
        { id: "q-3-2", arabic: "بِ", correctAnswer: "Bi", options: ["Bi", "Ba", "Bu", "Ti"], explanation: "Ba kasrah dibaca 'Bi'.", phoneticAudioCue: "بِي" },
        { id: "q-3-3", arabic: "تِ - جِ - حِ", correctAnswer: "Ti - Ji - Hi", options: ["Ti - Ji - Hi", "Ta - Ja - Ha", "Tu - Ju - Hu", "Ti - Ji - Kho"], explanation: "Semua berharakat kasrah, dibaca 'Ti - Ji - Hi'.", phoneticAudioCue: "تِي ، جِي ، حِي" },
        { id: "q-3-4", arabic: "شَهِدَ", correctAnswer: "Sya - Hi - Da", options: ["Sya - Hi - Da", "Sa - Hi - Da", "Sya - Ha - Da", "Sya - Hu - Da"], explanation: "Sya (fathah), Hi (kasrah), Da (fathah): 'Sya - Hi - Da'.", phoneticAudioCue: "شَهِدَ" },
        { id: "q-3-5", arabic: "عَلِمَ", correctAnswer: "'A - Li - Ma", options: ["'A - Li - Ma", "A - Li - Ma", "'A - La - Ma", "Gho - Li - Ma"], explanation: "'Ain fathah, Lam kasrah, Mim fathah: ''A - Li - Ma'.", phoneticAudioCue: "عَلِمَ" },
        { id: "q-3-6", arabic: "رَحِمَ", correctAnswer: "Ro - Hi - Ma", options: ["Ro - Hi - Ma", "Ro - Ha - Ma", "Ru - Hi - Ma", "Da - Hi - Ma"], explanation: "Ro, Ha kasrah, Mim: 'Ro - Hi - Ma'.", phoneticAudioCue: "رَحِمَ" },
        { id: "q-3-7", arabic: "عَمِلَ", correctAnswer: "'A - Mi - La", options: ["'A - Mi - La", "A - Mi - La", "'A - Ma - La", "'A - Mu - La"], explanation: "'Ain, Mim kasrah, Lam: ''A - Mi - La'.", phoneticAudioCue: "عَمِلَ" },
        { id: "q-3-8", arabic: "سَمِعَ", correctAnswer: "Sa - Mi - 'A", options: ["Sa - Mi - 'A", "Sya - Mi - 'A", "Sa - Ma - 'A", "Sa - Mi - Gho"], explanation: "Sin, Mim kasrah, 'Ain: 'Sa - Mi - 'A'.", phoneticAudioCue: "سَمِعَ" },
        { id: "q-3-9", arabic: "بَصِرَ", correctAnswer: "Ba - Shi - Ro", options: ["Ba - Shi - Ro", "Ba - Si - Ro", "Ba - Sho - Ro", "Ta - Shi - Ro"], explanation: "Ba, Shod kasrah (tebal), Ro: 'Ba - Shi - Ro'.", phoneticAudioCue: "بَصِرَ" },
        { id: "q-3-10", arabic: "حَمِدَ", correctAnswer: "Ha - Mi - Da", options: ["Ha - Mi - Da", "Ja - Mi - Da", "Kho - Mi - Da", "Ha - Ma - Da"], explanation: "Ha bersih, Mim kasrah, Dal: 'Ha - Mi - Da'.", phoneticAudioCue: "حَمِدَ" }
      ]
    },
    {
      id: "iqro3-s2",
      stageNumber: 2,
      title: "Tahap 2: Harakat Dhammah (Bunyi u)",
      description: "Tanda melengkung di atas huruf berbunyi 'u'",
      questions: [
        { id: "q-3-11", arabic: "اُ", correctAnswer: "U", options: ["U", "A", "I", "Bu"], explanation: "Alif dhammah dibaca 'U'.", phoneticAudioCue: "أُ" },
        { id: "q-3-12", arabic: "بُ", correctAnswer: "Bu", options: ["Bu", "Ba", "Bi", "Tu"], explanation: "Ba dhammah dibaca 'Bu'.", phoneticAudioCue: "بُو" },
        { id: "q-3-13", arabic: "رُسُلُ", correctAnswer: "Ru - Su - Lu", options: ["Ru - Su - Lu", "Ro - Sa - La", "Ru - Su - Li", "Ro - Su - Lu"], explanation: "Ketiganya berharakat dhammah: 'Ru - Su - Lu'.", phoneticAudioCue: "رُسُلُ" },
        { id: "q-3-14", arabic: "كُتُبُ", correctAnswer: "Ku - Tu - Bu", options: ["Ku - Tu - Bu", "Ka - Ta - Ba", "Ki - Ti - Bi", "Ku - Ta - Ba"], explanation: "Kaf, Ta, Ba berharakat dhammah: 'Ku - Tu - Bu'.", phoneticAudioCue: "كُتُبُ" },
        { id: "q-3-15", arabic: "جُعِلَ", correctAnswer: "Ju - 'I - La", options: ["Ju - 'I - La", "Ja - 'A - La", "Ju - 'A - La", "Ju - I - La"], explanation: "Jim dhammah, 'Ain kasrah, Lam fathah: 'Ju - 'I - La'.", phoneticAudioCue: "جُعِلَ" },
        { id: "q-3-16", arabic: "خُلِقَ", correctAnswer: "Khu - Li - Qo", options: ["Khu - Li - Qo", "Kho - La - Qo", "Khu - La - Qo", "Khu - Li - Ka"], explanation: "Kho dhammah, Lam kasrah, Qof: 'Khu - Li - Qo'.", phoneticAudioCue: "خُلِقَ" },
        { id: "q-3-17", arabic: "قُرِئَ", correctAnswer: "Qu - Ri - 'A", options: ["Qu - Ri - 'A", "Qo - Ro - 'A", "Qu - Ro - 'A", "Ku - Ri - 'A"], explanation: "Qof dhammah, Ro kasrah, Hamzah: 'Qu - Ri - 'A'.", phoneticAudioCue: "قُرِئَ" },
        { id: "q-3-18", arabic: "ظُلِمَ", correctAnswer: "Zhu - Li - Ma", options: ["Zhu - Li - Ma", "Zho - La - Ma", "Thu - Li - Ma", "Zhu - La - Ma"], explanation: "Zho dhammah, Lam kasrah, Mim: 'Zhu - Li - Ma'.", phoneticAudioCue: "ظُلِمَ" },
        { id: "q-3-19", arabic: "حُشِرَ", correctAnswer: "Hu - Syi - Ro", options: ["Hu - Syi - Ro", "Ha - Sya - Ro", "Hu - Si - Ro", "Khu - Syi - Ro"], explanation: "Ha dhammah, Syin kasrah, Ro: 'Hu - Syi - Ro'.", phoneticAudioCue: "حُشِرَ" },
        { id: "q-3-20", arabic: "صُحُفُ", correctAnswer: "Shu - Hu - Fu", options: ["Shu - Hu - Fu", "Sho - Ha - Fa", "Su - Hu - Fu", "Shu - Hu - Fa"], explanation: "Shod, Ha, Fa berharakat dhammah: 'Shu - Hu - Fu'.", phoneticAudioCue: "صُحُفُ" }
      ]
    },
    {
      id: "iqro3-s3",
      stageNumber: 3,
      title: "Tahap 3: Mad Kasrah (ii) dan Mad Dhammah (uu)",
      description: "Panjang 2 harakat dengan Ya sukun dan Wawu sukun",
      questions: [
        { id: "q-3-21", arabic: "فِيْ", correctAnswer: "Fii (Panjang 2 Harakat)", options: ["Fii (Panjang 2 Harakat)", "Fi (Pendek)", "Fu", "Faa"], explanation: "Kasrah diikuti Ya sukun dibaca panjang 2 harakat: 'Fii'.", phoneticAudioCue: "فِي" },
        { id: "q-3-22", arabic: "دِيْنِ", correctAnswer: "Dii - Ni", options: ["Dii - Ni", "Di - Nii", "Di - Ni", "Daa - Ni"], explanation: "Dii panjang 2 harakat, Ni pendek: 'Dii - Ni'.", phoneticAudioCue: "دِينِ" },
        { id: "q-3-23", arabic: "يَقُوْلُ", correctAnswer: "Ya - Quu - Lu", options: ["Ya - Quu - Lu", "Ya - Qu - Lu", "Yaa - Qu - Lu", "Ya - Qu - Luu"], explanation: "Dhammah diikuti Wawu sukun dibaca panjang 2 ketukan: 'Ya - Quu - Lu'.", phoneticAudioCue: "يَقُولُ" },
        { id: "q-3-24", arabic: "نُوْرُ", correctAnswer: "Nuu - Ru", options: ["Nuu - Ru", "Nu - Ruu", "Naa - Ru", "Nu - Ru"], explanation: "Nun dhammah bertemu Wawu sukun dibaca panjang: 'Nuu - Ru'.", phoneticAudioCue: "نُورُ" },
        { id: "q-3-25", arabic: "اَبِيْهِ", correctAnswer: "A - Bii - Hi", options: ["A - Bii - Hi", "A - Bi - Hi", "Aa - Bi - Hi", "A - Bii - Hii"], explanation: "Alif pendek, Bii mad kasrah panjang, Hi pendek: 'A - Bii - Hi'.", phoneticAudioCue: "أَبِيهِ" },
        { id: "q-3-26", arabic: "قَالُوْا", correctAnswer: "Qoo - Luu (Keduanya panjang)", options: ["Qoo - Luu (Keduanya panjang)", "Qo - Lu", "Qoo - Lu", "Qo - Luu"], explanation: "Qoo panjang (mad alif), Luu panjang (mad wawu): 'Qoo - Luu'.", phoneticAudioCue: "قَالُوا" },
        { id: "q-3-27", arabic: "كَرِيْمُ", correctAnswer: "Ka - Rii - Mu", options: ["Ka - Rii - Mu", "Ka - Ri - Mu", "Kaa - Ri - Mu", "Ka - Rii - Mun"], explanation: "Ka pendek, Rii mad kasrah 2 harakat, Mu pendek: 'Ka - Rii - Mu'.", phoneticAudioCue: "كَرِيمُ" },
        { id: "q-3-28", arabic: "غَفُوْرُ", correctAnswer: "Gho - Fuu - Ru", options: ["Gho - Fuu - Ru", "Gho - Fu - Ru", "Ghoo - Fu - Ru", "Gho - Fuu - Run"], explanation: "Gho pendek, Fuu mad dhammah 2 harakat, Ru pendek: 'Gho - Fuu - Ru'.", phoneticAudioCue: "غَفُورُ" },
        { id: "q-3-29", arabic: "سَمِيْعُ", correctAnswer: "Sa - Mii - 'U", options: ["Sa - Mii - 'U", "Sa - Mi - 'U", "Saa - Mi - 'U", "Sya - Mii - 'U"], explanation: "Sa pendek, Mii mad kasrah 2 harakat, 'U pendek: 'Sa - Mii - 'U'.", phoneticAudioCue: "سَمِيعُ" },
        { id: "q-3-30", arabic: "يُوْسُفُ", correctAnswer: "Yuu - Su - Fu", options: ["Yuu - Su - Fu", "Yu - Su - Fu", "Yuu - Suu - Fu", "Yuu - Su - Fuu"], explanation: "Yuu mad dhammah panjang 2 harakat, Su dan Fu pendek: 'Yuu - Su - Fu'.", phoneticAudioCue: "يُوسُفُ" }
      ]
    }
  ]
};
`;

fs.writeFileSync(path.resolve('src/data/iqro3.ts'), content, 'utf8');
console.log('Iqro 3 updated with improved phonetic cues!');
