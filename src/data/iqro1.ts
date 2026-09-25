import type { IqroVolume } from './types';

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
      title: "Tahap 1: Huruf ا sampai خ",
      description: "Mengenal huruf Alif, Ba, Ta, Tsa, Jim, Ha, Kho berharakat Fathah",
      questions: [
        { id: "q-1-1", arabic: "اَ", correctAnswer: "A", options: ["A", "Ba", "Ta", "Tsa"], explanation: "Huruf Alif berharakat Fathah dibaca pendek 'A'.", phoneticAudioCue: "أَ" },
        { id: "q-1-2", arabic: "بَ", correctAnswer: "Ba", options: ["Ta", "Ba", "A", "Ja"], explanation: "Huruf Ba memiliki 1 titik di bawah, dibaca 'Ba'.", phoneticAudioCue: "بَا" },
        { id: "q-1-3", arabic: "تَ", correctAnswer: "Ta", options: ["Tsa", "Ba", "Ta", "Da"], explanation: "Huruf Ta memiliki 2 titik di atas, dibaca 'Ta'.", phoneticAudioCue: "تَا" },
        { id: "q-1-4", arabic: "ثَ", correctAnswer: "Tsa", options: ["Ta", "Tsa", "Sa", "Sya"], explanation: "Huruf Tsa memiliki 3 titik di atas, ujung lidah digigit sedikit: 'Tsa'.", phoneticAudioCue: "ثَا" },
        { id: "q-1-5", arabic: "جَ", correctAnswer: "Ja", options: ["Ja", "Ha", "Kho", "Da"], explanation: "Huruf Jim memiliki titik di perut, dibaca 'Ja'.", phoneticAudioCue: "جَا" },
        { id: "q-1-6", arabic: "حَ", correctAnswer: "Ha (Bersih)", options: ["Ha (Bersih)", "Kho", "Ja", "Ha (Besar)"], explanation: "Huruf Ha tanpa titik, bunyi bersih keluar dari tengah tenggorokan: 'Ha'.", phoneticAudioCue: "حَا" },
        { id: "q-1-7", arabic: "خَ", correctAnswer: "Kho", options: ["Ja", "Kho", "Gho", "Qo"], explanation: "Huruf Kho memiliki titik di atas, bersuara agak mendengkur: 'Kho'.", phoneticAudioCue: "خَا" },
        { id: "q-1-8", arabic: "بَ - تَ", correctAnswer: "Ba - Ta", options: ["Ba - Ta", "Ta - Ba", "A - Ba", "Tsa - Ta"], explanation: "Gabungan dua huruf berharakat fathah dibaca pendek: 'Ba - Ta'.", phoneticAudioCue: "بَا ، تَا" },
        { id: "q-1-9", arabic: "تَ - بَ - اَ", correctAnswer: "Ta - Ba - A", options: ["Ba - Ta - A", "Ta - Ba - A", "A - Ba - Ta", "Tsa - Ba - A"], explanation: "Dibaca satu per satu dengan jelas: 'Ta - Ba - A'.", phoneticAudioCue: "تَا ، بَا ، أَ" },
        { id: "q-1-10", arabic: "جَ - حَ - خَ", correctAnswer: "Ja - Ha - Kho", options: ["Ja - Ha - Kho", "Ha - Ja - Kho", "Kho - Ha - Ja", "Ja - Kho - Ha"], explanation: "Dibaca berurutan: 'Ja - Ha - Kho'.", phoneticAudioCue: "جَا ، حَا ، خَا" }
      ]
    },
    {
      id: "iqro1-s2",
      stageNumber: 2,
      title: "Tahap 2: Huruf د sampai غ",
      description: "Mengenal Dal, Dzal, Ro, Zai, Sin, Syin, Shod, Dhod, Tho, Zho, 'Ain, Ghoin",
      questions: [
        { id: "q-1-11", arabic: "دَ", correctAnswer: "Da", options: ["Da", "Dza", "Ro", "Ta"], explanation: "Huruf Dal tanpa titik, dibaca 'Da'.", phoneticAudioCue: "دَا" },
        { id: "q-1-12", arabic: "ذَ", correctAnswer: "Dza", options: ["Da", "Dza", "Za", "Zho"], explanation: "Huruf Dzal bertitik satu di atas, ujung lidah digigit sedikit: 'Dza'.", phoneticAudioCue: "ذَا" },
        { id: "q-1-13", arabic: "رَ", correctAnswer: "Ro", options: ["Ro", "Za", "Da", "Wa"], explanation: "Huruf Ro berharakat fathah dibaca tebal 'Ro'.", phoneticAudioCue: "رَا" },
        { id: "q-1-14", arabic: "زَ", correctAnswer: "Za", options: ["Ro", "Za", "Dza", "Sa"], explanation: "Huruf Zai ada titik di atasnya, berbunyi desis 'Za'.", phoneticAudioCue: "زَا" },
        { id: "q-1-15", arabic: "سَ", correctAnswer: "Sa", options: ["Sa", "Sya", "Tsa", "Sho"], explanation: "Huruf Sin bergigi tiga tanpa titik: 'Sa'.", phoneticAudioCue: "سَا" },
        { id: "q-1-16", arabic: "شَ", correctAnswer: "Sya", options: ["Sa", "Sya", "Sho", "Ja"], explanation: "Huruf Syin bertitik tiga di atas, angin menyebar: 'Sya'.", phoneticAudioCue: "شَا" },
        { id: "q-1-17", arabic: "صَ", correctAnswer: "Sho (Tebal)", options: ["Sho (Tebal)", "Sa", "Dho", "Tho"], explanation: "Huruf Shod dibaca tebal membulat 'Sho'.", phoneticAudioCue: "صَا" },
        { id: "q-1-18", arabic: "ضَ", correctAnswer: "Dho (Tebal)", options: ["Dho (Tebal)", "Sho", "Da", "Zho"], explanation: "Huruf Dhod bertitik satu, tepi lidah ke geraham: 'Dho'.", phoneticAudioCue: "ضَا" },
        { id: "q-1-19", arabic: "طَ", correctAnswer: "Tho (Tebal)", options: ["Tho (Tebal)", "Ta", "Zho", "Dho"], explanation: "Huruf Tho dibaca tebal kuat 'Tho'.", phoneticAudioCue: "طَا" },
        { id: "q-1-20", arabic: "ظَ", correctAnswer: "Zho (Tebal)", options: ["Zho (Tebal)", "Dza", "Za", "Tho"], explanation: "Huruf Zho bertitik di atas, dibaca tebal 'Zho'.", phoneticAudioCue: "ظَا" }
      ]
    },
    {
      id: "iqro1-s3",
      stageNumber: 3,
      title: "Tahap 3: Huruf ف sampai ي & Kata Fathah",
      description: "Menyelesaikan seluruh 29 huruf dan membaca rangkaian kata fathah",
      questions: [
        { id: "q-1-21", arabic: "عَ", correctAnswer: "'A ('Ain)", options: ["'A ('Ain)", "A (Alif)", "Gho", "Ha"], explanation: "Huruf 'Ain keluar dari tengah tenggorokan: ''A'.", phoneticAudioCue: "عَا" },
        { id: "q-1-22", arabic: "غَ", correctAnswer: "Gho", options: ["Gho", "'A", "Kho", "Qo"], explanation: "Huruf Ghoin bertitik satu di atas: 'Gho'.", phoneticAudioCue: "غَا" },
        { id: "q-1-23", arabic: "فَ", correctAnswer: "Fa", options: ["Fa", "Qo", "Ka", "Ba"], explanation: "Huruf Fa bertitik satu di atas: 'Fa'.", phoneticAudioCue: "فَا" },
        { id: "q-1-24", arabic: "قَ", correctAnswer: "Qo (Tebal)", options: ["Qo (Tebal)", "Ka", "Fa", "Gho"], explanation: "Huruf Qof bertitik dua di atas, dibaca tebal 'Qo'.", phoneticAudioCue: "قَا" },
        { id: "q-1-25", arabic: "كَ", correctAnswer: "Ka", options: ["Ka", "Qo", "La", "Fa"], explanation: "Huruf Kaf dibaca ringan 'Ka'.", phoneticAudioCue: "كَا" },
        { id: "q-1-26", arabic: "لَ", correctAnswer: "La", options: ["La", "Ka", "A", "Ma"], explanation: "Huruf Lam dibaca 'La'.", phoneticAudioCue: "لَا" },
        { id: "q-1-27", arabic: "مَ", correctAnswer: "Ma", options: ["Ma", "Na", "Wa", "Ha"], explanation: "Huruf Mim merapatkan bibir: 'Ma'.", phoneticAudioCue: "مَا" },
        { id: "q-1-28", arabic: "نَ", correctAnswer: "Na", options: ["Na", "Ba", "Ta", "Ya"], explanation: "Huruf Nun bertitik satu di atas: 'Na'.", phoneticAudioCue: "نَا" },
        { id: "q-1-29", arabic: "وَ", correctAnswer: "Wa", options: ["Wa", "Ro", "Fa", "Ma"], explanation: "Huruf Wawu membulatkan kedua bibir: 'Wa'.", phoneticAudioCue: "وَا" },
        { id: "q-1-30", arabic: "يَ", correctAnswer: "Ya", options: ["Ya", "Ba", "Ta", "Tsa"], explanation: "Huruf Ya bertitik dua di bawah: 'Ya'.", phoneticAudioCue: "يَا" }
      ]
    }
  ]
};
