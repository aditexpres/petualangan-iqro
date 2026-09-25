import fs from 'fs';
import path from 'path';

const content = `import type { IqroVolume } from './types';

export const iqro6Data: IqroVolume = {
  id: 6,
  title: "Iqro 6",
  subtitle: "Hukum Tajwid Lengkap & Membaca Al-Qur'an",
  color: "from-teal-500 to-emerald-700",
  badgeColor: "bg-teal-600",
  icon: "📖",
  description: "Tingkat akhir: Hukum Nun Mati/Tanwin, Mad Panjang 4-6 Harakat, hingga lancar membaca ayat Al-Qur'an.",
  stages: [
    {
      id: "iqro6-s1",
      stageNumber: 1,
      title: "Tahap 1: Hukum Idzhar & Ikhfa",
      description: "Membaca jelas tanpa dengung (Idzhar) atau samar mendengung (Ikhfa)",
      questions: [
        { id: "q-6-1", arabic: "مِنْ خَوْفٍ", correctAnswer: "Min Khowf (Idzhar / Nun jelas)", options: ["Min Khowf (Idzhar / Nun jelas)", "Ming Khowf (Ikhfa)", "Mik Khowf", "Mim Khowf"], explanation: "Nun sukun bertemu Kho dibaca jelas tanpa dengung (Idzhar Halqi).", phoneticAudioCue: "مِنْ خَوْفٍ" },
        { id: "q-6-2", arabic: "مِنْ قَبْلُ", correctAnswer: "Ming Qoblu (Ikhfa / Samar dengung)", options: ["Ming Qoblu (Ikhfa / Samar dengung)", "Min Qoblu (Jelas)", "Miq Qoblu", "Mim Qoblu"], explanation: "Nun sukun bertemu Qof dibaca samar berdengung tebal (Ikhfa Haqiqi).", phoneticAudioCue: "مِنْ قَبْلُ" },
        { id: "q-6-3", arabic: "كُنْتُمْ", correctAnswer: "Kung - Tum (Ikhfa)", options: ["Kung - Tum (Ikhfa)", "Kun - Tum (Jelas)", "Kut - Tum", "Kum - Tum"], explanation: "Nun sukun bertemu Ta dibaca samar mendengung: 'Kung-tum'.", phoneticAudioCue: "كُنْتُمْ" },
        { id: "q-6-4", arabic: "يَنْهَوْنَ", correctAnswer: "Yan - Hawna (Idzhar)", options: ["Yan - Hawna (Idzhar)", "Yang - Hawna", "Yah - Hawna", "Yam - Hawna"], explanation: "Nun sukun bertemu Ha dibaca jelas tanpa dengung: 'Yan-hawna'.", phoneticAudioCue: "يَنْهَوْنَ" },
        { id: "q-6-5", arabic: "اَنْعَمْتَ", correctAnswer: "An - 'Am - Ta (Idzhar)", options: ["An - 'Am - Ta (Idzhar)", "Ang - 'Am - Ta", "Am - 'Am - Ta", "A - 'Am - Ta"], explanation: "Nun sukun bertemu 'Ain dibaca jelas (Idzhar): 'An-'am-ta'.", phoneticAudioCue: "أَنْعَمْتَ" },
        { id: "q-6-6", arabic: "مِنْ كُلِّ", correctAnswer: "Ming - Kulli (Ikhfa)", options: ["Ming - Kulli (Ikhfa)", "Min - Kulli (Jelas)", "Mik - Kulli", "Mil - Kulli"], explanation: "Nun sukun bertemu Kaf disamarkan ke dengung: 'Ming-kulli'.", phoneticAudioCue: "مِنْ كُلِّ" },
        { id: "q-6-7", arabic: "عَلِيْمٌ حَكِيْمٌ", correctAnswer: "'Aliimun Hakiim (Idzhar Tanwin)", options: ["'Aliimun Hakiim (Idzhar Tanwin)", "'Aliimung Hakiim", "'Aliimuk Hakiim", "'Aliimu Hakiim"], explanation: "Dhammatain bertemu Ha dibaca jelas tanpa dengung: ''Aliimun Hakiim'.", phoneticAudioCue: "عَلِيمٌ حَكِيمٌ" },
        { id: "q-6-8", arabic: "مَنْ شَاءَ", correctAnswer: "Man Syaa-a (Ikhfa samar)", options: ["Man Syaa-a (Ikhfa samar)", "Man Syaa-a (Jelas)", "Mas Syaa-a", "Mam Syaa-a"], explanation: "Nun sukun bertemu Syin disamarkan dengan dengung: 'Man Syaa-a'.", phoneticAudioCue: "مَنْ شَاءَ" },
        { id: "q-6-9", arabic: "كِرَامًا كَاتِبِيْنَ", correctAnswer: "Kirooman Kaatibiin (Ikhfa Tanwin)", options: ["Kirooman Kaatibiin (Ikhfa Tanwin)", "Kirooman Kaatibiin (Jelas)", "Kiroorak Kaatibiin", "Kirooma Kaatibiin"], explanation: "Tanwin bertemu Kaf dibaca samar mendengung: 'Kirooman Kaatibiin'.", phoneticAudioCue: "كِرَامًا كَاتِبِينَ" },
        { id: "q-6-10", arabic: "عَذَابٌ اَلِيْمٌ", correctAnswer: "'Adzaabun Aliim (Idzhar Tanwin)", options: ["'Adzaabun Aliim (Idzhar Tanwin)", "'Adzaabung Aliim", "'Adzaabu Aliim", "'Adzaabul Aliim"], explanation: "Tanwin bertemu Hamzah dibaca jelas tanpa dengung: ''Adzaabun Aliim'.", phoneticAudioCue: "عَذَابٌ أَلِيمٌ" }
      ]
    },
    {
      id: "iqro6-s2",
      stageNumber: 2,
      title: "Tahap 2: Idgham & Iqlab",
      description: "Meleburkan bunyi ke huruf lain dan mengubah bunyi Nun/Tanwin menjadi Mim",
      questions: [
        { id: "q-6-11", arabic: "مَنْ يَّقُوْلُ", correctAnswer: "May-yaquulu (Idgham Bighunnah)", options: ["May-yaquulu (Idgham Bighunnah)", "Man-yaquulu (Jelas)", "Mam-yaquulu", "Mang-yaquulu"], explanation: "Nun sukun bertemu Ya melebur disertai dengung: 'May-yaquulu'.", phoneticAudioCue: "مَيَّقُولُ" },
        { id: "q-6-12", arabic: "مِنْ رَّبِّهِمْ", correctAnswer: "Mir-robbihim (Idgham Bilaghunnah)", options: ["Mir-robbihim (Idgham Bilaghunnah)", "Min-robbihim (Jelas)", "Ming-robbihim", "Mim-robbihim"], explanation: "Nun sukun bertemu Ro melebur total tanpa dengung: 'Mir-robbihim'.", phoneticAudioCue: "مِرَّبِّهِمْ" },
        { id: "q-6-13", arabic: "مِنْ بَعْدِ", correctAnswer: "Mim-ba'di (Iqlab: N berubah jadi M)", options: ["Mim-ba'di (Iqlab: N berubah jadi M)", "Min-ba'di (Tetap N)", "Ming-ba'di", "Mib-ba'di"], explanation: "Nun sukun bertemu Ba berubah suaranya menjadi Mim: 'Mim-ba'di'.", phoneticAudioCue: "مِمْبَعْدِ" },
        { id: "q-6-14", arabic: "اَنْبِئْهُمْ", correctAnswer: "Am-bi'-hum (Iqlab)", options: ["Am-bi'-hum (Iqlab)", "An-bi'-hum", "Ang-bi'-hum", "Ab-bi'-hum"], explanation: "Nun sukun bertemu Ba di dalam satu kata berubah jadi Mim: 'Am-bi'-hum'.", phoneticAudioCue: "أَمْبِئْهُمْ" },
        { id: "q-6-15", arabic: "مِنْ وَّالٍ", correctAnswer: "Miw-waal (Idgham Bighunnah)", options: ["Miw-waal (Idgham Bighunnah)", "Min-waal", "Ming-waal", "Mil-waal"], explanation: "Nun sukun melebur ke Wawu disertai dengung: 'Miw-waal'.", phoneticAudioCue: "مِوَّالٍ" },
        { id: "q-6-16", arabic: "مِنْ مَّالٍ", correctAnswer: "Mim-maalin (Idgham Bighunnah)", options: ["Mim-maalin (Idgham Bighunnah)", "Min-maalin", "Ming-maalin", "Mil-maalin"], explanation: "Nun sukun bertemu Mim melebur disertai dengung: 'Mim-maalin'.", phoneticAudioCue: "مِمَّالٍ" },
        { id: "q-6-17", arabic: "عَمَدٍ مُّمَدَّدَةٍ", correctAnswer: "'Amadim Mumaddadah (Idgham Tanwin)", options: ["'Amadim Mumaddadah (Idgham Tanwin)", "'Amadin Mumaddadah", "'Amading Mumaddadah", "'Amadid Mumaddadah"], explanation: "Tanwin bertemu Mim melebur disertai dengung: ''Amadim Mumaddadah'.", phoneticAudioCue: "عَمَدِمْ مُمَدَّدَةٍ" },
        { id: "q-6-18", arabic: "هُدًى لِّلْمُتَّقِيْنَ", correctAnswer: "Hudal Lil-muttaqiin (Idgham Bilaghunnah)", options: ["Hudal Lil-muttaqiin (Idgham Bilaghunnah)", "Hudan Lil-muttaqiin", "Hudang Lil-muttaqiin", "Huday Lil-muttaqiin"], explanation: "Tanwin bertemu Lam melebur tanpa dengung: 'Hudal Lil-muttaqiin'.", phoneticAudioCue: "هُدَلْ لِلْمُتَّقِينَ" },
        { id: "q-6-19", arabic: "سَمِيْعٌ بَصِيْرٌ", correctAnswer: "Samii'um Bashiir (Iqlab Tanwin)", options: ["Samii'um Bashiir (Iqlab Tanwin)", "Samii'un Bashiir", "Samii'ung Bashiir", "Samii'ub Bashiir"], explanation: "Tanwin bertemu Ba berubah suaranya menjadi Mim: 'Samii'um Bashiir'.", phoneticAudioCue: "سَمِيعُمْ بَصِيرٌ" },
        { id: "q-6-20", arabic: "خَيْرًا يَّرَهُ", correctAnswer: "Khairoy Yaroh (Idgham Tanwin)", options: ["Khairoy Yaroh (Idgham Tanwin)", "Khairon Yaroh", "Khairang Yaroh", "Khairam Yaroh"], explanation: "Tanwin bertemu Ya melebur disertai dengung: 'Khairoy Yaroh'.", phoneticAudioCue: "خَيْرَيْ يَرَهُ" }
      ]
    },
    {
      id: "iqro6-s3",
      stageNumber: 3,
      title: "Tahap 3: Membaca Potongan Ayat Al-Qur'an",
      description: "Praktek membaca ayat-ayat Al-Qur'an dengan tartil dan tajwid yang benar",
      questions: [
        { id: "q-6-21", arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ", correctAnswer: "Qul huwalloohu ahad", options: ["Qul huwalloohu ahad", "Qul huwalloohu ahadun", "Qul hualohu ahad", "Qul huwallohi ahad"], explanation: "Surat Al-Ikhlas ayat 1: 'Qul Huwalloohu Ahad' (waqaf memantulkan Dal).", phoneticAudioCue: "قُلْ هُوَ اللَّهُ أَحَدْ" },
        { id: "q-6-22", arabic: "إِذَا جَاءَ نَصْرُ اللَّهِ", correctAnswer: "Idzaa jaa-a nashrullooh", options: ["Idzaa jaa-a nashrullooh", "Idza ja nashrulloh", "Idzaa jaa nashrullooh", "Idzaa jaa-an nashrullooh"], explanation: "Mad Wajib Muttashil pada 'Jaa-a' dibaca panjang 4-5 ketukan: 'Idzaa Jaa-a Nashrullooh'.", phoneticAudioCue: "إِذَا جَاءَ نَصْرُ اللَّهِ" },
        { id: "q-6-23", arabic: "فَصَلِّ لِرَبِّكَ وَانْحَرْ", correctAnswer: "Fa sholli lirobbika wanhar", options: ["Fa sholli lirobbika wanhar", "Fa sholli lirobbika wa inhar", "Fa sholi lirobika wanhar", "Fa sholli lirobbika wan haro"], explanation: "Surat Al-Kautsar ayat 2: Tasydid pada Lam dan Ba, Nun sukun idzhar jelas.", phoneticAudioCue: "فَصَلِّ لِرَبِّكَ وَانْحَرْ" },
        { id: "q-6-24", arabic: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ", correctAnswer: "Innaa a'thoynaakal-kautsar", options: ["Innaa a'thoynaakal-kautsar", "Inna a'thoynakal kautsar", "Innaa a'thoyna kal kautsar", "Innaa aghtoynaakal-kautsar"], explanation: "Ghunnah pada Innaa, Mad Jaiz Munfashil, Tho sukun membal: 'Innaa a'thoynaakal-kautsar'.", phoneticAudioCue: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرْ" },
        { id: "q-6-25", arabic: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ", correctAnswer: "Qul a'uudzu birobbil-falaq", options: ["Qul a'uudzu birobbil-falaq", "Qul a'udu birobbil falaq", "Kul a'uudzu birobbil falaq", "Qul a'uudzu birobbi falaq"], explanation: "Surat Al-Falaq ayat 1: 'Qul a'uudzu birobbil-falaq' (Qof waqaf membal kuat).", phoneticAudioCue: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقْ" },
        { id: "q-6-26", arabic: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ", correctAnswer: "Qul a'uudzu birobbin-naas", options: ["Qul a'uudzu birobbin-naas", "Qul a'udzu birobbil naas", "Kul a'uudzu birobbin naas", "Qul a'uudzu birobbil naasi"], explanation: "Surat An-Nas ayat 1: Ghunnah pada An-Naas dan Mad Aridh Lissukun.", phoneticAudioCue: "قُلْ أَعُوذُ بِرَبِّ النَّاسْ" },
        { id: "q-6-27", arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", correctAnswer: "Alhamdu lillaahi robbil-'aalamiin", options: ["Alhamdu lillaahi robbil-'aalamiin", "Alhamdu lillahi robbil alamiin", "Alhamdu lilaahi robbil aalamiin", "Elhamdu lillaahi robbil aalamiin"], explanation: "Surat Al-Fatihah ayat 2: 'Alhamdu lillaahi robbil-'aalamiin'.", phoneticAudioCue: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينْ" },
        { id: "q-6-28", arabic: "مَالِكِ يَوْمِ الدِّينِ", correctAnswer: "Maaliki yawmid-diin", options: ["Maaliki yawmid-diin", "Maliki yaumid diin", "Maaliki yaumil diin", "Maaliki yawmid diini"], explanation: "Surat Al-Fatihah ayat 4: 'Maaliki yawmid-diin'.", phoneticAudioCue: "مَالِكِ يَوْمِ الدِّينْ" },
        { id: "q-6-29", arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", correctAnswer: "Iyyaaka na'budu wa iyyaaka nasta'iin", options: ["Iyyaaka na'budu wa iyyaaka nasta'iin", "Iyaka na'budu wa iyaka nasta'iin", "Iyyaaka nabudu wa iyyaaka nastaiin", "Iyyaaka na'budu wa iyaaka nasta'iin"], explanation: "Surat Al-Fatihah ayat 5: Tasydid pada Ya di kedua kata Iyyaaka.", phoneticAudioCue: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينْ" },
        { id: "q-6-30", arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", correctAnswer: "Ihdinash-shiroothol-mustaqiim", options: ["Ihdinash-shiroothol-mustaqiim", "Ihdinas siroothol mustaqiim", "Ihdinash shirotol mustaqim", "Ihdina as-shiroothol mustaqiim"], explanation: "Surat Al-Fatihah ayat 6: Shod tebal dan Tho tebal: 'Ihdinash-shiroothol-mustaqiim'.", phoneticAudioCue: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمْ" }
      ]
    }
  ]
};
`;

fs.writeFileSync(path.resolve('src/data/iqro6.ts'), content, 'utf8');
console.log('Iqro 6 updated with accurate tajwid phonetic cues!');
