import { useEffect, useRef, useState } from 'react';

const testimonials = [
  {
    text: 'Tonmoy built our entire automation pipeline in under 2 weeks. ROI was immediate — we saved 40+ hours per week.',
    name: 'Sarah K.',
    role: 'Operations Director',
    initials: 'SK',
    color: 'linear-gradient(135deg,#7c3aed,#06b6d4)',
  },
  {
    text: 'The AI chatbot he developed transformed our customer support. Response times dropped from hours to seconds.',
    name: 'James R.',
    role: 'Startup Founder',
    initials: 'JR',
    color: 'linear-gradient(135deg,#06b6d4,#34d399)',
  },
  {
    text: 'Clean code, clear communication, delivered ahead of schedule. Will definitely hire again for our next project.',
    name: 'Amina T.',
    role: 'Product Manager',
    initials: 'AT',
    color: 'linear-gradient(135deg,#f59e0b,#7c3aed)',
  },
  {
    text: 'Neuroculas delivered a full SaaS MVP in record time. The quality of code and UI was beyond our expectations.',
    name: 'David L.',
    role: 'CTO, TechVentures',
    initials: 'DL',
    color: 'linear-gradient(135deg,#34d399,#06b6d4)',
  },
  {
    text: 'The n8n automation flows Tonmoy set up eliminated 90% of our manual data entry. Absolutely phenomenal work.',
    name: 'Priya M.',
    role: 'Head of Operations',
    initials: 'PM',
    color: 'linear-gradient(135deg,#7c3aed,#f59e0b)',
  },
];

// Card height + gap in px — must match CSS
const CARD_H = 152;

// Triple the list so we always have items above and below
const loopItems = [...testimonials, ...testimonials, ...testimonials];

export default function TestimonialsSection() {
  const n          = testimonials.length;
  const [activeDot, setActiveDot] = useState(0);
  const pausedRef  = useRef(false);
  const posRef     = useRef(n * CARD_H);   // start at second copy
  const rafRef     = useRef(null);
  const trackRef   = useRef(null);
  const SPEED      = 0.55; // px/frame

  /* ── animation loop ── */
  useEffect(() => {
    const total = n * CARD_H;

    // set initial transform without transition
    if (trackRef.current) {
      trackRef.current.style.transition = 'none';
      trackRef.current.style.transform  = `translateY(-${posRef.current}px)`;
    }

    function frame() {
      if (!pausedRef.current) {
        posRef.current += SPEED;
        // seamless jump: when we leave the second copy, jump back
        if (posRef.current >= total * 2) posRef.current -= total;

        if (trackRef.current) {
          trackRef.current.style.transform = `translateY(-${posRef.current}px)`;
        }

        // update active dot
        const raw = Math.round((posRef.current % total) / CARD_H) % n;
        setActiveDot(raw < 0 ? 0 : raw);
      }
      rafRef.current = requestAnimationFrame(frame);
    }
    rafRef.current = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafRef.current);
  }, [n]);

  /* ── dot click: jump to that card inside second copy ── */
  const goTo = (idx) => {
    const total = n * CARD_H;
    const base  = Math.floor(posRef.current / total) * total;
    let target  = base + idx * CARD_H;
    // ensure target is always in front (forward)
    if (target < posRef.current) target += total;
    posRef.current = target;
    if (trackRef.current) {
      trackRef.current.style.transform = `translateY(-${posRef.current}px)`;
    }
    setActiveDot(idx);
  };

  return (
    <section className="road-section" id="testimonials">
      <div className="section-sign sign--right reveal-card" data-direction="right">
        <div className="sign-pole" />
        <div className="sign-board glass-card testimonials-board">
          <div className="card-corner card-corner--tl" />
          <div className="card-corner card-corner--tr" />
          <div className="card-corner card-corner--bl" />
          <div className="card-corner card-corner--br" />
          <div className="section-label">// 05_TESTIMONIALS</div>
          <h2 className="services-title">
            What Clients<br />
            <span className="accent-text">Say</span>
          </h2>

          <div className="testi-layout">
            {/* scrolling viewport */}
            <div
              className="testi-viewport"
              onMouseEnter={() => { pausedRef.current = true;  }}
              onMouseLeave={() => { pausedRef.current = false; }}
            >
              <div className="testi-fade testi-fade--top"    aria-hidden="true" />
              <div className="testi-fade testi-fade--bottom" aria-hidden="true" />

              <div className="testi-track" ref={trackRef}>
                {loopItems.map((t, i) => (
                  <div className="testimonial-card" key={i}>
                    <div className="testimonial-stars">★★★★★</div>
                    <p className="testimonial-text">&quot;{t.text}&quot;</p>
                    <div className="testimonial-author">
                      <div className="testimonial-avatar" style={{ background: t.color }}>
                        {t.initials}
                      </div>
                      <div>
                        <div className="testimonial-name">{t.name}</div>
                        <div className="testimonial-role">{t.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* side dot controls */}
            <div className="testi-dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`tdot-btn${i === activeDot ? ' tdot-btn--on' : ''}`}
                  onClick={() => goTo(i)}
                  aria-label={`Jump to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
