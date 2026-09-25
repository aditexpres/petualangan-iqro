import fs from 'fs';
import path from 'path';

const content = `import type { IqroVolume } from './types';

export const iqro1Data: IqroVolume = {
  id: 1,
  title: "Iqro 1",
  subtitle: "Mengenal 29 Huruf Hijaiyah Berharakat Fathah",
  color: "from-emerald-400 to-green-600",
  badgeColor: "bg-emerald-500",
  icon: "🌱",
  description: "Pengenalan 29 huruf Hijaiyah tunggal berharakat Fathah (bunyi -a) dari Alif hingga Ya.",
  stages: [
    {
      id: "iqro1-s1",
      stageNumber: 1,
      title: "Tahap 1: Huruf ا - ب - ت - ث",
      description: "Mengenal huruf Alif, Ba, Ta, Tsa dengan bunyi Fathah (A, Ba, Ta, Tsa)",
      questions: [
        { id: "q-1-1", arabic: "اَ", correctAnswer: "A", options: ["A", "Ba", "Ta", "Tsa"], explanation: "Huruf Alif berharakat Fathah dibaca pendek 'A'.", phoneticAudioCue: "أَ" },
        { id: "q-1-2", arabic: "بَ", correctAnswer: "Ba", options: ["Ta", "Ba", "A", "Ja"], explanation: "Huruf Ba memiliki 1 titik di bawah, dibaca 'Ba'.", phoneticAudioCue: "بَا" },
        { id: "q-1-3", arabic: "تَ", correctAnswer: "Ta", options: ["Tsa", "Ba", "Ta", "Da"], explanation: "Huruf Ta memiliki 2 titik di atas, dibaca 'Ta'.", phoneticAudioCue: "تَا" },
        { id: "q-1-4", arabic: "ثَ", correctAnswer: "Tsa", options: ["Ta", "Tsa", "Sa", "Sya"], explanation: "Huruf Tsa memiliki 3 titik di atas, ujung lidah digigit sedikit: 'Tsa'.", phoneticAudioCue: "ثَا" },
        { id: "q-1-5", arabic: "بَ - تَ", correctAnswer: "Ba - Ta", options: ["Ba - Ta", "Ta - Ba", "A - Ba", "Tsa - Ta"], explanation: "Gabungan dua huruf berharakat fathah dibaca pendek: 'Ba - Ta'.", phoneticAudioCue: "بَا ، تَا" },
        { id: "q-1-6", arabic: "تَ - بَ - اَ", correctAnswer: "Ta - Ba - A", options: ["Ba - Ta - A", "Ta - Ba - A", "A - Ba - Ta", "Tsa - Ba - A"], explanation: "Dibaca satu per satu dengan jelas: 'Ta - Ba - A'.", phoneticAudioCue: "تَا ، بَا ، أَ" },
        { id: "q-1-7", arabic: "اَ - بَ - ثَ", correctAnswer: "A - Ba - Tsa", options: ["A - Ba - Tsa", "A - Ta - Tsa", "Ba - A - Tsa", "Tsa - Ba - A"], explanation: "Alif, Ba, Tsa berharakat fathah dibaca: 'A - Ba - Tsa'.", phoneticAudioCue: "أَ ، بَا ، ثَا" },
        { id: "q-1-8", arabic: "ثَ - تَ - بَ", correctAnswer: "Tsa - Ta - Ba", options: ["Tsa - Ta - Ba", "Ta - Tsa - Ba", "Ba - Ta - Tsa", "Tsa - Ba - Ta"], explanation: "Tsa, Ta, Ba dibaca: 'Tsa - Ta - Ba'.", phoneticAudioCue: "ثَا ، تَا ، بَا" },
        { id: "q-1-9", arabic: "بَ - اَ - تَ", correctAnswer: "Ba - A - Ta", options: ["Ba - A - Ta", "A - Ba - Ta", "Ba - Ta - A", "Ta - A - Ba"], explanation: "Ba, Alif, Ta dibaca: 'Ba - A - Ta'.", phoneticAudioCue: "بَا ، أَ ، تَا" },
        { id: "q-1-10", arabic: "ثَ - اَ - ثَ", correctAnswer: "Tsa - A - Tsa", options: ["Tsa - A - Tsa", "Ta - A - Ta", "Sa - A - Sa", "Tsa - Ba - Tsa"], explanation: "Tsa, Alif, Tsa dibaca: 'Tsa - A - Tsa'.", phoneticAudioCue: "ثَا ، أَ ، ثَا" }
      ]
    },
    {
      id: "iqro1-s2",
      stageNumber: 2,
      title: "Tahap 2: Huruf ج - ح - خ",
      description: "Mengenal huruf Jim, Ha, Kho di tenggorokan",
      questions: [
        { id: "q-1-11", arabic: "جَ", correctAnswer: "Ja", options: ["Ja", "Ha", "Kho", "Da"], explanation: "Huruf Jim memiliki titik di perut, dibaca 'Ja'.", phoneticAudioCue: "جَا" },
        { id: "q-1-12", arabic: "حَ", correctAnswer: "Ha (Bersih)", options: ["Ha (Bersih)", "Kho", "Ja", "Ha (Besar)"], explanation: "Huruf Ha tanpa titik, bunyi bersih keluar dari tengah tenggorokan: 'Ha'.", phoneticAudioCue: "حَا" },
        { id: "q-1-13", arabic: "خَ", correctAnswer: "Kho", options: ["Ja", "Kho", "Gho", "Qo"], explanation: "Huruf Kho memiliki titik di atas, bersuara agak mendengkur: 'Kho'.", phoneticAudioCue: "خَا" },
        { id: "q-1-14", arabic: "جَ - حَ - خَ", correctAnswer: "Ja - Ha - Kho", options: ["Ja - Ha - Kho", "Ha - Ja - Kho", "Kho - Ha - Ja", "Ja - Kho - Ha"], explanation: "Dibaca berurutan: 'Ja - Ha - Kho'.", phoneticAudioCue: "جَا ، حَا ، خَا" },
        { id: "q-1-15", arabic: "حَ - تَ - بَ", correctAnswer: "Ha - Ta - Ba", options: ["Ja - Ta - Ba", "Ha - Ta - Ba", "Kho - Ta - Ba", "Ha - Ba - Ta"], explanation: "Dibaca: 'Ha - Ta - Ba'.", phoneticAudioCue: "حَا ، تَا ، بَا" },
        { id: "q-1-16", arabic: "جَ - اَ - خَ", correctAnswer: "Ja - A - Kho", options: ["Ja - A - Kho", "Ja - Ha - Kho", "Kho - A - Ja", "Ja - A - Ha"], explanation: "Jim, Alif, Kho dibaca: 'Ja - A - Kho'.", phoneticAudioCue: "جَا ، أَ ، خَا" },
        { id: "q-1-17", arabic: "خَ - بَ - تَ", correctAnswer: "Kho - Ba - Ta", options: ["Kho - Ba - Ta", "Ja - Ba - Ta", "Kho - Ta - Ba", "Ha - Ba - Ta"], explanation: "Kho, Ba, Ta dibaca: 'Kho - Ba - Ta'.", phoneticAudioCue: "خَا ، بَا ، تَا" },
        { id: "q-1-18", arabic: "حَ - جَ - ثَ", correctAnswer: "Ha - Ja - Tsa", options: ["Ha - Ja - Tsa", "Ja - Ha - Tsa", "Ha - Ja - Ta", "Kho - Ja - Tsa"], explanation: "Ha, Jim, Tsa dibaca: 'Ha - Ja - Tsa'.", phoneticAudioCue: "حَا ، جَا ، ثَا" },
        { id: "q-1-19", arabic: "اَ - حَ - دَ", correctAnswer: "A - Ha - Da", options: ["A - Ha - Da", "A - Ja - Da", "A - Kho - Da", "Ha - A - Da"], explanation: "Alif, Ha, Dal dibaca: 'A - Ha - Da'.", phoneticAudioCue: "أَ ، حَا ، دَا" },
        { id: "q-1-20", arabic: "خَ - رَ - جَ", correctAnswer: "Kho - Ro - Ja", options: ["Kho - Ro - Ja", "Ha - Ro - Ja", "Kho - Da - Ja", "Gho - Ro - Ja"], explanation: "Kho, Ro, Jim dibaca: 'Kho - Ro - Ja'.", phoneticAudioCue: "خَا ، رَا ، جَا" }
      ]
    },
    {
      id: "iqro1-s3",
      stageNumber: 3,
      title: "Tahap 3: Huruf د - ذ - ر - ز - س - ش",
      description: "Mengenal Dal, Dzal, Ro, Zai, Sin, Syin",
      questions: [
        { id: "q-1-21", arabic: "دَ", correctAnswer: "Da", options: ["Da", "Dza", "Ro", "Ta"], explanation: "Huruf Dal tanpa titik, dibaca 'Da'.", phoneticAudioCue: "دَا" },
        { id: "q-1-22", arabic: "ذَ", correctAnswer: "Dza", options: ["Da", "Dza", "Za", "Zho"], explanation: "Huruf Dzal bertitik satu di atas, ujung lidah digigit sedikit: 'Dza'.", phoneticAudioCue: "ذَا" },
        { id: "q-1-23", arabic: "رَ", correctAnswer: "Ro", options: ["Ro", "Za", "Da", "Wa"], explanation: "Huruf Ro berharakat fathah dibaca tebal 'Ro'.", phoneticAudioCue: "رَا" },
        { id: "q-1-24", arabic: "زَ", correctAnswer: "Za", options: ["Ro", "Za", "Dza", "Sa"], explanation: "Huruf Zai ada titik di atasnya, berbunyi desis 'Za'.", phoneticAudioCue: "زَا" },
        { id: "q-1-25", arabic: "سَ", correctAnswer: "Sa", options: ["Sa", "Sya", "Tsa", "Sho"], explanation: "Huruf Sin bergigi tiga tanpa titik: 'Sa'.", phoneticAudioCue: "سَا" },
        { id: "q-1-26", arabic: "شَ", correctAnswer: "Sya", options: ["Sa", "Sya", "Sho", "Ja"], explanation: "Huruf Syin bertitik tiga di atas, angin menyebar: 'Sya'.", phoneticAudioCue: "شَا" },
        { id: "q-1-27", arabic: "دَ - رَ - سَ", correctAnswer: "Da - Ro - Sa", options: ["Da - Ro - Sa", "Dza - Ro - Sa", "Da - Za - Sa", "Ro - Da - Sa"], explanation: "Dal, Ro, Sin dibaca: 'Da - Ro - Sa'.", phoneticAudioCue: "دَا ، رَا ، سَا" },
        { id: "q-1-28", arabic: "زَ - رَ - عَ", correctAnswer: "Za - Ro - 'A", options: ["Za - Ro - 'A", "Dza - Ro - 'A", "Za - Da - 'A", "Ro - Za - 'A"], explanation: "Zai, Ro, 'Ain dibaca: 'Za - Ro - 'A'.", phoneticAudioCue: "زَا ، رَا ، عَا" },
        { id: "q-1-29", arabic: "سَ - جَ - دَ", correctAnswer: "Sa - Ja - Da", options: ["Sa - Ja - Da", "Sya - Ja - Da", "Sa - Ha - Da", "Sho - Ja - Da"], explanation: "Sin, Jim, Dal dibaca: 'Sa - Ja - Da'.", phoneticAudioCue: "سَا ، جَا ، دَا" },
        { id: "q-1-30", arabic: "شَ - كَ - رَ", correctAnswer: "Sya - Ka - Ro", options: ["Sya - Ka - Ro", "Sa - Ka - Ro", "Sya - Qo - Ro", "Ja - Ka - Ro"], explanation: "Syin, Kaf, Ro dibaca: 'Sya - Ka - Ro'.", phoneticAudioCue: "شَا ، كَا ، رَا" }
      ]
    },
    {
      id: "iqro1-s4",
      stageNumber: 4,
      title: "Tahap 4: Huruf ص - ض - ط - ظ - ع - غ",
      description: "Mengenal huruf tebal dan tenggorokan",
      questions: [
        { id: "q-1-31", arabic: "صَ", correctAnswer: "Sho (Tebal)", options: ["Sho (Tebal)", "Sa", "Dho", "Tho"], explanation: "Huruf Shod dibaca tebal membulat 'Sho'.", phoneticAudioCue: "صَا" },
        { id: "q-1-32", arabic: "ضَ", correctAnswer: "Dho (Tebal)", options: ["Dho (Tebal)", "Sho", "Da", "Zho"], explanation: "Huruf Dhod bertitik satu, tepi lidah ke geraham: 'Dho'.", phoneticAudioCue: "ضَا" },
        { id: "q-1-33", arabic: "طَ", correctAnswer: "Tho (Tebal)", options: ["Tho (Tebal)", "Ta", "Zho", "Dho"], explanation: "Huruf Tho dibaca tebal kuat 'Tho'.", phoneticAudioCue: "طَا" },
        { id: "q-1-34", arabic: "ظَ", correctAnswer: "Zho (Tebal)", options: ["Zho (Tebal)", "Dza", "Za", "Tho"], explanation: "Huruf Zho bertitik di atas, dibaca tebal 'Zho'.", phoneticAudioCue: "ظَا" },
        { id: "q-1-35", arabic: "عَ", correctAnswer: "'A ('Ain)", options: ["'A ('Ain)", "A (Alif)", "Gho", "Ha"], explanation: "Huruf 'Ain keluar dari tengah tenggorokan: ''A'.", phoneticAudioCue: "عَا" },
        { id: "q-1-36", arabic: "غَ", correctAnswer: "Gho", options: ["Gho", "'A", "Kho", "Qo"], explanation: "Huruf Ghoin bertitik satu di atas: 'Gho'.", phoneticAudioCue: "غَا" },
        { id: "q-1-37", arabic: "صَ - بَ - رَ", correctAnswer: "Sho - Ba - Ro", options: ["Sho - Ba - Ro", "Sa - Ba - Ro", "Dho - Ba - Ro", "Sho - Ta - Ro"], explanation: "Shod, Ba, Ro dibaca: 'Sho - Ba - Ro'.", phoneticAudioCue: "صَا ، بَا ، رَا" },
        { id: "q-1-38", arabic: "ضَ - رَ - بَ", correctAnswer: "Dho - Ro - Ba", options: ["Dho - Ro - Ba", "Sho - Ro - Ba", "Da - Ro - Ba", "Dho - Za - Ba"], explanation: "Dhod, Ro, Ba dibaca: 'Dho - Ro - Ba'.", phoneticAudioCue: "ضَا ، رَا ، بَا" },
        { id: "q-1-39", arabic: "طَ - لَ - بَ", correctAnswer: "Tho - La - Ba", options: ["Tho - La - Ba", "Ta - La - Ba", "Tho - Ka - Ba", "Zho - La - Ba"], explanation: "Tho, Lam, Ba dibaca: 'Tho - La - Ba'.", phoneticAudioCue: "طَا ، لَا ، بَا" },
        { id: "q-1-40", arabic: "ظَ - لَ - مَ", correctAnswer: "Zho - La - Ma", options: ["Zho - La - Ma", "Tho - La - Ma", "Dza - La - Ma", "Zho - Ka - Ma"], explanation: "Zho, Lam, Mim dibaca: 'Zho - La - Ma'.", phoneticAudioCue: "ظَا ، لَا ، مَا" }
      ]
    },
    {
      id: "iqro1-s5",
      stageNumber: 5,
      title: "Tahap 5: Huruf ف - ق - ك - ل - م - ن - و - هـ - ي",
      description: "Menyelesaikan seluruh 29 huruf Hijaiyah",
      questions: [
        { id: "q-1-41", arabic: "فَ", correctAnswer: "Fa", options: ["Fa", "Qo", "Ka", "Ba"], explanation: "Huruf Fa bertitik satu di atas: 'Fa'.", phoneticAudioCue: "فَا" },
        { id: "q-1-42", arabic: "قَ", correctAnswer: "Qo (Tebal)", options: ["Qo (Tebal)", "Ka", "Fa", "Gho"], explanation: "Huruf Qof bertitik dua di atas, dibaca tebal 'Qo'.", phoneticAudioCue: "قَا" },
        { id: "q-1-43", arabic: "كَ", correctAnswer: "Ka", options: ["Ka", "Qo", "La", "Fa"], explanation: "Huruf Kaf dibaca ringan 'Ka'.", phoneticAudioCue: "كَا" },
        { id: "q-1-44", arabic: "لَ", correctAnswer: "La", options: ["La", "Ka", "A", "Ma"], explanation: "Huruf Lam dibaca 'La'.", phoneticAudioCue: "لَا" },
        { id: "q-1-45", arabic: "مَ", correctAnswer: "Ma", options: ["Ma", "Na", "Wa", "Ha"], explanation: "Huruf Mim merapatkan bibir: 'Ma'.", phoneticAudioCue: "مَا" },
        { id: "q-1-46", arabic: "نَ", correctAnswer: "Na", options: ["Na", "Ba", "Ta", "Ya"], explanation: "Huruf Nun bertitik satu di atas: 'Na'.", phoneticAudioCue: "نَا" },
        { id: "q-1-47", arabic: "وَ", correctAnswer: "Wa", options: ["Wa", "Ro", "Fa", "Ma"], explanation: "Huruf Wawu membulatkan kedua bibir: 'Wa'.", phoneticAudioCue: "وَا" },
        { id: "q-1-48", arabic: "هَ", correctAnswer: "Ha (Dada)", options: ["Ha (Dada)", "Ha (Bersih)", "Kho", "'A"], explanation: "Huruf Ha bulat besar dari pangkal tenggorokan: 'Ha'.", phoneticAudioCue: "هَا" },
        { id: "q-1-49", arabic: "يَ", correctAnswer: "Ya", options: ["Ya", "Ba", "Ta", "Tsa"], explanation: "Huruf Ya bertitik dua di bawah: 'Ya'.", phoneticAudioCue: "يَا" },
        { id: "q-1-50", arabic: "نَ - صَ - رَ", correctAnswer: "Na - Sho - Ro", options: ["Na - Sho - Ro", "Na - Sa - Ro", "Ba - Sho - Ro", "Na - Dho - Ro"], explanation: "Nun, Shod, Ro dibaca: 'Na - Sho - Ro'.", phoneticAudioCue: "نَا ، صَا ، رَا" }
      ]
    }
  ]
};
`;

fs.writeFileSync(path.resolve('src/data/iqro1.ts'), content, 'utf8');
console.log('Iqro 1 updated with improved phonetic cues!');
