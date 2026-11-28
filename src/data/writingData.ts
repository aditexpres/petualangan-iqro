export interface StrokeGuide {
  /** Normalized points [x, y] on a 360x360 canvas */
  points: [number, number][];
  /** Short step label if helpful */
  label?: string;
}

export interface TracingLetter {
  char: string;
  name: string;
  audioId: string;
  tip: string;
  strokes: StrokeGuide[];
}

export type ConnectedCategory = 'penuh' | 'putus-awal' | 'putus-tengah' | 'campuran';

export interface ConnectedLetterPart {
  letter: string;
  name: string;
  breaksAfter: boolean;
}

export interface ConnectedWordItem {
  id: string;
  arabic: string;
  latin: string;
  category: ConnectedCategory;
  audioId: string;
  tip: string;
  parts: ConnectedLetterPart[];
}

export const HIJAIYAH_WRITING_LETTERS: TracingLetter[] = [
  {
    char: 'ا',
    name: 'Alif',
    audioId: 'q-1-1-1',
    tip: 'Tarik garis tegak lurus dari atas ke bawah berhenti di garis datar.',
    strokes: [{ points: [[154, 108], [154, 214]], label: 'Atas ke bawah' }],
  },
  {
    char: 'ب',
    name: 'Ba',
    audioId: 'q-1-1-2',
    tip: 'Mulai dari ujung kanan, turun lalu tarik ke kiri, akhiri 1 titik di bawah.',
    strokes: [
      { points: [[248, 166], [244, 210], [180, 214], [116, 206], [112, 174]], label: 'Kanan ke kiri' },
    ],
  },
  {
    char: 'ت',
    name: 'Ta',
    audioId: 'q-1-1-3',
    tip: 'Tarik badan huruf dari kanan ke kiri, lalu beri 2 titik di atas.',
    strokes: [
      { points: [[248, 166], [244, 210], [180, 214], [116, 206], [112, 174]] },
      { points: [[194, 138], [166, 138]], label: '2 titik atas' },
    ],
  },
  {
    char: 'ث',
    name: 'Tsa',
    audioId: 'q-1-1-4',
    tip: 'Tarik badan dari kanan ke kiri, lalu buat 3 titik membentuk segitiga di atas.',
    strokes: [
      { points: [[248, 166], [244, 210], [180, 214], [116, 206], [112, 174]] },
      { points: [[195, 136], [180, 118], [165, 136]], label: '3 titik atas' },
    ],
  },
  {
    char: 'ج',
    name: 'Jim',
    audioId: 'q-1-1-5',
    tip: 'Tarik kepala dari kiri ke kanan, lalu lengkung perut besar ke bawah-kanan, beri 1 titik di tengah.',
    strokes: [
      { points: [[148, 148], [216, 148], [164, 186], [140, 224], [164, 250], [214, 246]], label: 'Kepala lalu perut' },
    ],
  },
  {
    char: 'ح',
    name: 'Ha (ح)',
    audioId: 'q-1-1-6',
    tip: 'Tarik kepala ke kanan lalu lengkung perut ke bawah dengan bersih tanpa titik.',
    strokes: [
      { points: [[148, 148], [216, 148], [164, 186], [140, 224], [164, 250], [214, 246]] },
    ],
  },
  {
    char: 'خ',
    name: 'Kho',
    audioId: 'q-1-1-7',
    tip: 'Sama seperti Jim dan Ha, lalu tambahkan 1 titik di atas kepala.',
    strokes: [
      { points: [[148, 148], [216, 148], [164, 186], [140, 224], [164, 250], [214, 246]] },
    ],
  },
  {
    char: 'د',
    name: 'Dal',
    audioId: 'q-1-2-1',
    tip: 'Mulai dari atas, lengkung ke kanan lalu tarik ke kiri duduk di garis. Tidak bisa bersambung setelahnya!',
    strokes: [
      { points: [[164, 144], [202, 168], [208, 204], [156, 208]] },
    ],
  },
  {
    char: 'ذ',
    name: 'Dzal',
    audioId: 'q-1-2-2',
    tip: 'Seperti Dal dari atas ke kanan lalu ke kiri, beri 1 titik di atas. Tidak bisa bersambung setelahnya!',
    strokes: [
      { points: [[164, 144], [202, 168], [208, 204], [156, 208]] },
    ],
  },
  {
    char: 'ر',
    name: 'Ro',
    audioId: 'q-1-2-3',
    tip: 'Mulai di kanan atas garis, meluncur lengkung ke bawah-kiri. Tidak bisa bersambung setelahnya!',
    strokes: [
      { points: [[204, 166], [198, 212], [174, 236], [144, 242]] },
    ],
  },
  {
    char: 'ز',
    name: 'Zai',
    audioId: 'q-1-2-4',
    tip: 'Meluncur dari kanan ke bawah-kiri seperti Ro, beri 1 titik di atas. Tidak bisa bersambung setelahnya!',
    strokes: [
      { points: [[204, 166], [198, 212], [174, 236], [144, 242]] },
    ],
  },
  {
    char: 'س',
    name: 'Sin',
    audioId: 'q-1-2-5',
    tip: 'Buat 3 gigi kecil dari kanan ke kiri, lalu tarik mangkuk melengkung ke bawah dan naik di kiri.',
    strokes: [
      { points: [[254, 174], [238, 198], [220, 176], [202, 198]] },
      { points: [[202, 198], [186, 238], [140, 240], [114, 196]] },
    ],
  },
  {
    char: 'ش',
    name: 'Syin',
    audioId: 'q-1-2-6',
    tip: '3 gigi kanan ke kiri, mangkuk besar ke bawah-kiri, lalu beri 3 titik di atas.',
    strokes: [
      { points: [[254, 174], [238, 198], [220, 176], [202, 198]] },
      { points: [[202, 198], [186, 238], [140, 240], [114, 196]] },
      { points: [[242, 146], [226, 128], [210, 146]] },
    ],
  },
  {
    char: 'ص',
    name: 'Shod',
    audioId: 'q-1-2-7',
    tip: 'Lengkung oval dari kiri-bawah ke kanan-atas lalu turun menutup, sambung mangkuk besar ke kiri.',
    strokes: [
      { points: [[194, 200], [228, 166], [254, 186], [234, 206], [190, 206]] },
      { points: [[188, 202], [174, 240], [132, 240], [110, 198]] },
    ],
  },
  {
    char: 'ض',
    name: 'Dhod',
    audioId: 'q-1-2-8',
    tip: 'Buat oval Shod dan mangkuknya dari kanan ke kiri, lalu beri 1 titik di atas oval.',
    strokes: [
      { points: [[194, 200], [228, 166], [254, 186], [234, 206], [190, 206]] },
      { points: [[188, 202], [174, 240], [132, 240], [110, 198]] },
    ],
  },
  {
    char: 'ط',
    name: 'Tho',
    audioId: 'q-1-2-9',
    tip: 'Langkah 1: buat badan oval tertutup. Langkah 2: tarik tiang tegak dari atas menempel ke kiri oval.',
    strokes: [
      { points: [[154, 204], [190, 168], [226, 186], [214, 208], [150, 208]] },
      { points: [[168, 108], [168, 198]] },
    ],
  },
  {
    char: 'ظ',
    name: 'Zho',
    audioId: 'q-1-2-10',
    tip: 'Buat oval lalu garis tiang tegak dari atas, terakhir beri 1 titik di samping kanan tiang.',
    strokes: [
      { points: [[154, 204], [190, 168], [226, 186], [214, 208], [150, 208]] },
      { points: [[168, 108], [168, 198]] },
    ],
  },
  {
    char: 'ع',
    name: "'Ain",
    audioId: 'q-1-2-11',
    tip: 'Kepala lengkung kecil menghadap ke kanan, lalu lanjut perut besar melengkung ke bawah-kanan.',
    strokes: [
      { points: [[202, 144], [168, 152], [166, 174], [202, 178]] },
      { points: [[196, 180], [150, 214], [158, 246], [212, 248]] },
    ],
  },
  {
    char: 'غ',
    name: 'Ghoin',
    audioId: 'q-1-2-12',
    tip: "Tulis kepala dan perut seperti 'Ain, lalu tambahkan 1 titik di atas kepala.",
    strokes: [
      { points: [[202, 144], [168, 152], [166, 174], [202, 178]] },
      { points: [[196, 180], [150, 214], [158, 246], [212, 248]] },
    ],
  },
  {
    char: 'ف',
    name: 'Fa',
    audioId: 'q-1-3-1',
    tip: 'Mulai lingkaran kecil di kanan, tarik mendatar ke kiri lalu ujungnya naik sedikit, beri 1 titik atas.',
    strokes: [
      { points: [[232, 178], [220, 156], [206, 178], [228, 196]] },
      { points: [[230, 194], [180, 212], [124, 208], [118, 182]] },
    ],
  },
  {
    char: 'ق',
    name: 'Qof',
    audioId: 'q-1-3-2',
    tip: 'Buat lingkaran kepala di kanan, lalu turun dalam ke mangkuk melengkung ke kiri, beri 2 titik atas.',
    strokes: [
      { points: [[224, 174], [210, 154], [198, 176], [220, 194]] },
      { points: [[222, 190], [212, 236], [164, 242], [134, 200]] },
    ],
  },
  {
    char: 'ك',
    name: 'Kaf',
    audioId: 'q-1-3-3',
    tip: 'Langkah 1: tarik tegak dari kanan atas turun lalu belok ke kiri. Langkah 2: tulis hamzah kecil di dalam.',
    strokes: [
      { points: [[222, 112], [220, 208], [140, 208], [134, 186]] },
      { points: [[188, 154], [172, 166], [190, 174], [168, 184]] },
    ],
  },
  {
    char: 'ل',
    name: 'Lam',
    audioId: 'q-1-3-4',
    tip: 'Tarik lurus dari kanan atas turun melewati garis menjadi mangkuk melengkung ke kiri.',
    strokes: [
      { points: [[212, 108], [210, 212], [186, 242], [148, 236], [140, 196]] },
    ],
  },
  {
    char: 'م',
    name: 'Mim',
    audioId: 'q-1-3-5',
    tip: 'Lingkari kepala kecil di tengah, tarik ke kiri sebentar lalu tarik ekor lurus ke bawah.',
    strokes: [
      { points: [[190, 184], [212, 190], [202, 208], [166, 208]] },
      { points: [[166, 208], [166, 270]] },
    ],
  },
  {
    char: 'ن',
    name: 'Nun',
    audioId: 'q-1-3-6',
    tip: 'Dari kanan turun melengkung mangkuk dalam ke bawah lalu naik di kiri, beri 1 titik di tengah atas.',
    strokes: [
      { points: [[224, 172], [214, 224], [176, 238], [142, 218], [136, 180]] },
    ],
  },
  {
    char: 'و',
    name: 'Wau',
    audioId: 'q-1-3-7',
    tip: 'Lingkari kepala kecil lalu luncurkan ekor melengkung ke kiri bawah. Tidak bisa bersambung setelahnya!',
    strokes: [
      { points: [[202, 176], [186, 158], [176, 182], [200, 194]] },
      { points: [[202, 192], [190, 226], [152, 242]] },
    ],
  },
  {
    char: 'ه',
    name: 'Ha (ه)',
    audioId: 'q-1-3-9',
    tip: 'Tarik dari puncak ke kanan-bawah, melingkar ke dalam membentuk simpul lalu kembali ke kiri.',
    strokes: [
      { points: [[168, 146], [206, 180], [202, 208], [164, 202], [174, 176]] },
    ],
  },
  {
    char: 'ء',
    name: 'Hamzah',
    audioId: 'q-1-1-1',
    tip: 'Buat lengkung kecil terbuka ke kanan, lalu tarik ekor serong ke bawah kiri.',
    strokes: [
      { points: [[198, 154], [168, 162], [168, 182], [204, 186], [156, 206]] },
    ],
  },
  {
    char: 'ي',
    name: 'Ya',
    audioId: 'q-1-3-8',
    tip: 'Tarik kepala lengkung S ke bawah menjadi mangkuk besar ke kiri, lalu beri 2 titik di bawah.',
    strokes: [
      { points: [[210, 158], [182, 172], [212, 198], [184, 238], [140, 234], [130, 194]] },
      { points: [[194, 260], [166, 260]] },
    ],
  },
];

export const CONNECTED_WRITING_WORDS: ConnectedWordItem[] = [
  // 1. Sambung Penuh (Semua huruf menyambung)
  {
    id: 'conn-1',
    arabic: 'كَتَبَ',
    latin: 'Ka - Ta - Ba',
    category: 'penuh',
    audioId: 'q-2-2-1',
    tip: 'Ketiga huruf bisa bersambung! Perhatikan perubahan bentuk Kaf (كَـ) di awal, Ta (ـتَـ) di tengah, dan Ba (ـبَ) di akhir.',
    parts: [
      { letter: 'كَ', name: 'Ka', breaksAfter: false },
      { letter: 'تَ', name: 'Ta', breaksAfter: false },
      { letter: 'بَ', name: 'Ba', breaksAfter: false },
    ],
  },
  {
    id: 'conn-2',
    arabic: 'جَعَلَ',
    latin: "Ja - 'A - La",
    category: 'penuh',
    audioId: 'q-2-2-2',
    tip: "Semua huruf bersambung: Jim di awal, 'Ain di tengah menjadi kepala segitiga kecil tertutup, lalu Lam di akhir.",
    parts: [
      { letter: 'جَ', name: 'Ja', breaksAfter: false },
      { letter: 'عَ', name: "'A", breaksAfter: false },
      { letter: 'لَ', name: 'La', breaksAfter: false },
    ],
  },
  {
    id: 'conn-3',
    arabic: 'عَلِمَ',
    latin: "'A - Li - Ma",
    category: 'penuh',
    audioId: 'q-3-1-5',
    tip: "Sambung penuh dari kanan ke kiri: 'Ain awal terbuka ke kanan, Lam tiang tengah, Mim turun ekornya di akhir.",
    parts: [
      { letter: 'عَ', name: "'A", breaksAfter: false },
      { letter: 'لِ', name: 'Li', breaksAfter: false },
      { letter: 'مَ', name: 'Ma', breaksAfter: false },
    ],
  },
  {
    id: 'conn-4',
    arabic: 'سَمِعَ',
    latin: "Sa - Mi - 'A",
    category: 'penuh',
    audioId: 'q-3-1-8',
    tip: "Sin bersambung ke Mim yang sedikit turun di bawah garis, lalu ditutup 'Ain akhir.",
    parts: [
      { letter: 'سَ', name: 'Sa', breaksAfter: false },
      { letter: 'مِ', name: 'Mi', breaksAfter: false },
      { letter: 'عَ', name: "'A", breaksAfter: false },
    ],
  },
  {
    id: 'conn-5',
    arabic: 'كُتُبُ',
    latin: 'Ku - Tu - Bu',
    category: 'penuh',
    audioId: 'q-3-2-4',
    tip: 'Ketiga huruf tersambung rapi tanpa putus; perhatikan tiga tanda dhammah di atas masing-masing huruf.',
    parts: [
      { letter: 'كُ', name: 'Ku', breaksAfter: false },
      { letter: 'تُ', name: 'Tu', breaksAfter: false },
      { letter: 'بُ', name: 'Bu', breaksAfter: false },
    ],
  },

  // 2. Huruf Putus di Awal (د، ذ، ر، ز، ا)
  {
    id: 'conn-6',
    arabic: 'دِيْنِ',
    latin: 'Dii - Ni',
    category: 'putus-awal',
    audioId: 'q-3-3-2',
    tip: 'Dal (د) di awal TIDAK BISA menyambung ke Ya setelahnya, sehingga Ya (يْـ) dan Nun (ـنِ) memulai sambungan baru.',
    parts: [
      { letter: 'دِ', name: 'Di', breaksAfter: true },
      { letter: 'يْ', name: 'y', breaksAfter: false },
      { letter: 'نِ', name: 'Ni', breaksAfter: false },
    ],
  },
  {
    id: 'conn-7',
    arabic: 'ذَالِكَ',
    latin: 'Dzaa - Li - Ka',
    category: 'putus-awal',
    audioId: 'q-2-3-6',
    tip: 'Dzal (ذ) putus sebelum Alif (ا), dan Alif juga putus sebelum Lam! Hanya Lam dan Kaf (لِكَ) yang bersambung.',
    parts: [
      { letter: 'ذَ', name: 'Dza', breaksAfter: true },
      { letter: 'ا', name: 'Alif', breaksAfter: true },
      { letter: 'لِ', name: 'Li', breaksAfter: false },
      { letter: 'كَ', name: 'Ka', breaksAfter: false },
    ],
  },
  {
    id: 'conn-8',
    arabic: 'رَحِمَ',
    latin: 'Ro - Hi - Ma',
    category: 'putus-awal',
    audioId: 'q-3-1-6',
    tip: 'Ro (ر) selalu terputus dengan huruf sesudahnya, lalu Ha dan Mim tersambung menjadi حِمَ.',
    parts: [
      { letter: 'رَ', name: 'Ro', breaksAfter: true },
      { letter: 'حِ', name: 'Hi', breaksAfter: false },
      { letter: 'مَ', name: 'Ma', breaksAfter: false },
    ],
  },
  {
    id: 'conn-9',
    arabic: 'رُسُلُ',
    latin: 'Ru - Su - Lu',
    category: 'putus-awal',
    audioId: 'q-3-2-3',
    tip: 'Ro (ر) berdiri terpisah di kanan, sedangkan Sin dan Lam menyambung (سُلُ).',
    parts: [
      { letter: 'رُ', name: 'Ru', breaksAfter: true },
      { letter: 'سُ', name: 'Su', breaksAfter: false },
      { letter: 'لُ', name: 'Lu', breaksAfter: false },
    ],
  },
  {
    id: 'conn-10',
    arabic: 'زِيْ',
    latin: 'Zii (Panjang)',
    category: 'putus-awal',
    audioId: 'q-3-3-20',
    tip: 'Zai (ز) tidak bisa disambung dengan Ya (يْ) setelahnya, jadi kedua huruf ditulis terpisah berdekatan.',
    parts: [
      { letter: 'زِ', name: 'Zi', breaksAfter: true },
      { letter: 'يْ', name: 'y', breaksAfter: false },
    ],
  },
  {
    id: 'conn-11',
    arabic: 'اَبِيْهِ',
    latin: 'A - Bii - Hi',
    category: 'putus-awal',
    audioId: 'q-3-3-5',
    tip: 'Alif (ا) di depan putus sebelum Ba, lalu Ba - Ya - Ha bersambung rapat (بِيْهِ).',
    parts: [
      { letter: 'اَ', name: 'A', breaksAfter: true },
      { letter: 'بِ', name: 'Bi', breaksAfter: false },
      { letter: 'يْ', name: 'y', breaksAfter: false },
      { letter: 'هِ', name: 'Hi', breaksAfter: false },
    ],
  },

  // 3. Huruf Putus di Tengah (menyambung dari kanan, terputus ke kiri)
  {
    id: 'conn-12',
    arabic: 'يُرْسِلُ',
    latin: 'Yur - Si - Lu',
    category: 'putus-tengah',
    audioId: 'q-4-3-5',
    tip: 'Ya menyambung KE Ro (يُرْ), tetapi Ro putus setelahnya sehingga Sin dan Lam menyambung terpisah (سِلُ).',
    parts: [
      { letter: 'يُ', name: 'Yu', breaksAfter: false },
      { letter: 'رْ', name: 'r', breaksAfter: true },
      { letter: 'سِ', name: 'Si', breaksAfter: false },
      { letter: 'لُ', name: 'Lu', breaksAfter: false },
    ],
  },
  {
    id: 'conn-13',
    arabic: 'بَزْتٌ',
    latin: 'Baz - Tun',
    category: 'putus-tengah',
    audioId: 'q-4-3-38',
    tip: 'Ba tersambung KE Zai (بَزْ), lalu Zai putus sebelum Ta dhammatain (تٌ).',
    parts: [
      { letter: 'بَ', name: 'Ba', breaksAfter: false },
      { letter: 'زْ', name: 'z', breaksAfter: true },
      { letter: 'تٌ', name: 'Tun', breaksAfter: false },
    ],
  },
  {
    id: 'conn-14',
    arabic: 'قَوْلًا',
    latin: 'Qow - Lan',
    category: 'putus-tengah',
    audioId: 'q-4-3-3',
    tip: 'Qof menyambung KE Wawu (قَوْ), lalu Wawu putus sehingga Lam-Alif (لًا) ditulis terpisah.',
    parts: [
      { letter: 'قَ', name: 'Qo', breaksAfter: false },
      { letter: 'وْ', name: 'w', breaksAfter: true },
      { letter: 'لًا', name: 'Lan', breaksAfter: false },
    ],
  },
  {
    id: 'conn-15',
    arabic: 'كَوْثَرَ',
    latin: 'Kow - Tsa - Ro',
    category: 'putus-tengah',
    audioId: 'q-4-3-9',
    tip: 'Kaf bersambung KE Wawu (كَوْ), Wawu putus ke kiri, lalu Tsa menyambung KE Ro (ثَرَ).',
    parts: [
      { letter: 'كَ', name: 'Ka', breaksAfter: false },
      { letter: 'وْ', name: 'w', breaksAfter: true },
      { letter: 'ثَ', name: 'Tsa', breaksAfter: false },
      { letter: 'رَ', name: 'Ro', breaksAfter: true },
    ],
  },
  {
    id: 'conn-16',
    arabic: 'بَاتَ',
    latin: 'Baa - Ta',
    category: 'putus-tengah',
    audioId: 'q-2-3-2',
    tip: 'Ba menarik Alif ke atas (بَا), lalu Alif putus sehingga Ta (تَ) berdiri sendiri di kiri.',
    parts: [
      { letter: 'بَ', name: 'Ba', breaksAfter: false },
      { letter: 'ا', name: 'Alif', breaksAfter: true },
      { letter: 'تَ', name: 'Ta', breaksAfter: false },
    ],
  },
  {
    id: 'conn-17',
    arabic: 'كَرِيْمُ',
    latin: 'Ka - Rii - Mu',
    category: 'putus-tengah',
    audioId: 'q-3-3-7',
    tip: 'Kaf menyambung ke Ro (كَرِ), Ro putus, lalu Ya dan Mim bersambung (يْمُ).',
    parts: [
      { letter: 'كَ', name: 'Ka', breaksAfter: false },
      { letter: 'رِ', name: 'Ri', breaksAfter: true },
      { letter: 'يْ', name: 'y', breaksAfter: false },
      { letter: 'مُ', name: 'Mu', breaksAfter: false },
    ],
  },

  // 4. Campuran Beberapa Huruf Putus (د، ذ، ر، ز، و، ا beruntun)
  {
    id: 'conn-18',
    arabic: 'نُوْرُ',
    latin: 'Nuu - Ru',
    category: 'campuran',
    audioId: 'q-3-3-4',
    tip: 'Nun menyambung ke Wawu (نُوْ), Wawu putus sebelum Ro, dan Ro menutup kata di akhir.',
    parts: [
      { letter: 'نُ', name: 'Nu', breaksAfter: false },
      { letter: 'وْ', name: 'w', breaksAfter: true },
      { letter: 'رُ', name: 'Ru', breaksAfter: true },
    ],
  },
  {
    id: 'conn-19',
    arabic: 'نَادَى',
    latin: 'Naa - Daa',
    category: 'campuran',
    audioId: 'q-2-3-8',
    tip: 'Nun sambung ke Alif (نَا), Alif putus sebelum Dal, Dal juga putus sebelum Alif Maqshurah (ى)!',
    parts: [
      { letter: 'نَ', name: 'Na', breaksAfter: false },
      { letter: 'ا', name: 'Alif', breaksAfter: true },
      { letter: 'دَ', name: 'Da', breaksAfter: true },
      { letter: 'ى', name: 'Alif Maq.', breaksAfter: false },
    ],
  },
  {
    id: 'conn-20',
    arabic: 'غَفُوْرُ',
    latin: 'Gho - Fuu - Ru',
    category: 'campuran',
    audioId: 'q-3-3-8',
    tip: 'Ghoin - Fa - Wawu tersambung (غَفُوْ), lalu Wawu memutus sambungan sebelum Ro (رُ).',
    parts: [
      { letter: 'غَ', name: 'Gho', breaksAfter: false },
      { letter: 'فُ', name: 'Fu', breaksAfter: false },
      { letter: 'وْ', name: 'w', breaksAfter: true },
      { letter: 'رُ', name: 'Ru', breaksAfter: true },
    ],
  },
];
