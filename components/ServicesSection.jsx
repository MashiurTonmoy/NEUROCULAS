import { useEffect, useRef, useState, useCallback } from 'react';

const services = [
  {
    icon: '🧠',
    title: 'AI-Powered Web Apps',
    desc: 'Custom intelligent applications with LLM integration, smart search, and predictive features that learn from your users.',
    tags: ['LLM', 'RAG', 'Next.js'],
    grad: 'linear-gradient(135deg, rgba(91,33,182,0.9) 0%, rgba(6,182,212,0.7) 100%)',
  },
  {
    icon: '🔄',
    title: 'Workflow Automation',
    desc: 'End-to-end automation pipelines that eliminate repetitive tasks, reduce errors, and scale your operations effortlessly.',
    tags: ['n8n', 'Webhooks', 'APIs'],
    grad: 'linear-gradient(135deg, rgba(3,105,161,0.9) 0%, rgba(52,211,153,0.7) 100%)',
  },
  {
    icon: '⚡',
    title: 'Full Stack Development',
    desc: 'Modern, performant web applications built with React, Next.js, and scalable cloud-ready backends.',
    tags: ['React', 'Node.js', 'Cloud'],
    grad: 'linear-gradient(135deg, rgba(120,53,15,0.9) 0%, rgba(245,158,11,0.7) 100%)',
  },
  {
    icon: '📊',
    title: 'Data & Analytics',
    desc: 'Real-time dashboards, intelligent data pipelines, and reporting systems that turn raw data into business decisions.',
    tags: ['SQL', 'Charts', 'Pipelines'],
    grad: 'linear-gradient(135deg, rgba(6,95,70,0.9) 0%, rgba(6,182,212,0.7) 100%)',
  },
];

export default function ServicesSection() {
  const [current, setCurrent] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const [paused, setPaused]     = useState(false);  // ← new
  const timerRef                = useRef(null);
  const pausedRef               = useRef(false);    // ← new

  const advance = useCallback(() => {
    if (pausedRef.current) return;                  // ← skip if paused
 setCurrent(prev => (prev + 1) % services.length);
    setAnimKey(k => k + 1);
  }, []);

  const resetTimer = useCallback(() => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(advance, 2500);
  }, [advance]);

  useEffect(() => {
    timerRef.current = setInterval(advance, 2500);
    return () => clearInterval(timerRef.current);
  }, [advance]);

  const goTo = (idx) => {
    if (idx === current) return;
    setCurrent(idx);
    setAnimKey(k => k + 1);
    resetTimer();
  };

  const s = services[current];
    const handleMouseEnter = () => {           // ← new
    pausedRef.current = true;
    setPaused(true);
  };

  const handleMouseLeave = () => {           // ← new
    pausedRef.current = false;
    setPaused(false);
    resetTimer();
  };

  return (
    <section className="road-section" id="services">
      <div className="section-sign sign--left reveal-card" data-direction="left">
        <div className="sign-pole" />
        <div className="sign-board glass-card services-board"
          onMouseEnter={handleMouseEnter}    // ← new
          onMouseLeave={handleMouseLeave} 
        >
          <div className="card-corner card-corner--tl" />
          <div className="card-corner card-corner--tr" />
          <div className="card-corner card-corner--bl" />
          <div className="card-corner card-corner--br" />
          <div className="section-label">// 04_SERVICES</div>

          <div className="proj-wrap">
            {/* slide card — no link, just display */}
            <div
              key={animKey}
              className="proj-slide svc-slide"
              style={{ background: s.grad }}
            >
              {/* subtle grid */}
              <div className="proj-grid" aria-hidden="true">
                {[0,1,2,3,4].map(i => <div key={i} className="proj-gcol" style={{left:`${(i+1)*16.66}%`}} />)}
                {[0,1,2].map(i => <div key={i} className="proj-grow" style={{top:`${(i+1)*25}%`}} />)}
              </div>

              {/* big bg icon */}
              <div className="proj-emoji-bg" aria-hidden="true">{s.icon}</div>

              {/* overlay */}
              <div className="proj-overlay">
                <div className="proj-overlay-head">
                  <span className="proj-counter">{String(current+1).padStart(2,'0')} / {String(services.length).padStart(2,'0')}</span>
                  <span className="proj-live-badge svc-badge">SERVICE</span>
                </div>
                <div className="proj-overlay-body">
                  <span className="proj-emoji-sm">{s.icon}</span>
                  <h3 className="proj-title">{s.title}</h3>
                  <p  className="proj-desc">{s.desc}</p>
                  <div className="proj-tags">
                    {s.tags.map(t => <span key={t}>{t}</span>)}
                  </div>
                </div>
              </div>

              <span className="proj-corn proj-corn--tl" aria-hidden="true" />
              <span className="proj-corn proj-corn--tr" aria-hidden="true" />
              <span className="proj-corn proj-corn--bl" aria-hidden="true" />
              <span className="proj-corn proj-corn--br" aria-hidden="true" />
            </div>

            {/* dot controls */}
            <div className="proj-dots">
              {services.map((_, i) => (
                <button
                  key={i}
                  className={`pdot${i === current ? ' pdot--on' : ''}`}
                  onClick={() => goTo(i)}
                  aria-label={`Go to ${services[i].title}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
