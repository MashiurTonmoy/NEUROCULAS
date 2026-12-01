import React from 'react';
import dynamic from 'next/dynamic';

const ThreeScene = dynamic(() => import('@/components/ThreeScene'), { ssr: false });

export default function CinematicHero() {
  return (
    <section className="hero" id="home" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* 3D WebGL Canvas Layer */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      >
        <ThreeScene />
      </div>

      {/* Atmospheric lighting glows */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          left: '20%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.14) 0%, transparent 70%)',
          filter: 'blur(70px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-15%',
          right: '5%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.12) 0%, transparent 70%)',
          filter: 'blur(80px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
        <div>
          <div className="eyebrow">Enterprise SaaS &amp; Custom Software</div>
          <h1
            style={{
              background: 'linear-gradient(135deg, #ffffff 0%, #cbd5e1 55%, #64748b 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.03em',
              fontWeight: 800,
            }}
          >
            Modern Software That Simplifies Business.
          </h1>
          <div
            style={{
              color: 'var(--accent-ink)',
              fontWeight: 600,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              fontSize: '14px',
              marginBottom: '16px',
            }}
          >
            Building the Future of Business Software
          </div>
          <p className="lead" style={{ color: 'var(--ink-soft)', maxWidth: '520px' }}>
            Neuroculas builds modern SaaS solutions that help startups, educational institutions,
            and factories manage operations efficiently through simple, reliable, and scalable software.
          </p>
          <div className="hero-ctas">
            <a
              href="#contact"
              className="btn btn-primary"
              style={{
                background: 'var(--accent)',
                boxShadow: '0 0 24px rgba(59, 130, 246, 0.45)',
              }}
            >
              Get Started
            </a>
            <a
              href="#products"
              className="btn btn-secondary"
              style={{
                borderColor: 'var(--surface-border)',
                color: 'var(--ink)',
              }}
            >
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
