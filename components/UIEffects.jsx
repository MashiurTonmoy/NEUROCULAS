import { useEffect } from 'react';

const sections = ['hero', 'about', 'skills', 'projects', 'services', 'testimonials', 'process', 'pricing', 'contact'];

export function SectionNav() {
  useEffect(() => {
    const dots = document.querySelectorAll('.section-nav-item');

    sections.forEach((id, index) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
          dots.forEach(d => d.classList.remove('active'));
          if (dots[index]) dots[index].classList.add('active');
        }
      }, { threshold: 0.4 });
      obs.observe(el);
    });

    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        const target = document.getElementById(dot.dataset.target);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    });

    const nav = document.getElementById('nav');
    function onScroll() {
      if (nav) nav.classList.toggle('scrolled', window.scrollY > 60);
    }
    window.addEventListener('scroll', onScroll, { passive: true });

    const prog = document.getElementById('scrollProgress');
    function onScrollProg() {
      const total = document.body.scrollHeight - window.innerHeight;
      if (prog) prog.style.width = (window.scrollY / total * 100) + '%';
    }
    window.addEventListener('scroll', onScrollProg, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('scroll', onScrollProg);
    };
  }, []);

  return (
    <div className="section-nav" id="sectionNav">
      {sections.map((s, i) => (
        <div
          key={s}
          className={`section-nav-item${i === 0 ? ' active' : ''}`}
          data-target={s}
          title={s.charAt(0).toUpperCase() + s.slice(1)}
        ></div>
      ))}
    </div>
  );
}

export function HUD() {
  useEffect(() => {
    const speedEl = document.getElementById('speedNum');
    if (!speedEl) return;
    let lastY = 0, speed = 0, displayed = 0, decayId;

    function decay() {
      speed = Math.max(0, speed - 3);
      displayed += (speed - displayed) * 0.15;
      speedEl.textContent = Math.round(displayed);
      speedEl.style.color = speed > 200 ? '#f59e0b' : 'var(--primary-light)';
      if (speed > 0 || Math.round(displayed) > 0) {
        decayId = requestAnimationFrame(decay);
      } else {
        speedEl.textContent = '0';
      }
    }

    function onScroll() {
      const delta = Math.abs(window.scrollY - lastY);
      lastY = window.scrollY;
      speed = Math.min(350, speed + delta * 1.5);
      cancelAnimationFrame(decayId);
      decay();
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="hud" id="hud">
      <div className="hud-speed">
        <span className="speed-num" id="speedNum">0</span>
        <span className="speed-unit">km/h</span>
      </div>
      <div className="hud-label">SCROLL SPEED</div>
    </div>
  );
}

export function RevealObserver() {
  useEffect(() => {
    const cards = document.querySelectorAll('.reveal-card');
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    cards.forEach(c => obs.observe(c));
    return () => obs.disconnect();
  }, []);
  return null;
}

export function TiltEffect() {
  useEffect(() => {
    const cards = document.querySelectorAll('.glass-card');
    const handlers = [];

    cards.forEach(card => {
      const mm = e => {
        const rect = card.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top  + rect.height / 2;
        const dx = (e.clientX - cx) / (rect.width / 2);
        const dy = (e.clientY - cy) / (rect.height / 2);
        card.style.transform = `perspective(600px) rotateX(${-dy * 4}deg) rotateY(${dx * 6}deg) translateY(-4px)`;
      };
      const ml = () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.5s ease';
        setTimeout(() => { card.style.transition = ''; }, 500);
      };
      card.addEventListener('mousemove', mm);
      card.addEventListener('mouseleave', ml);
      handlers.push({ card, mm, ml });
    });

    return () => {
      handlers.forEach(({ card, mm, ml }) => {
        card.removeEventListener('mousemove', mm);
        card.removeEventListener('mouseleave', ml);
      });
    };
  }, []);
  return null;
}
