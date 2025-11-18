"use client";

import { useEffect, useRef, useState } from 'react';

export default function ThumbnailStudio() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [title, setTitle] = useState('10 Airport Hacks');
  const [subtitle, setSubtitle] = useState('Save $$$ & Time');
  const [bg, setBg] = useState<'purple' | 'teal' | 'red' | 'black'>('purple');
  const [emoji, setEmoji] = useState('??');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = (canvas.width = 1280);
    const h = (canvas.height = 720);

    // Background
    const gradients: Record<string, [string, string]> = {
      purple: ['#0f0c29', '#7c3aed'],
      teal: ['#0b2a2a', '#14b8a6'],
      red: ['#2b0b0b', '#ef4444'],
      black: ['#0b0b10', '#111827'],
    };
    const g = ctx.createLinearGradient(0, 0, w, h);
    const [c1, c2] = gradients[bg];
    g.addColorStop(0, c1);
    g.addColorStop(1, c2);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Accent burst
    ctx.globalAlpha = 0.2;
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 60; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const r = Math.random() * 120 + 20;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Emoji
    ctx.font = '200px system-ui, Apple Color Emoji, Segoe UI Emoji';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(emoji, 80, 80);

    // Title
    ctx.font = 'bold 120px Inter, ui-sans-serif, system-ui';
    ctx.fillStyle = '#ffffff';
    wrapText(ctx, title.toUpperCase(), 320, 120, w - 360, 120);

    // Subtitle
    ctx.font = 'bold 64px Inter, ui-sans-serif, system-ui';
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    wrapText(ctx, subtitle, 320, 420, w - 360, 72);

    // Stroke border
    ctx.strokeStyle = 'rgba(255,255,255,0.15)';
    ctx.lineWidth = 12;
    ctx.strokeRect(6, 6, w - 12, h - 12);
  }, [title, subtitle, bg, emoji]);

  const download = () => {
    const url = canvasRef.current?.toDataURL('image/png');
    if (!url) return;
    const a = document.createElement('a');
    a.href = url;
    a.download = `${slugify(title)}-thumbnail.png`;
    a.click();
  };

  return (
    <div className="grid gap-6">
      <div className="card p-6">
        <h1 className="text-2xl font-semibold mb-4">Thumbnail studio</h1>
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="label">Title</label>
            <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div>
            <label className="label">Subtitle</label>
            <input className="input" value={subtitle} onChange={(e) => setSubtitle(e.target.value)} />
          </div>
          <div>
            <label className="label">Background</label>
            <select className="input" value={bg} onChange={(e) => setBg(e.target.value as any)}>
              <option value="purple">Purple</option>
              <option value="teal">Teal</option>
              <option value="red">Red</option>
              <option value="black">Black</option>
            </select>
          </div>
          <div>
            <label className="label">Emoji</label>
            <input className="input" value={emoji} onChange={(e) => setEmoji(e.target.value)} />
          </div>
        </div>
        <div className="mt-4">
          <button className="btn btn-primary" onClick={download}>Download PNG</button>
        </div>
      </div>

      <div className="card p-4 overflow-auto">
        <canvas ref={canvasRef} className="w-full h-auto" />
      </div>
    </div>
  );
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    const testWidth = metrics.width;
    if (testWidth > maxWidth && n > 0) {
      ctx.fillText(line, x, yy);
      line = words[n] + ' ';
      yy += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, yy);
}

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}
