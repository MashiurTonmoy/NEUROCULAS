import { useEffect } from 'react';

export default function ParticleBackground() {
  useEffect(() => {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animId;

    const CONFIG = {
      count: 70,
      maxSize: 2.5,
      maxSpeed: 0.4,
      color: '167, 139, 250',
      lineColor: '124, 58, 237',
      linkDist: 140,
    };

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function createParticle() {
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * CONFIG.maxSpeed * 2,
        vy: (Math.random() - 0.5) * CONFIG.maxSpeed * 2,
        size: Math.random() * CONFIG.maxSize + 0.5,
        alpha: Math.random() * 0.5 + 0.2,
      };
    }

    function init() {
      particles = [];
      for (let i = 0; i < CONFIG.count; i++) particles.push(createParticle());
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONFIG.linkDist) {
            const opacity = (1 - dist / CONFIG.linkDist) * 0.15;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${CONFIG.lineColor}, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${CONFIG.color}, ${p.alpha})`;
        ctx.fill();
      });
    }

    function update() {
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
      });
    }

    function loop() {
      update();
      draw();
      animId = requestAnimationFrame(loop);
    }

    resize();
    init();
    loop();
    window.addEventListener('resize', () => { resize(); init(); });

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', () => {});
    };
  }, []);

  return <canvas id="particleCanvas"></canvas>;
}
