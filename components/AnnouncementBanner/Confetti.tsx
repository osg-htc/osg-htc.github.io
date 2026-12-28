'use client';

import { useEffect, useRef } from 'react';
import { Box } from '@mui/material';

const CONFETTI_COLORS = [
  'rgb(249 65 68 / 0.5)',
  'rgb(248 150 30 / 0.47)',
  'rgb(249 199 79 / 0.26)',
  'rgb(144 190 109 / 0.62)',
  'rgb(67 170 139 / 0.44)',
  'rgb(87 117 144 / 0.53)',
  'rgb(181 23 158 / 0.54)'
];

type Piece = {
  /** Position as a fraction of the canvas, so a resize rescales rather than reshuffles. */
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  angle: number;
  /** Horizontal squash, faking a flat piece of paper caught mid-tumble. */
  squash: number;
};

/**
 * A static scatter of confetti rendered on a canvas that fills its
 * nearest positioned ancestor.
 * Pieces are laid out once and only redrawn when the canvas changes size.
 */
export function Confetti() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let pieces: Piece[] = [];

    const makePiece = (): Piece => {
      const size = 5 + Math.random() * 5;
      return {
        x: Math.random(),
        y: Math.random(),
        w: size,
        h: size * (0.4 + Math.random() * 0.5),
        color:
          CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        angle: Math.random() * Math.PI * 2,
        // Floored so a piece frozen edge-on is still a visible sliver.
        squash: 0.35 + Math.random() * 0.65,
      };
    };

    const draw = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Roughly one piece per 12px of banner width keeps density consistent
      // across screen sizes.
      const count = Math.max(40, Math.round(width / 12));
      if (pieces.length !== count) {
        pieces = Array.from({ length: count }, makePiece);
      }

      ctx.clearRect(0, 0, width, height);
      ctx.globalAlpha = 0.9;
      for (const p of pieces) {
        ctx.save();
        ctx.translate(p.x * width, p.y * height);
        ctx.rotate(p.angle);
        ctx.fillStyle = p.color;
        ctx.fillRect((-p.w * p.squash) / 2, -p.h / 2, p.w * p.squash, p.h);
        ctx.restore();
      }
    };

    draw();

    const observer = new ResizeObserver(draw);
    observer.observe(canvas);

    return () => observer.disconnect();
  }, []);

  return (
    <Box
      component='canvas'
      ref={canvasRef}
      aria-hidden
      sx={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    />
  );
}
