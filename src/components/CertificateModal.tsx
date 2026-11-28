import React, { useEffect, useRef, useState } from 'react';
import { Download, X, Award } from 'lucide-react';
import type { IqroVolume } from '../data/types';
import { soundManager } from '../utils/soundEffects';

interface CertificateModalProps {
  volume: IqroVolume;
  starsEarned: number;
  maxStars: number;
  defaultChildName: string;
  onClose: () => void;
}

function drawCertificateCanvas(
  canvas: HTMLCanvasElement,
  childName: string,
  volume: IqroVolume,
  starsEarned: number,
  maxStars: number
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const w = 1400;
  const h = 1000;
  canvas.width = w;
  canvas.height = h;

  // Background paper
  ctx.fillStyle = '#fffbeb';
  ctx.fillRect(0, 0, w, h);

  // Outer emerald frame
  ctx.strokeStyle = '#047857';
  ctx.lineWidth = 28;
  ctx.strokeRect(36, 36, w - 72, h - 72);

  // Inner gold accent frame
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 6;
  ctx.strokeRect(68, 68, w - 136, h - 136);

  // Subtle corner ornaments
  const corners = [
    [96, 96],
    [w - 96, 96],
    [96, h - 96],
    [w - 96, h - 96],
  ];
  ctx.fillStyle = '#047857';
  corners.forEach(([cx, cy]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.textAlign = 'center';

  // Arabic Basmalah / Praise header
  ctx.fillStyle = '#065f46';
  ctx.font = 'bold 42px "Noto Naskh Arabic", "Amiri", serif';
  ctx.fillText('بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', w / 2, 165);

  // Certificate Title
  ctx.fillStyle = '#b45309';
  ctx.font = '900 54px "Nunito", system-ui, sans-serif';
  ctx.fillText('PIAGAM KELULUSAN JILID', w / 2, 245);

  // Divider line
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(w / 2 - 280, 272);
  ctx.lineTo(w / 2 + 280, 272);
  ctx.stroke();

  // Subtitle
  ctx.fillStyle = '#334155';
  ctx.font = '700 28px "Nunito", system-ui, sans-serif';
  ctx.fillText('Diberikan dengan penuh rasa syukur kepada:', w / 2, 340);

  // Child Name
  ctx.fillStyle = '#0f172a';
  ctx.font = '900 72px "Nunito", system-ui, sans-serif';
  ctx.fillText(childName.trim() || 'Ananda', w / 2, 435);

  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(w / 2 - 360, 460);
  ctx.lineTo(w / 2 + 360, 460);
  ctx.stroke();

  // Achievement text
  ctx.fillStyle = '#334155';
  ctx.font = '700 28px "Nunito", system-ui, sans-serif';
  ctx.fillText('Telah menyelesaikan seluruh tahap belajar dan kuis pada:', w / 2, 535);

  // Volume Badge Box
  ctx.fillStyle = '#ecfdf5';
  ctx.strokeStyle = '#10b981';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(w / 2 - 340, 565, 680, 125, 24);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#065f46';
  ctx.font = '900 46px "Nunito", system-ui, sans-serif';
  ctx.fillText(volume.title.toUpperCase(), w / 2, 622);

  ctx.fillStyle = '#047857';
  ctx.font = '700 24px "Nunito", system-ui, sans-serif';
  ctx.fillText(volume.subtitle, w / 2, 665);

  // Stars summary
  ctx.fillStyle = '#b45309';
  ctx.font = '800 32px "Nunito", system-ui, sans-serif';
  ctx.fillText(`Perolehan Bintang: ${starsEarned} dari ${maxStars} Bintang`, w / 2, 760);

  // Date & Signature footer
  const formattedDate = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  ctx.fillStyle = '#475569';
  ctx.font = '700 24px "Nunito", system-ui, sans-serif';
  ctx.fillText(`Diterbitkan pada ${formattedDate}`, w / 2, 835);

  ctx.fillStyle = '#0f766e';
  ctx.font = '800 26px "Nunito", system-ui, sans-serif';
  ctx.fillText('Petualangan Iqro - Belajar Membaca Al-Qur\'an', w / 2, 888);
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  volume,
  starsEarned,
  maxStars,
  defaultChildName,
  onClose,
}) => {
  const [childName, setChildName] = useState(defaultChildName);
  const [downloadStatus, setDownloadStatus] = useState<string>('');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (!canvasRef.current) return;
    drawCertificateCanvas(canvasRef.current, childName, volume, starsEarned, maxStars);
  }, [childName, volume, starsEarned, maxStars]);

  const handleDownloadPng = () => {
    if (!canvasRef.current) return;
    soundManager.playClick();
    const safeFileName = `Piagam-${volume.title.replace(/\s+/g, '-')}-${(childName.trim() || 'Ananda').replace(/[^a-zA-Z0-9_-]/g, '_')}.png`;

    canvasRef.current.toBlob((blob) => {
      if (!blob) {
        setDownloadStatus('Gagal membuat gambar PNG. Silakan coba lagi.');
        return;
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = safeFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      setDownloadStatus(`Piagam "${safeFileName}" siap diunduh!`);
    }, 'image/png');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="fixed inset-0 z-50 bg-slate-900/75 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto border-4 border-amber-300 shadow-2xl p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 pb-4 border-b-2 border-slate-100">
          <div className="flex items-center gap-2.5">
            <Award className="w-7 h-7 text-amber-600" aria-hidden="true" />
            <div>
              <h2 id="certificate-modal-title" className="text-lg sm:text-xl font-black text-slate-900">
                Piagam Lulus {volume.title}
              </h2>
              <p className="text-xs font-semibold text-slate-600">
                Sesuaikan nama anak jika perlu, lalu unduh sebagai gambar PNG.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              onClose();
            }}
            aria-label="Tutup pratinjau piagam"
            className="min-h-[44px] min-w-[44px] rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4">
          <label htmlFor="certificate-child-name" className="block text-xs font-black text-slate-800 mb-1">
            Nama di Piagam
          </label>
          <input
            id="certificate-child-name"
            type="text"
            maxLength={32}
            value={childName}
            onChange={(e) => setChildName(e.target.value)}
            placeholder="Masukkan nama anak"
            className="w-full min-h-[46px] px-3.5 py-2 rounded-xl border-2 border-slate-300 bg-slate-50 text-slate-900 font-bold text-sm"
          />
        </div>

        <div className="mt-4 rounded-2xl overflow-hidden border-2 border-amber-200 bg-amber-50">
          <canvas
            ref={canvasRef}
            width={1400}
            height={1000}
            aria-label={`Pratinjau piagam kelulusan ${volume.title} untuk ${childName || 'Ananda'}`}
            className="w-full h-auto block"
          />
        </div>

        {downloadStatus && (
          <p className="mt-3 text-xs sm:text-sm font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2" role="status">
            {downloadStatus}
          </p>
        )}

        <div className="mt-4 flex flex-col sm:flex-row gap-2.5 justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[48px] px-5 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-sm"
          >
            Tutup
          </button>
          <button
            type="button"
            onClick={handleDownloadPng}
            className="min-h-[48px] btn-kid-green px-5 py-2.5 rounded-2xl text-white font-black text-sm inline-flex items-center justify-center gap-2"
          >
            <Download className="w-5 h-5" aria-hidden="true" />
            <span>Unduh Gambar Piagam (PNG)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
