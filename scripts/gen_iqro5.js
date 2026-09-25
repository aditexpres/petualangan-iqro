import fs from 'fs';
import path from 'path';

const content = `import type { IqroVolume } from './types';

export const iqro5Data: IqroVolume = {
  id: 5,
  title: "Iqro 5",
  subtitle: "Tasydid (Syaddah), Alif Lam, & Cara Waqaf",
  color: "from-rose-500 to-pink-600",
  badgeColor: "bg-rose-500",
  icon: "🌺",
  description: "Membaca huruf bertasydid (ditekan), Alif Lam Syamsiyah/Qamariyah, dan berhenti (waqaf).",
  stages: [
    {
      id: "iqro5-s1",
      stageNumber: 1,
      title: "Tahap 1: Huruf Bertasydid (Syaddah)",
      description: "Tanda gigi tiga ditekan seperti huruf dobel dan ditahan dengung (ghunnah)",
      questions: [
        { id: "q-5-1", arabic: "رَبَّنَا", correctAnswer: "Rob - Ba - Naa", options: ["Rob - Ba - Naa", "Ro - Ba - Naa", "Rob - Ban - Naa", "Ro - Baa - Na"], explanation: "Huruf Ba ditekan karena bertasydid: 'Rob-ba-naa'.", phoneticAudioCue: "رَبَّنَا" },
        { id: "q-5-2", arabic: "اِنَّ", correctAnswer: "In - Na (Berdengung / Ghunnah)", options: ["In - Na (Berdengung / Ghunnah)", "I - Na (Pendek)", "In - An", "Innaa (Panjang)"], explanation: "Nun bertasydid wajib ditahan dengung 2 harakat: 'In-na'.", phoneticAudioCue: "إِنَّ" },
        { id: "q-5-3", arabic: "مُحَمَّدٌ", correctAnswer: "Mu - Ham - Ma - Dun", options: ["Mu - Ham - Ma - Dun", "Mu - Ha - Ma - Dun", "Mu - Khaa - Dun", "Mu - Ham - Dun"], explanation: "Mim bertasydid ditekan dan berdengung: 'Mu - Ham - Ma - Dun'.", phoneticAudioCue: "مُحَمَّدٌ" },
        { id: "q-5-4", arabic: "ثُمَّ", correctAnswer: "Tsum - Ma (Berdengung / Ghunnah)", options: ["Tsum - Ma (Berdengung / Ghunnah)", "Tsu - Ma", "Tsum - An", "Tum - Ma"], explanation: "Mim bertasydid ghunnah musyaddadah ditahan dengung: 'Tsum-ma'.", phoneticAudioCue: "ثُمَّ" },
        { id: "q-5-5", arabic: "عَمَّ", correctAnswer: "'Am - Ma (Berdengung)", options: ["'Am - Ma (Berdengung)", "A - Ma", "'Am - An", "'Am - Maa"], explanation: "Mim bertasydid ditahan dengung 2 harakat: ''Am-ma'.", phoneticAudioCue: "عَمَّ" },
        { id: "q-5-6", arabic: "كَلَّا", correctAnswer: "Kal - Laa", options: ["Kal - Laa", "Ka - Laa", "Kal - La", "Ka - La"], explanation: "Lam bertasydid ditekan lalu dipanjangkan 2 harakat: 'Kal-laa'.", phoneticAudioCue: "كَلَّا" },
        { id: "q-5-7", arabic: "قَدَّمَ", correctAnswer: "Qod - Da - Ma", options: ["Qod - Da - Ma", "Qo - Da - Ma", "Qod - Dam", "Kod - Da - Ma"], explanation: "Dal bertasydid ditekan mantap: 'Qod-da-ma'.", phoneticAudioCue: "قَدَّمَ" },
        { id: "q-5-8", arabic: "نَعَّمَ", correctAnswer: "Na' - 'A - Ma", options: ["Na' - 'A - Ma", "Na - 'A - Ma", "Na' - Am", "Na - 'Am - Ma"], explanation: "'Ain bertasydid ditekan di tengah tenggorokan: 'Na'-'a-ma'.", phoneticAudioCue: "نَعَّمَ" },
        { id: "q-5-9", arabic: "حَقًّا", correctAnswer: "Haq - Qon", options: ["Haq - Qon", "Ha - Qon", "Haq - Qan", "Hak - Kan"], explanation: "Qof bertasydid ditekan kuat lalu berharakat fathatain: 'Haq-qon'.", phoneticAudioCue: "حَقًّا" },
        { id: "q-5-10", arabic: "سَبِّحْ", correctAnswer: "Sab - Bih", options: ["Sab - Bih", "Sa - Bih", "Sab - Bi", "Sab - Bah"], explanation: "Ba kasrah bertasydid, Ha sukun di akhir: 'Sab-bih'.", phoneticAudioCue: "سَبِّحْ" }
      ]
    },
    {
      id: "iqro5-s2",
      stageNumber: 2,
      title: "Tahap 2: Alif Lam Qamariyah & Syamsiyah",
      description: "Kapan huruf Lam dibaca jelas (Qamariyah) atau melebur (Syamsiyah)",
      questions: [
        { id: "q-5-11", arabic: "اَلْقَمَرُ", correctAnswer: "Al - Qomaru (Lam dibaca jelas)", options: ["Al - Qomaru (Lam dibaca jelas)", "Aq - Qomaru (Melebur)", "A - Qomaru", "El - Qomaru"], explanation: "Alif Lam Qamariyah: huruf Lam dibaca jelas 'Al-Qomaru'.", phoneticAudioCue: "اَلْقَمَرُ" },
        { id: "q-5-12", arabic: "اَلشَّمْسُ", correctAnswer: "Asy - Syamsu (Lam melebur ke Syin)", options: ["Asy - Syamsu (Lam melebur ke Syin)", "Al - Syamsu (Jelas)", "A - Syamsu", "Alas - Syamsu"], explanation: "Alif Lam Syamsiyah: huruf Lam melebur ke Syin: 'Asy-Syamsu'.", phoneticAudioCue: "اَلشَّمْسُ" },
        { id: "q-5-13", arabic: "اَلصَّلَاةُ", correctAnswer: "Ash - Sholaatu", options: ["Ash - Sholaatu", "Al - Sholaatu", "A - Sholaatu", "As - Salatu"], explanation: "Alif Lam Syamsiyah langsung masuk ke Shod bertasydid: 'Ash - Sholaatu'.", phoneticAudioCue: "اَلصَّلَاةُ" },
        { id: "q-5-14", arabic: "اَلْكِتَابُ", correctAnswer: "Al - Kitaabu (Lam jelas)", options: ["Al - Kitaabu (Lam jelas)", "Ak - Kitaabu (Melebur)", "A - Kitaabu", "El - Kitaabu"], explanation: "Alif Lam Qamariyah: Lam sukun dibaca jelas 'Al-Kitaabu'.", phoneticAudioCue: "اَلْكِتَابُ" },
        { id: "q-5-15", arabic: "اَلرَّحْمٰنُ", correctAnswer: "Ar - Rohmaanu (Melebur ke Ro)", options: ["Ar - Rohmaanu (Melebur ke Ro)", "Al - Rohmaanu (Jelas)", "A - Rohmaanu", "Alas - Rohmaanu"], explanation: "Alif Lam Syamsiyah melebur ke Ro bertasydid: 'Ar-Rohmaanu'.", phoneticAudioCue: "اَلرَّحْمَنُ" },
        { id: "q-5-16", arabic: "اَلْغَفُوْرُ", correctAnswer: "Al - Gho-fuu-ru (Lam jelas)", options: ["Al - Gho-fuu-ru (Lam jelas)", "Ag - Gho-fuu-ru", "A - Gho-fuu-ru", "El - Gho-fuu-ru"], explanation: "Alif Lam Qamariyah: Lam dibaca jelas: 'Al-Ghofuuru'.", phoneticAudioCue: "اَلْغَفُورُ" },
        { id: "q-5-17", arabic: "اَلنَّاسُ", correctAnswer: "An - Naasu (Melebur & Berdengung)", options: ["An - Naasu (Melebur & Berdengung)", "Al - Naasu (Jelas)", "A - Naasu", "Alas - Naasu"], explanation: "Alif Lam Syamsiyah melebur ke Nun disertai dengung: 'An-Naasu'.", phoneticAudioCue: "اَلنَّاسُ" },
        { id: "q-5-18", arabic: "اَلْمَلِكُ", correctAnswer: "Al - Maliku (Lam jelas)", options: ["Al - Maliku (Lam jelas)", "Am - Maliku", "A - Maliku", "El - Maliku"], explanation: "Alif Lam Qamariyah: 'Al-Maliku'.", phoneticAudioCue: "اَلْمَلِكُ" },
        { id: "q-5-19", arabic: "اَلسَّلَامُ", correctAnswer: "As - Salaamu (Melebur ke Sin)", options: ["As - Salaamu (Melebur ke Sin)", "Al - Salaamu (Jelas)", "A - Salaamu", "El - Salaamu"], explanation: "Alif Lam Syamsiyah melebur ke Sin: 'As-Salaamu'.", phoneticAudioCue: "اَلسَّلَامُ" },
        { id: "q-5-20", arabic: "اَلْفَجْرُ", correctAnswer: "Al - Fajru (Lam jelas)", options: ["Al - Fajru (Lam jelas)", "Af - Fajru", "A - Fajru", "El - Fajru"], explanation: "Alif Lam Qamariyah: 'Al-Fajru'.", phoneticAudioCue: "اَلْفَجْرُ" }
      ]
    },
    {
      id: "iqro5-s3",
      stageNumber: 3,
      title: "Tahap 3: Cara Berhenti (Waqaf)",
      description: "Harakat hidup di akhir kalimat disukunkan saat berhenti (waqaf)",
      questions: [
        { id: "q-5-21", arabic: "فَلَقٍ (Waqaf)", correctAnswer: "Falaq (Qof disukunkan & membal)", options: ["Falaq (Qof disukunkan & membal)", "Falaqin (Tetap tanwin)", "Falaqi", "Falaqo"], explanation: "Saat waqaf, tanwin kasrah di akhir menjadi sukun dan Qalqalah: 'Falaq'.", phoneticAudioCue: "فَلَقْ" },
        { id: "q-5-22", arabic: "رَحْمَةٌ (Waqaf)", correctAnswer: "Rohmah (Berubah jadi bunyi H sukun)", options: ["Rohmah (Berubah jadi bunyi H sukun)", "Rohmat", "Rohmatun", "Rohma"], explanation: "Ta Marbuthah (ة) saat waqaf berubah suaranya menjadi Ha sukun: 'Rohmah'.", phoneticAudioCue: "رَحْمَهْ" },
        { id: "q-5-23", arabic: "اَحَدٌ (Waqaf)", correctAnswer: "Ahad (Dal disukunkan & membal)", options: ["Ahad (Dal disukunkan & membal)", "Ahadun", "Ahada", "Ahadi"], explanation: "Dal di akhir disukunkan dan memantul kuat (qalqalah kubra): 'Ahad'.", phoneticAudioCue: "أَحَدْ" },
        { id: "q-5-24", arabic: "جَنَّةٌ (Waqaf)", correctAnswer: "Jannah (Ta marbuthah jadi Ha)", options: ["Jannah (Ta marbuthah jadi Ha)", "Jannat", "Jannatun", "Janna"], explanation: "Ta marbuthah saat waqaf menjadi bunyi Ha sukun: 'Jannah'.", phoneticAudioCue: "جَنَّهْ" },
        { id: "q-5-25", arabic: "عَلَقٍ (Waqaf)", correctAnswer: "'Alaq (Qof membal)", options: ["'Alaq (Qof membal)", "'Alaqin", "'Alaqi", "Alaq"], explanation: "Qof di akhir disukunkan dan memantul: ''Alaq'.", phoneticAudioCue: "عَلَقْ" },
        { id: "q-5-26", arabic: "خَبِيْرٌ (Waqaf)", correctAnswer: "Khabiir (Mad Aridh Lissukun)", options: ["Khabiir (Mad Aridh Lissukun)", "Khabiirun", "Khabiira", "Khabir"], explanation: "Mad bertemu huruf sukun karena waqaf dibaca panjang 2, 4, atau 6 harakat: 'Khabiir'.", phoneticAudioCue: "خَبِيرْ" },
        { id: "q-5-27", arabic: "مُسْتَقِيْمٌ (Waqaf)", correctAnswer: "Mustaqiim (Mad Aridh)", options: ["Mustaqiim (Mad Aridh)", "Mustaqiimun", "Mustaqiima", "Mustaqim"], explanation: "Bisa dipanjangkan sampai 6 ketukan saat waqaf: 'Mustaqiim'.", phoneticAudioCue: "مُسْتَقِيمْ" },
        { id: "q-5-28", arabic: "قُرَيْشٍ (Waqaf)", correctAnswer: "Quroiysy (Mad Liin)", options: ["Quroiysy (Mad Liin)", "Quroiysyin", "Quraisya", "Quraisy"], explanation: "Huruf liin sebelum huruf mati saat waqaf dibaca lembut memanjang: 'Quroiysy'.", phoneticAudioCue: "قُرَيْشْ" },
        { id: "q-5-29", arabic: "صَمَدُ (Waqaf)", correctAnswer: "Shomad (Dal membal)", options: ["Shomad (Dal membal)", "Shomadu", "Shomadun", "Samad"], explanation: "Dal berharakat dhammah saat waqaf disukunkan dan membal: 'Shomad'.", phoneticAudioCue: "صَمَدْ" },
        { id: "q-5-30", arabic: "كَوْثَرَ (Waqaf)", correctAnswer: "Kowtsar (Ro sukun)", options: ["Kowtsar (Ro sukun)", "Kowtsaro", "Kautsarun", "Kautsar"], explanation: "Ro di akhir disukunkan saat waqaf: 'Kowtsar'.", phoneticAudioCue: "كَوْثَرْ" }
      ]
    }
  ]
};
`;

fs.writeFileSync(path.resolve('src/data/iqro5.ts'), content, 'utf8');
console.log('Iqro 5 updated: 30 questions (10 per stage)!');
