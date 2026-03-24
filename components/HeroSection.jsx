import { useEffect } from 'react';

export default function HeroSection() {
  useEffect(() => {
    const phrases = [
      'AI Automation Developer',
      'Full Stack Engineer',
      'Founder of Neuroculas',
      'Building the Future with AI',
    ];
    let pi = 0, ci = 0, deleting = false;
    const el = document.getElementById('typeText');
    if (!el) return;

    function tick() {
      const current = phrases[pi];
      if (!deleting) {
        el.textContent = current.slice(0, ci + 1);
        ci++;
        if (ci === current.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
      } else {
        el.textContent = current.slice(0, ci - 1);
        ci--;
        if (ci === 0) {
          deleting = false;
          pi = (pi + 1) % phrases.length;
        }
      }
      setTimeout(tick, deleting ? 45 : 90);
    }
    tick();
  }, []);

  return (
    <section className="road-section hero-section" id="hero">
      <div className="hero-content">
        <div className="hero-logo" aria-label="Neuroculas logo">
          <div className="hex-ring hex-ring--outer"></div>
          <div className="hex-ring hex-ring--mid"></div>
          <div className="hex-ring hex-ring--inner"></div>
          <div className="hex-core">
            <span className="hex-letter">N</span>
          </div>
          <div className="orbit orbit--1"><div className="orbit-dot"></div></div>
          <div className="orbit orbit--2"><div className="orbit-dot"></div></div>
          <div className="orbit orbit--3"><div className="orbit-dot"></div></div>
        </div>

        <div className="hero-text">
          <div className="hero-overline">
            <span className="overline-dash"></span>
            <span>PORTFOLIO 2025</span>
            <span className="overline-dash"></span>
          </div>
          <h1 className="hero-title">
            <span className="title-word" style={{'--delay': 0}}>NEURO</span>
            <span className="title-word title-accent" style={{'--delay': 100}}>CULAS</span>
          </h1>
          <p className="hero-subtitle">
            <span id="typeText"></span>
            <span className="type-cursor">_</span>
          </p>
          <div className="hero-badges">
            <span className="badge">AI Systems</span>
            <span className="badge">Automation</span>
            <span className="badge">Full Stack</span>
          </div>
          <div className="hero-cta">
            <a href="#about" className="cta-btn">
              <span>Begin Journey</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a href="#contact" className="cta-link">Let&apos;s Collaborate →</a>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-wheel"></div>
        <span>SCROLL TO DRIVE</span>
      </div>
    </section>
  );
}
