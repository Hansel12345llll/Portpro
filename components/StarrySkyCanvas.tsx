// 1. Tambahkan <canvas id="stars"></canvas> di luar <main> atau di absolute layer di layout
// 2. Gunakan script di bawah ini, letakkan di layout.tsx atau _app.tsx

'use client';

import { useEffect } from 'react';

export default function StarrySkyCanvas() {
  useEffect(() => {
    const canvas = document.getElementById('stars') as HTMLCanvasElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const stars: { x: number; y: number; radius: number; opacity: number; speed: number }[] = [];
    for (let i = 0; i < 150; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.2 + 0.2,
        opacity: Math.random(),
        speed: Math.random() * 0.5 + 0.2,
      });
    }

    const meteors: { x: number; y: number; length: number; speed: number; alpha: number }[] = [];

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      // Stars
      stars.forEach((s) => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${s.opacity})`;
        ctx.fill();
        // Twinkle
        s.opacity += (Math.random() - 0.5) * 0.05;
        s.opacity = Math.max(0.1, Math.min(1, s.opacity));
      });

      // Meteors
      meteors.forEach((m, i) => {
        ctx.beginPath();
        const grad = ctx.createLinearGradient(m.x, m.y, m.x + m.length, m.y + m.length);
        grad.addColorStop(0, 'rgba(255,255,255,' + m.alpha + ')');
        grad.addColorStop(1, 'transparent');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x + m.length, m.y + m.length);
        ctx.stroke();
        m.x += m.speed;
        m.y += m.speed;
        m.alpha -= 0.01;
        if (m.alpha <= 0) meteors.splice(i, 1);
      });

      requestAnimationFrame(draw);
    };

    draw();

    const createMeteor = () => {
      meteors.push({
        x: Math.random() * width * 0.8,
        y: Math.random() * height * 0.3,
        length: Math.random() * 80 + 50,
        speed: Math.random() * 4 + 2,
        alpha: 1,
      });
    };

    const meteorInterval = setInterval(createMeteor, 8000);

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(meteorInterval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      id="stars"
      className="fixed top-0 left-0 w-full h-full z-[-10] pointer-events-none"
    />
  );
}
