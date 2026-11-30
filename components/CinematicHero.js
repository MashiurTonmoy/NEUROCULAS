import React from 'react';
import dynamic from 'next/dynamic';

const ThreeScene = dynamic(() => import('@/components/ThreeScene'), { ssr: false });

export default function CinematicHero() {
  return (
    <section className="hero" id="home" style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, opacity: 0.75 }}>
        <ThreeScene />
      </div>

      <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
        <div>
          <h1 style={{ background: 'linear-gradient(to right, #ffffff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Modern Software That Simplifies Business.
          </h1>
          <div style={{ color: "var(--accent-ink)", fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '12px' }}>
            Building the Future of Business Software
          </div>
          <p className="lead" style={{ color: 'var(--ink-soft)' }}>
            Neuroculas builds modern SaaS solutions that help startups,
            educational institutions, and factories manage operations
            efficiently through simple, reliable, and scalable software.
          </p>
          <div className="hero-ctas">
            <a href="#contact" className="btn btn-primary" style={{ background: 'var(--accent)', boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)' }}>
              Get Started
            </a>
            <a href="#products" className="btn btn-secondary" style={{ background: 'transparent', borderColor: 'var(--surface-border)', color: 'var(--ink)' }}>
              View Products
            </a>
          </div>
          <div className="hero-trust">
            <div>
              <b style={{ color: 'var(--ink)' }}>4</b>Core Products
            </div>
            <div>
              <b style={{ color: 'var(--ink)' }}>$45</b>Starting Price
            </div>
            <div>
              <b style={{ color: 'var(--ink)' }}>24/7</b>Dedicated Support
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
