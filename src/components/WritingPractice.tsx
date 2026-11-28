import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Volume2,
  RotateCcw,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  PenTool,
  Navigation,
} from 'lucide-react';
import {
  HIJAIYAH_WRITING_LETTERS,
  CONNECTED_WRITING_WORDS,
} from '../data/writingData';
import type {
  TracingLetter,
  ConnectedWordItem,
  ConnectedCategory,
  StrokeGuide,
} from '../data/writingData';
import { soundManager } from '../utils/soundEffects';

const PEN_COLORS = [
  { name: 'Biru', hex: '#0284c7' },
  { name: 'Zamrud', hex: '#059669' },
  { name: 'Oranye', hex: '#d97706' },
  { name: 'Merah Muda', hex: '#db2777' },
  { name: 'Hitam', hex: '#0f172a' },
] as const;

const CONNECTED_FILTERS: { id: 'all' | ConnectedCategory; label: string }[] = [
  { id: 'all', label: 'Semua (20)' },
  { id: 'penuh', label: 'Sambung Penuh' },
  { id: 'putus-awal', label: 'Putus di Awal' },
  { id: 'putus-tengah', label: 'Putus di Tengah' },
  { id: 'campuran', label: 'Kombinasi Putus' },
];

interface WritingPracticeProps {
  writtenLetters: string[];
  onLetterMastered: (char: string) => void;
}

const CANVAS_SIZE = 360;

function drawArrowhead(
  ctx: CanvasRenderingContext2D,
  from: [number, number],
  to: [number, number],
  size: number,
  color: string
) {
  const angle = Math.atan2(to[1] - from[1], to[0] - from[0]);
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(to[0], to[1]);
  ctx.lineTo(
    to[0] - size * Math.cos(angle - Math.PI / 6),
    to[1] - size * Math.sin(angle - Math.PI / 6)
  );
  ctx.lineTo(
    to[0] - size * Math.cos(angle + Math.PI / 6),
    to[1] - size * Math.sin(angle + Math.PI / 6)
  );
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawStrokeGuides(ctx: CanvasRenderingContext2D, strokes: StrokeGuide[]) {
  const strokePalette = ['#ea580c', '#0284c7', '#7c3aed'];

  strokes.forEach((stroke, sIdx) => {
    const pts = stroke.points;
    if (pts.length < 2) return;
    const color = strokePalette[sIdx % strokePalette.length];

    // Dashed path along stroke direction
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(pts[i][0], pts[i][1]);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Arrowhead at the end of stroke
    drawArrowhead(ctx, pts[pts.length - 2], pts[pts.length - 1], 13, color);

    // Mid-stroke direction indicator for longer curves
    if (pts.length >= 4) {
      const midIdx = Math.floor(pts.length / 2);
      drawArrowhead(ctx, pts[midIdx - 1], pts[midIdx], 10, color);
    }

    // Numbered start circle
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(pts[0][0], pts[0][1], 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 12px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(sIdx + 1), pts[0][0], pts[0][1] + 0.5);
    ctx.restore();
  });
}

function getGuideFontSize(text: string, isConnected: boolean): number {
  if (!isConnected) return 215;
  const plainLen = text.replace(/[\u064B-\u0652\u0670]/g, '').length;
  if (plainLen <= 2) return 158;
  if (plainLen === 3) return 132;
  return 112;
}

export const WritingPractice: React.FC<WritingPracticeProps> = ({
  writtenLetters,
  onLetterMastered,
}) => {
  const [practiceTab, setPracticeTab] = useState<'single' | 'connected'>('single');
  const [singleIndex, setSingleIndex] = useState(0);
  const [connectedFilter, setConnectedFilter] = useState<'all' | ConnectedCategory>('all');
  const [connectedIndex, setConnectedIndex] = useState(0);
  const [showArrowGuides, setShowArrowGuides] = useState(true);

  const [penColor, setPenColor] = useState<string>(PEN_COLORS[0].hex);
  const [brushWidth, setBrushWidth] = useState<number>(16);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [traceResult, setTraceResult] = useState<{ score: number; passed: boolean } | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const guideCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const audioRequestIdRef = useRef(0);

  const filteredConnected =
    connectedFilter === 'all'
      ? CONNECTED_WRITING_WORDS
      : CONNECTED_WRITING_WORDS.filter((w) => w.category === connectedFilter);

  const currentSingle: TracingLetter = HIJAIYAH_WRITING_LETTERS[singleIndex];
  const safeConnectedIdx = Math.min(connectedIndex, Math.max(0, filteredConnected.length - 1));
  const currentConnected: ConnectedWordItem = filteredConnected[safeConnectedIdx] || CONNECTED_WRITING_WORDS[0];

  const activeArabic = practiceTab === 'single' ? currentSingle.char : currentConnected.arabic;
  const activeName = practiceTab === 'single' ? currentSingle.name : currentConnected.latin;
  const activeAudioId = practiceTab === 'single' ? currentSingle.audioId : currentConnected.audioId;
  const activeTip = practiceTab === 'single' ? currentSingle.tip : currentConnected.tip;
  const activeKey = practiceTab === 'single' ? currentSingle.char : currentConnected.id;

  const masteredSet = new Set(writtenLetters);

  useEffect(() => {
    const reqRef = audioRequestIdRef;
    return () => {
      reqRef.current += 1;
      soundManager.stopAll();
    };
  }, []);

  const drawGuideLayer = useCallback(
    async (arabic: string, isConnected: boolean, strokes: StrokeGuide[], withArrows: boolean) => {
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

      const baselineY = isConnected ? CANVAS_SIZE * 0.6 : CANVAS_SIZE * 0.62;
      ctx.beginPath();
      ctx.moveTo(20, baselineY);
      ctx.lineTo(CANVAS_SIZE - 20, baselineY);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(CANVAS_SIZE / 2, 20);
      ctx.lineTo(CANVAS_SIZE / 2, CANVAS_SIZE - 20);
      ctx.stroke();
      ctx.setLineDash([]);

      const fontSize = getGuideFontSize(arabic, isConnected);
      const centerY = isConnected ? CANVAS_SIZE * 0.5 : CANVAS_SIZE * 0.52;

      ctx.fillStyle = '#e2e8f0';
      ctx.font = `bold ${fontSize}px "Noto Naskh Arabic", "Amiri", serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(arabic, CANVAS_SIZE / 2, centerY);

      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.strokeText(arabic, CANVAS_SIZE / 2, centerY);
      ctx.setLineDash([]);

      // Draw directional stroke arrows for single letters
      if (!isConnected && withArrows && strokes.length > 0) {
        drawStrokeGuides(ctx, strokes);
      }

      // Draw right-to-left reading/writing direction hint bar on connected words
      if (isConnected) {
        ctx.save();
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(295, 326);
        ctx.lineTo(65, 326);
        ctx.stroke();
        ctx.setLineDash([]);
        drawArrowhead(ctx, [120, 326], [65, 326], 10, '#0284c7');
        ctx.fillStyle = '#0369a1';
        ctx.font = '800 12px "Nunito", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Arah menulis: kanan ke kiri', 180, 344);
        ctx.restore();
      }
    },
    []
  );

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
    drawGuideLayer(
      activeArabic,
      practiceTab === 'connected',
      practiceTab === 'single' ? currentSingle.strokes : [],
      showArrowGuides
    );
    clearDrawing();
  }, [activeArabic, practiceTab, currentSingle.strokes, showArrowGuides, drawGuideLayer, clearDrawing]);

  const playCurrentAudio = async () => {
    const reqId = ++audioRequestIdRef.current;
    setIsPlayingAudio(true);
    try {
      await soundManager.playArabicAudio(activeAudioId, activeArabic, activeName);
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

    const isConnected = practiceTab === 'connected';
    const fontSize = getGuideFontSize(activeArabic, isConnected);
    const centerY = isConnected ? CANVAS_SIZE * 0.5 : CANVAS_SIZE * 0.52;

    const targetCanvas = document.createElement('canvas');
    targetCanvas.width = CANVAS_SIZE;
    targetCanvas.height = CANVAS_SIZE;
    const tCtx = targetCanvas.getContext('2d');
    const dCtx = drawCanvas.getContext('2d');
    if (!tCtx || !dCtx) return;

    tCtx.fillStyle = '#000000';
    tCtx.font = `bold ${fontSize}px "Noto Naskh Arabic", "Amiri", serif`;
    tCtx.textAlign = 'center';
    tCtx.textBaseline = 'middle';
    tCtx.fillText(activeArabic, CANVAS_SIZE / 2, centerY);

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
    const passed = coveragePercent >= 42;

    setTraceResult({ score: coveragePercent, passed });
    if (passed) {
      soundManager.playCorrect();
      onLetterMastered(activeKey);
    } else {
      soundManager.playWrong();
    }
  };

  const currentListLength = practiceTab === 'single' ? HIJAIYAH_WRITING_LETTERS.length : filteredConnected.length;
  const activeIdx = practiceTab === 'single' ? singleIndex : safeConnectedIdx;

  const goPrev = () => {
    soundManager.playClick();
    if (practiceTab === 'single') {
      setSingleIndex((prev) => Math.max(0, prev - 1));
    } else {
      setConnectedIndex((prev) => Math.max(0, prev - 1));
    }
  };

  const goNext = () => {
    soundManager.playClick();
    if (practiceTab === 'single') {
      setSingleIndex((prev) => Math.min(HIJAIYAH_WRITING_LETTERS.length - 1, prev + 1));
    } else {
      setConnectedIndex((prev) => Math.min(filteredConnected.length - 1, prev + 1));
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      {/* Header & Mode Switch Tabs */}
      <div className="bg-white rounded-3xl p-5 border-4 border-sky-300 shadow-lg mb-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-sky-100 text-sky-900 px-3 py-1 rounded-full text-xs font-black mb-1.5">
              <PenTool className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Latihan Menulis Huruf Hijaiyah</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900">
              {practiceTab === 'single'
                ? 'Menulis 29 Huruf Tunggal (Dengan Panah Arah)'
                : 'Menulis Huruf Sambung & Variasi Huruf Putus'}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              playCurrentAudio();
            }}
            className={`min-h-[48px] px-4 py-2.5 rounded-2xl border-2 font-black text-xs sm:text-sm inline-flex items-center justify-center gap-2 shrink-0 ${
              isPlayingAudio
                ? 'bg-amber-300 border-amber-500 text-amber-950'
                : 'btn-kid-blue text-white border-sky-700'
            }`}
          >
            <Volume2 className="w-5 h-5" aria-hidden="true" />
            <span>{isPlayingAudio ? 'Memutar...' : `Dengar: ${activeName}`}</span>
          </button>
        </div>

        {/* Mode Tabs: Huruf Tunggal vs Huruf Sambung */}
        <div className="grid grid-cols-2 gap-2.5" role="tablist" aria-label="Pilih mode latihan menulis">
          <button
            type="button"
            role="tab"
            aria-selected={practiceTab === 'single'}
            onClick={() => {
              soundManager.playClick();
              setPracticeTab('single');
            }}
            className={`min-h-[48px] px-4 py-2.5 rounded-2xl border-2 font-black text-xs sm:text-sm transition-colors ${
              practiceTab === 'single'
                ? 'bg-sky-700 text-white border-sky-800'
                : 'bg-slate-100 text-slate-800 border-slate-200 hover:bg-slate-200'
            }`}
          >
            Huruf Tunggal (29)
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={practiceTab === 'connected'}
            onClick={() => {
              soundManager.playClick();
              setPracticeTab('connected');
            }}
            className={`min-h-[48px] px-4 py-2.5 rounded-2xl border-2 font-black text-xs sm:text-sm transition-colors ${
              practiceTab === 'connected'
                ? 'bg-emerald-700 text-white border-emerald-800'
                : 'bg-slate-100 text-slate-800 border-slate-200 hover:bg-slate-200'
            }`}
          >
            Huruf Sambung &amp; Putus (20)
          </button>
        </div>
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
                aria-label={`Kanvas menebalkan ${activeName} (${activeArabic})`}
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
                disabled={activeIdx === 0}
                onClick={goPrev}
                className="min-h-[46px] px-3.5 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 font-black text-xs inline-flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Sebelumnya</span>
              </button>

              <span className="text-sm font-black text-slate-900 truncate max-w-[140px]">
                {activeName} ({activeIdx + 1}/{currentListLength})
              </span>

              <button
                type="button"
                disabled={activeIdx >= currentListLength - 1}
                onClick={goNext}
                className="min-h-[46px] px-3.5 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 font-black text-xs inline-flex items-center gap-1"
              >
                <span>Berikutnya</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Controls & Guidance */}
          <div className="flex-1 w-full space-y-4">
            <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-3.5 space-y-2">
              <div className="text-xs font-black text-sky-900">
                Panduan Menulis: {activeName}
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
                {activeTip}
              </p>

              {/* Component Breakdown on Connected Words (showing where letters break) */}
              {practiceTab === 'connected' && (
                <div className="pt-2 border-t border-sky-200">
                  <div className="text-[11px] font-black text-slate-700 mb-1.5">
                    Pola Sambung &amp; Putus (dibaca dari kanan ke kiri):
                  </div>
                  <div className="flex flex-row-reverse flex-wrap justify-end gap-1.5">
                    {currentConnected.parts.map((part, idx) => (
                      <span
                        key={`${part.letter}-${idx}`}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border text-xs font-black ${
                          part.breaksAfter
                            ? 'bg-amber-100 border-amber-400 text-amber-950'
                            : 'bg-emerald-100 border-emerald-300 text-emerald-950'
                        }`}
                      >
                        <span dir="rtl" lang="ar" className="font-arabic text-lg leading-none">
                          {part.letter}
                        </span>
                        <span className="text-[10px]">
                          {part.breaksAfter ? '(Putus kiri)' : '(Sambung)'}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Arrow Guide Toggle for single letters */}
            {practiceTab === 'single' && (
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  aria-pressed={showArrowGuides}
                  onClick={() => {
                    soundManager.playClick();
                    setShowArrowGuides((prev) => !prev);
                  }}
                  className={`min-h-[44px] w-full px-3.5 py-2 rounded-2xl border-2 text-xs font-black inline-flex items-center justify-center gap-2 ${
                    showArrowGuides
                      ? 'bg-orange-100 border-orange-400 text-orange-950'
                      : 'bg-slate-100 border-slate-300 text-slate-800'
                  }`}
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {showArrowGuides ? 'Panah Arah Menulis: Aktif (1, 2...)' : 'Panah Arah Menulis: Disembunyikan'}
                  </span>
                </button>
              </div>
            )}

            {/* Pen Color & Brush */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="block text-xs font-black text-slate-800 mb-1">Warna Pena</span>
                <div className="flex gap-1.5">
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

              <div>
                <span className="block text-xs font-black text-slate-800 mb-1">Kuas</span>
                <div className="flex gap-1.5">
                  {[
                    { label: 'Sedang', width: 12 },
                    { label: 'Tebal', width: 18 },
                  ].map((opt) => (
                    <button
                      key={opt.width}
                      type="button"
                      aria-pressed={brushWidth === opt.width}
                      onClick={() => {
                        soundManager.playClick();
                        setBrushWidth(opt.width);
                      }}
                      className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-black border-2 ${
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
                  ? `Masya Allah, rapi! Cakupan garis panduan ${traceResult.score}%. Latihan ${activeName} selesai!`
                  : `Cakupan garis masih ${traceResult.score}%. Coba tebalkan mengikuti bentuk dan titiknya ya!`}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Selector Section */}
      {practiceTab === 'single' ? (
        <div className="bg-white rounded-3xl p-4 sm:p-5 border-4 border-sky-200 shadow-md">
          <h2 className="text-sm font-black text-slate-900 mb-3">
            Pilih Huruf Tunggal (Selesai: {HIJAIYAH_WRITING_LETTERS.filter((l) => masteredSet.has(l.char)).length}/29)
          </h2>
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
            {HIJAIYAH_WRITING_LETTERS.map((item, idx) => {
              const isSelected = idx === singleIndex;
              const isDone = masteredSet.has(item.char);
              return (
                <button
                  key={item.char}
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    setSingleIndex(idx);
                  }}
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
      ) : (
        <div className="bg-white rounded-3xl p-4 sm:p-5 border-4 border-emerald-200 shadow-md space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="text-sm font-black text-slate-900">
              Pilih Kata Sambung &amp; Huruf Putus (ا د ذ ر ز و)
            </h2>
            <span className="text-xs font-extrabold text-emerald-900">
              Selesai: {CONNECTED_WRITING_WORDS.filter((w) => masteredSet.has(w.id)).length}/{CONNECTED_WRITING_WORDS.length}
            </span>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter pola sambung huruf">
            {CONNECTED_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={connectedFilter === f.id}
                onClick={() => {
                  soundManager.playClick();
                  setConnectedFilter(f.id);
                  setConnectedIndex(0);
                }}
                className={`min-h-[44px] px-3 py-1.5 rounded-2xl border-2 text-xs font-black ${
                  connectedFilter === f.id
                    ? 'bg-emerald-700 text-white border-emerald-800'
                    : 'bg-slate-100 text-slate-800 border-slate-200 hover:bg-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {filteredConnected.map((word, idx) => {
              const isSelected = idx === safeConnectedIdx;
              const isDone = masteredSet.has(word.id);
              return (
                <button
                  key={word.id}
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    setConnectedIndex(idx);
                  }}
                  aria-pressed={isSelected}
                  className={`relative min-h-[72px] p-2.5 rounded-2xl border-2 flex flex-col items-center justify-center gap-1 transition-all ${
                    isSelected
                      ? 'bg-amber-200 border-amber-500 text-amber-950 font-black scale-102'
                      : isDone
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                        : 'bg-slate-50 border-slate-200 text-slate-900 hover:border-emerald-300'
                  }`}
                >
                  <span dir="rtl" lang="ar" className="font-arabic text-2xl sm:text-3xl font-bold leading-relaxed">
                    {word.arabic}
                  </span>
                  <span className="text-[11px] font-extrabold text-slate-700 truncate max-w-full">
                    {word.latin}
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
      )}
    </div>
  );
};
