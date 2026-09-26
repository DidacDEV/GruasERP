'use client';

import { useRef, useState } from 'react';

type Props = {
  onSave: (dataUrl: string) => void;
};

// Captura la firma del cliente en un <canvas>. Se guarda como PNG en base64 (Service.signature).
export default function SignaturePad({ onSave }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const [hasDrawn, setHasDrawn] = useState(false);

  // El canvas mide 320x140 px por dentro, pero en un móvil estrecho se muestra más pequeño
  // (w-full): hay que escalar la posición del dedo a esas coordenadas internas, o el trazo sale
  // desplazado respecto a donde se toca.
  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) * canvas.width) / rect.width,
      y: ((e.clientY - rect.top) * canvas.height) / rect.height,
    };
  };

  const startDrawing = (e: React.PointerEvent<HTMLCanvasElement>) => {
    isDrawingRef.current = true;
    const ctx = canvasRef.current!.getContext('2d')!;
    const { x, y } = getPoint(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const ctx = canvasRef.current!.getContext('2d')!;
    const { x, y } = getPoint(e);
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#111827';
    ctx.lineTo(x, y);
    ctx.stroke();
    setHasDrawn(true);
  };

  const stopDrawing = () => {
    isDrawingRef.current = false;
  };

  const clear = () => {
    const canvas = canvasRef.current!;
    canvas.getContext('2d')!.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
  };

  const save = () => {
    onSave(canvasRef.current!.toDataURL('image/png'));
  };

  return (
    <div>
      <canvas
        ref={canvasRef}
        width={320}
        height={140}
        onPointerDown={startDrawing}
        onPointerMove={draw}
        onPointerUp={stopDrawing}
        onPointerLeave={stopDrawing}
        className="w-full max-w-xs bg-white border border-gray-300 rounded-md touch-none"
      />
      <div className="flex gap-3 mt-2">
        <button type="button" onClick={clear} className="text-sm text-gray-500 hover:text-gray-700">
          Borrar
        </button>
        <button
          type="button"
          onClick={save}
          disabled={!hasDrawn}
          className="rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
        >
          Firmar y completar
        </button>
      </div>
    </div>
  );
}
