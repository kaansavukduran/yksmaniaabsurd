import React, { useEffect, useRef, useState } from 'react';
import { Eraser, PenTool, RotateCcw, Trash2, X } from 'lucide-react';
import { AudioManager } from '../audio/AudioManager';

interface ScratchpadOverlayProps {
  open: boolean;
  onClose: () => void;
  title?: string;
}

interface Stroke {
  color: string;
  width: number;
  points: { x: number; y: number }[];
}

const COLORS = [
  { id: 'ink', hex: '#102931', label: 'Koyu Mürekkep' },
  { id: 'crimson', hex: '#E11D48', label: 'Kırmızı Kalem' },
  { id: 'cobalt', hex: '#2563EB', label: 'Mavi Kalem' },
  { id: 'emerald', hex: '#16A34A', label: 'Yeşil Kalem' },
];

export const ScratchpadOverlay: React.FC<ScratchpadOverlayProps> = ({
  open,
  onClose,
  title = 'Karalama Kâğıdı (Çözüm Tahtası)',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [drawing, setDrawing] = useState(false);
  const [color, setColor] = useState('#102931');
  const [penSize, setPenSize] = useState(3);
  const [eraser, setEraser] = useState(false);

  const redraw = (list: Stroke[]) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#FFFDF7';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle dot grid like math notebook
    ctx.fillStyle = 'rgba(16, 41, 49, 0.12)';
    for (let x = 20; x < canvas.width; x += 24) {
      for (let y = 20; y < canvas.height; y += 24) {
        ctx.fillRect(x, y, 2, 2);
      }
    }

    for (const s of list) {
      if (s.points.length < 2) continue;
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(s.points[0].x, s.points[0].y);
      for (let i = 1; i < s.points.length; i++) {
        ctx.lineTo(s.points[i].x, s.points[i].y);
      }
      ctx.stroke();
    }
  };

  useEffect(() => {
    if (open) redraw(strokes);
  }, [open, strokes]);

  if (!open) return null;

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = e.currentTarget.width / rect.width;
    const scaleY = e.currentTarget.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handleDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getCoords(e);
    setDrawing(true);
    setStrokes((prev) => [
      ...prev,
      { color: eraser ? '#FFFDF7' : color, width: eraser ? 18 : penSize, points: [pt, pt] },
    ]);
  };

  const handleMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing) return;
    const pt = getCoords(e);
    setStrokes((prev) => {
      if (prev.length === 0) return prev;
      const copy = [...prev];
      const last = copy[copy.length - 1];
      copy[copy.length - 1] = { ...last, points: [...last.points, pt] };
      return copy;
    });
  };

  const handleUp = () => setDrawing(false);

  return (
    <div className="scratchpad-modal" role="dialog" aria-label={title}>
      <div className="scratchpad-box">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.65rem', flexWrap: 'wrap' }}>
          <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem' }}>
            ✏️ {title}
          </strong>
          <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
            {COLORS.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-label={c.label}
                onClick={() => {
                  setEraser(false);
                  setColor(c.hex);
                }}
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: '50%',
                  background: c.hex,
                  border: !eraser && color === c.hex ? '3px solid #FBBF24' : '2px solid #102931',
                  cursor: 'pointer',
                }}
              />
            ))}
            <button
              type="button"
              className={`btn btn-sm ${!eraser && penSize === 3 ? 'btn-amber' : 'btn-paper'}`}
              onClick={() => {
                setEraser(false);
                setPenSize(3);
              }}
            >
              <PenTool size={13} /> İnce
            </button>
            <button
              type="button"
              className={`btn btn-sm ${!eraser && penSize === 7 ? 'btn-amber' : 'btn-paper'}`}
              onClick={() => {
                setEraser(false);
                setPenSize(7);
              }}
            >
              Kalın
            </button>
            <button
              type="button"
              className={`btn btn-sm ${eraser ? 'btn-aqua' : 'btn-paper'}`}
              onClick={() => setEraser((v) => !v)}
            >
              <Eraser size={13} /> Silgi
            </button>
            <button
              type="button"
              className="btn btn-sm btn-paper"
              onClick={() => {
                AudioManager.playSfx('click');
                setStrokes((prev) => prev.slice(0, -1));
              }}
            >
              <RotateCcw size={13} /> Geri Al
            </button>
            <button
              type="button"
              className="btn btn-sm btn-crimson"
              onClick={() => {
                AudioManager.playSfx('click');
                setStrokes([]);
              }}
            >
              <Trash2 size={13} /> Temizle
            </button>
            <button
              type="button"
              className="btn btn-sm btn-dark"
              onClick={() => {
                AudioManager.playSfx('click');
                onClose();
              }}
            >
              <X size={14} /> Kapat
            </button>
          </div>
        </div>

        <canvas
          ref={canvasRef}
          width={740}
          height={400}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerUp={handleUp}
          onPointerCancel={handleUp}
          style={{
            width: '100%',
            height: 'auto',
            border: '2.5px solid var(--ink)',
            borderRadius: 12,
            touchAction: 'none',
            cursor: eraser ? 'cell' : 'crosshair',
            display: 'block',
          }}
        />
        <p style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: '0.45rem' }}>
          İpucu: Çizimlerin kapatınca korunur; fare veya dokunmatik ekranla işlem yapabilirsin.
        </p>
      </div>
    </div>
  );
};
