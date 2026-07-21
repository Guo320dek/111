import { useRef, useEffect, useState } from 'react';
import type { Dish } from '../data/dishes';

interface Props {
  dishes: Dish[];
  rotation: number;
}

const COLORS = [
  '#c41e3a', '#d4842a', '#2d6a4f', '#b5838d',
  '#6b4e3d', '#a0522d', '#4a7c59', '#c9a96e',
  '#8b2500', '#556b2f', '#a67c00', '#5c4033',
];

function useResponsiveSize() {
  const [size, setSize] = useState(() => Math.min(window.innerWidth * 0.8, 380));
  useEffect(() => {
    const handler = () => setSize(Math.min(window.innerWidth * 0.8, 380));
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);
  return size;
}

export default function WheelCanvas({ dishes, rotation }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sliceAngle = 360 / dishes.length;
  const size = useResponsiveSize();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width;
    const center = size / 2;
    const radius = center - 10;

    ctx.clearRect(0, 0, size, size);

    dishes.forEach((dish, i) => {
      const startAngle = (i * sliceAngle - 90) * (Math.PI / 180);
      const endAngle = ((i + 1) * sliceAngle - 90) * (Math.PI / 180);

      ctx.beginPath();
      ctx.moveTo(center, center);
      ctx.arc(center, center, radius, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = COLORS[i % COLORS.length];
      ctx.fill();
      ctx.strokeStyle = '#1a0000';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.save();
      ctx.translate(center, center);
      const midAngle = startAngle + (endAngle - startAngle) / 2;
      ctx.rotate(midAngle);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fff';
      ctx.font = `bold ${Math.max(11, 200 / dishes.length)}px sans-serif`;
      ctx.fillText(dish.emoji, radius * 0.6, 6);
      ctx.font = `${Math.max(9, 160 / dishes.length)}px sans-serif`;
      ctx.fillText(dish.name, radius * 0.45, 22);
      ctx.restore();
    });

    // Center circle
    ctx.beginPath();
    ctx.arc(center, center, 30, 0, Math.PI * 2);
    ctx.fillStyle = '#1a0000';
    ctx.fill();
    ctx.strokeStyle = '#ffd700';
    ctx.lineWidth = 3;
    ctx.stroke();
  }, [dishes, sliceAngle]);

  return (
    <canvas
      ref={canvasRef}
      width={size}
      height={size}
      style={{
        transform: `rotate(${rotation}deg)`,
        transition: rotation === 0
          ? 'none'
          : 'transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)',
        borderRadius: '50%',
        boxShadow: '0 0 40px rgba(255, 215, 0, 0.3), 0 0 80px rgba(255, 215, 0, 0.1)',
      }}
    />
  );
}
