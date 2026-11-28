import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Volume2, RotateCcw, CheckCircle, ChevronLeft, ChevronRight, PenTool } from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

interface TracingLetter {
  char: string;
  name: string;
  audioId: string;
  tip: string;
}

const HIJAIYAH_WRITING_LETTERS: TracingLetter[] = [
  { char: 'ا', name: 'Alif', audioId: 'q-1-1-1', tip: 'Tarik garis tegak lurus dari atas ke bawah.' },
  { char: 'ب', name: 'Ba', audioId: 'q-1-1-2', tip: 'Buat mangkuk mendatar dari kanan ke kiri, beri 1 titik di bawah.' },
  { char: 'ت', name: 'Ta', audioId: 'q-1-1-3', tip: 'Bentuknya seperti Ba, dengan 2 titik sejajar di atas.' },
  { char: 'ث', name: 'Tsa', audioId: 'q-1-1-4', tip: 'Bentuknya seperti Ba, dengan 3 titik segitiga di atas.' },
  { char: 'ج', name: 'Jim', audioId: 'q-1-1-5', tip: 'Tarik kepala dari kiri ke kanan lalu lengkung besar ke bawah, 1 titik di perut.' },
  { char: 'ح', name: 'Ha (ح)', audioId: 'q-1-1-6', tip: 'Sama seperti Jim, bersih tanpa titik.' },
  { char: 'خ', name: 'Kho', audioId: 'q-1-1-7', tip: 'Sama seperti Jim, dengan 1 titik di atas kepala.' },
  { char: 'د', name: 'Dal', audioId: 'q-1-2-1', tip: 'Lengkung kecil dari atas ke kiri duduk di atas garis.' },
  { char: 'ذ', name: 'Dzal', audioId: 'q-1-2-2', tip: 'Sama seperti Dal, beri 1 titik di atas.' },
  { char: 'ر', name: 'Ro', audioId: 'q-1-2-3', tip: 'Lengkung ramping meluncur ke bawah garis ke kiri.' },
  { char: 'ز', name: 'Zai', audioId: 'q-1-2-4', tip: 'Sama seperti Ro, tambahkan 1 titik di atas.' },
  { char: 'س', name: 'Sin', audioId: 'q-1-2-5', tip: 'Tiga gigi kecil di kanan lalu lengkung mangkuk lebar ke bawah.' },
  { char: 'ش', name: 'Syin', audioId: 'q-1-2-6', tip: 'Sama seperti Sin, beri 3 titik di atas gigi.' },
  { char: 'ص', name: 'Shod', audioId: 'q-1-2-7', tip: 'Buat lengkung oval tertutup ke kanan lalu mangkuk ke bawah.' },
  { char: 'ض', name: 'Dhod', audioId: 'q-1-2-8', tip: 'Sama seperti Shod, tambahkan 1 titik di atas.' },
  { char: 'ط', name: 'Tho', audioId: 'q-1-2-9', tip: 'Oval tertutup ditambah garis tegak lurus menempel di atas.' },
  { char: 'ظ', name: 'Zho', audioId: 'q-1-2-10', tip: 'Sama seperti Tho, beri 1 titik di samping tiang.' },
  { char: 'ع', name: "'Ain", audioId: 'q-1-2-11', tip: 'Kepala lengkung kecil menghadap kanan lalu perut besar ke bawah.' },
  { char: 'غ', name: 'Ghoin', audioId: 'q-1-2-12', tip: "Sama seperti 'Ain, dengan 1 titik di atas." },
  { char: 'ف', name: 'Fa', audioId: 'q-1-3-1', tip: 'Kepala bulat kecil, leher pendek, tubuh mendatar, 1 titik di atas.' },
  { char: 'ق', name: 'Qof', audioId: 'q-1-3-2', tip: 'Kepala bulat dengan mangkuk dalam ke bawah dan 2 titik di atas.' },
  { char: 'ك', name: 'Kaf', audioId: 'q-1-3-3', tip: 'Garis tegak turun berbelok datar ke kiri, beri hamzah kecil di dalam.' },
  { char: 'ل', name: 'Lam', audioId: 'q-1-3-4', tip: 'Garis tegak dari atas turun melengkung mangkuk di bawah garis.' },
  { char: 'م', name: 'Mim', audioId: 'q-1-3-5', tip: 'Lingkaran kecil di atas garis lalu ekor lurus turun ke bawah.' },
  { char: 'ن', name: 'Nun', audioId: 'q-1-3-6', tip: 'Mangkuk bulat dalam dengan 1 titik tepat di tengah atas.' },
  { char: 'و', name: 'Wau', audioId: 'q-1-3-7', tip: 'Kepala bulat kecil di atas garis lalu ekor meluncur ke kiri bawah.' },
  { char: 'ه', name: 'Ha (ه)', audioId: 'q-1-3-9', tip: 'Lingkaran memutar menyilang rapi menyerupai simpul.' },
  { char: 'ء', name: 'Hamzah', audioId: 'q-1-1-1', tip: "Lengkung kecil seperti kepala 'Ain menghadap kanan lalu ekor miring." },
  { char: 'ي', name: 'Ya', audioId: 'q-1-3-8', tip: 'Leher huruf S terbalik lalu mangkuk ke kiri, beri 2 titik di bawah.' },
];

const PEN_COLORS = [
  { name: 'Biru', hex: '#0284c7' },
  { name: 'Zamrud', hex: '#059669' },
  { name: 'Oranye', hex: '#d97706' },
  { name: 'Merah Muda', hex: '#db2777' },
  { name: 'Hitam', hex: '#0f172a' },
] as const;

interface WritingPracticeProps {
  writtenLetters: string[];
  onLetterMastered: (char: string) => void;
}

const CANVAS_SIZE = 360;

export const WritingPractice: React.FC<WritingPracticeProps> = ({
  writtenLetters,
  onLetterMastered,
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [penColor, setPenColor] = useState<string>(PEN_COLORS[0].hex);
  const [brushWidth, setBrushWidth] = useState<number>(18);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [traceResult, setTraceResult] = useState<{ score: number; passed: boolean } | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const guideCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const audioRequestIdRef = useRef(0);

  const currentLetter = HIJAIYAH_WRITING_LETTERS[selectedIndex];
  const masteredSet = new Set(writtenLetters);

  useEffect(() => {
    const reqRef = audioRequestIdRef;
    return () => {
      reqRef.current += 1;
      soundManager.stopAll();
    };
  }, []);

  const drawGuideLayer = useCallback(async (char: string) => {
    const canvas = guideCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Paper background
    ctx.fillStyle = '#fffef7';
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Subtle baseline & center guide lines
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 6]);

    // Baseline (satir)
    ctx.beginPath();
    ctx.moveTo(20, CANVAS_SIZE * 0.62);
    ctx.lineTo(CANVAS_SIZE - 20, CANVAS_SIZE * 0.62);
    ctx.stroke();

    // Vertical center axis
    ctx.beginPath();
    ctx.moveTo(CANVAS_SIZE / 2, 20);
    ctx.lineTo(CANVAS_SIZE / 2, CANVAS_SIZE - 20);
    ctx.stroke();
    ctx.setLineDash([]);

    // Faint dotted/soft guide letter
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 215px "Noto Naskh Arabic", "Amiri", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(char, CANVAS_SIZE / 2, CANVAS_SIZE * 0.52);

    // Faint outline guide for clearer tracing edge
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.strokeText(char, CANVAS_SIZE / 2, CANVAS_SIZE * 0.52);
    ctx.setLineDash([]);
  }, []);

  const clearDrawing = useCallback(() => {
    const canvas = drawCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    setHasDrawn(false);
    setTraceResult(null);
  }, []);

  useEffect(() => {
    drawGuideLayer(currentLetter.char);
    clearDrawing();
  }, [currentLetter.char, drawGuideLayer, clearDrawing]);

  const playLetterAudio = async (letter: TracingLetter) => {
    const reqId = ++audioRequestIdRef.current;
    setIsPlayingAudio(true);
    try {
      await soundManager.playArabicAudio(letter.audioId, letter.char, letter.name);
    } finally {
      if (audioRequestIdRef.current === reqId) {
        setIsPlayingAudio(false);
      }
    }
  };

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = drawCanvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = CANVAS_SIZE / rect.width;
    const scaleY = CANVAS_SIZE / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getCanvasPoint(e);
    lastPointRef.current = pt;

    const ctx = drawCanvasRef.current?.getContext('2d');
    if (ctx) {
      ctx.fillStyle = penColor;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, brushWidth / 2, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!hasDrawn) setHasDrawn(true);
    if (traceResult) setTraceResult(null);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !lastPointRef.current) return;
    const pt = getCanvasPoint(e);
    const ctx = drawCanvasRef.current?.getContext('2d');
    if (ctx) {
      ctx.strokeStyle = penColor;
      ctx.lineWidth = brushWidth;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
    }
    lastPointRef.current = pt;
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  const handleCheckTrace = () => {
    const drawCanvas = drawCanvasRef.current;
    if (!drawCanvas) return;

    // Create offscreen target glyph mask to measure genuine overlap coverage
    const targetCanvas = document.createElement('canvas');
    targetCanvas.width = CANVAS_SIZE;
    targetCanvas.height = CANVAS_SIZE;
    const tCtx = targetCanvas.getContext('2d');
    const dCtx = drawCanvas.getContext('2d');
    if (!tCtx || !dCtx) return;

    tCtx.fillStyle = '#000000';
    tCtx.font = 'bold 215px "Noto Naskh Arabic", "Amiri", serif';
    tCtx.textAlign = 'center';
    tCtx.textBaseline = 'middle';
    tCtx.fillText(currentLetter.char, CANVAS_SIZE / 2, CANVAS_SIZE * 0.52);

    const targetPixels = tCtx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE).data;
    const drawnPixels = dCtx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE).data;

    let targetArea = 0;
    let coveredArea = 0;

    for (let i = 3; i < targetPixels.length; i += 4) {
      if (targetPixels[i] > 40) {
        targetArea++;
        if (drawnPixels[i] > 40) {
          coveredArea++;
        }
      }
    }

    const coveragePercent = targetArea > 0 ? Math.min(100, Math.round((coveredArea / targetArea) * 100)) : 0;
    const passed = coveragePercent >= 45;

    setTraceResult({ score: coveragePercent, passed });
    if (passed) {
      soundManager.playCorrect();
      onLetterMastered(currentLetter.char);
    } else {
      soundManager.playWrong();
    }
  };

  const goToLetter = (idx: number) => {
    soundManager.playClick();
    setSelectedIndex(idx);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-5 border-4 border-sky-300 shadow-lg mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-sky-100 text-sky-900 px-3 py-1 rounded-full text-xs font-black mb-1.5">
            <PenTool className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Latihan Menulis Iqro 1</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900">
            Tebalkan 29 Huruf Hijaiyah
          </h1>
          <p className="text-xs sm:text-sm font-semibold text-slate-700">
            Ikuti garis samar dengan jari atau mouse. Huruf selesai: {masteredSet.size} / {HIJAIYAH_WRITING_LETTERS.length}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            soundManager.playClick();
            playLetterAudio(currentLetter);
          }}
          className={`min-h-[48px] px-4 py-2.5 rounded-2xl border-2 font-black text-xs sm:text-sm inline-flex items-center justify-center gap-2 shrink-0 ${
            isPlayingAudio
              ? 'bg-amber-300 border-amber-500 text-amber-950'
              : 'btn-kid-blue text-white border-sky-700'
          }`}
        >
          <Volume2 className="w-5 h-5" aria-hidden="true" />
          <span>{isPlayingAudio ? 'Memutar...' : `Bunyi ${currentLetter.name}`}</span>
        </button>
      </div>

      {/* Main Canvas & Tools */}
      <div className="bg-white rounded-3xl p-5 border-4 border-amber-300 shadow-xl mb-6">
        <div className="flex flex-col md:flex-row gap-6 items-center">
          {/* Interactive Stacked Canvas */}
          <div className="flex flex-col items-center">
            <div className="relative w-[290px] h-[290px] sm:w-[340px] sm:h-[340px] rounded-3xl overflow-hidden border-4 border-sky-300 shadow-inner bg-[#fffef7]">
              <canvas
                ref={guideCanvasRef}
                width={CANVAS_SIZE}
                height={CANVAS_SIZE}
                aria-hidden="true"
                className="absolute inset-0 w-full h-full pointer-events-none"
              />
              <canvas
                ref={drawCanvasRef}
                width={CANVAS_SIZE}
                height={CANVAS_SIZE}
                aria-label={`Kanvas menebalkan huruf ${currentLetter.name} (${currentLetter.char})`}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                style={{ touchAction: 'none' }}
                className="relative z-10 w-full h-full cursor-crosshair"
              />
            </div>

            <div className="flex items-center justify-between w-full mt-3 gap-2">
              <button
                type="button"
                disabled={selectedIndex === 0}
                onClick={() => goToLetter(selectedIndex - 1)}
                className="min-h-[46px] px-3.5 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 font-black text-xs inline-flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Sebelumnya</span>
              </button>

              <span className="text-sm font-black text-slate-900">
                {currentLetter.name} ({selectedIndex + 1}/{HIJAIYAH_WRITING_LETTERS.length})
              </span>

              <button
                type="button"
                disabled={selectedIndex >= HIJAIYAH_WRITING_LETTERS.length - 1}
                onClick={() => goToLetter(selectedIndex + 1)}
                className="min-h-[46px] px-3.5 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 font-black text-xs inline-flex items-center gap-1"
              >
                <span>Berikutnya</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Controls & Guidance */}
          <div className="flex-1 w-full space-y-4">
            <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-3.5">
              <div className="text-xs font-black text-sky-900 mb-1">Panduan Menulis Huruf {currentLetter.name}</div>
              <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
                {currentLetter.tip}
              </p>
            </div>

            {/* Pen Color Picker */}
            <div>
              <span className="block text-xs font-black text-slate-800 mb-1.5">Warna Pena</span>
              <div className="flex flex-wrap gap-2">
                {PEN_COLORS.map((c) => {
                  const active = penColor === c.hex;
                  return (
                    <button
                      key={c.hex}
                      type="button"
                      onClick={() => {
                        soundManager.playClick();
                        setPenColor(c.hex);
                      }}
                      aria-label={`Warna ${c.name}`}
                      aria-pressed={active}
                      className={`min-h-[44px] min-w-[44px] rounded-2xl border-4 transition-transform ${
                        active ? 'border-slate-900 scale-105' : 'border-slate-200'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Brush Width */}
            <div>
              <span className="block text-xs font-black text-slate-800 mb-1.5">Ukuran Kuas</span>
              <div className="flex gap-2">
                {[
                  { label: 'Sedang', width: 14 },
                  { label: 'Tebal', width: 22 },
                ].map((opt) => (
                  <button
                    key={opt.width}
                    type="button"
                    aria-pressed={brushWidth === opt.width}
                    onClick={() => {
                      soundManager.playClick();
                      setBrushWidth(opt.width);
                    }}
                    className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-black border-2 ${
                      brushWidth === opt.width
                        ? 'bg-sky-700 text-white border-sky-800'
                        : 'bg-slate-100 text-slate-800 border-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Canvas Action Buttons */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  clearDrawing();
                }}
                className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-black text-xs sm:text-sm inline-flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Hapus Kanvas</span>
              </button>

              <button
                type="button"
                disabled={!hasDrawn}
                onClick={handleCheckTrace}
                className="min-h-[48px] btn-kid-green disabled:opacity-50 px-4 py-2.5 rounded-2xl text-white font-black text-xs sm:text-sm inline-flex items-center justify-center gap-1.5"
              >
                <CheckCircle className="w-4 h-4" aria-hidden="true" />
                <span>Cek Tulisan</span>
              </button>
            </div>

            {traceResult && (
              <div
                role="status"
                className={`p-3.5 rounded-2xl border-2 text-xs sm:text-sm font-black ${
                  traceResult.passed
                    ? 'bg-emerald-100 border-emerald-400 text-emerald-950'
                    : 'bg-amber-100 border-amber-400 text-amber-950'
                }`}
              >
                {traceResult.passed
                  ? `Masya Allah, rapi! Cakupan garis panduan ${traceResult.score}%. Huruf ${currentLetter.name} selesai!`
                  : `Cakupan garis masih ${traceResult.score}%. Coba tebalkan mengikuti seluruh badan huruf dan titiknya ya!`}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Letter Selector Grid */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border-4 border-sky-200 shadow-md">
        <h2 className="text-sm font-black text-slate-900 mb-3">
          Pilih Huruf untuk Dilatih
        </h2>
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
          {HIJAIYAH_WRITING_LETTERS.map((item, idx) => {
            const isSelected = idx === selectedIndex;
            const isDone = masteredSet.has(item.char);
            return (
              <button
                key={item.char}
                type="button"
                onClick={() => goToLetter(idx)}
                aria-label={`Latih huruf ${item.name}`}
                aria-pressed={isSelected}
                className={`relative min-h-[54px] rounded-2xl border-2 flex flex-col items-center justify-center transition-all ${
                  isSelected
                    ? 'bg-amber-200 border-amber-500 text-amber-950 font-black scale-105'
                    : isDone
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                      : 'bg-slate-50 border-slate-200 text-slate-900 hover:border-sky-300'
                }`}
              >
                <span dir="rtl" lang="ar" className="font-arabic text-2xl font-bold leading-none">
                  {item.char}
                </span>
                <span className="text-[10px] font-extrabold mt-0.5 truncate max-w-full px-1">
                  {item.name}
                </span>
                {isDone && (
                  <span
                    aria-label="Selesai"
                    className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-600 text-white text-[10px] flex items-center justify-center font-black"
                  >
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
