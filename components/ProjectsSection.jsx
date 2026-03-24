import { useEffect, useRef, useState, useCallback } from 'react';

const projects = [
  {
    emoji: '🤖',
    title: 'AI Chatbot',
    desc: 'Intelligent conversational system with GPT integration and context memory',
    tags: ['Next.js', 'OpenAI', 'MongoDB'],
    href: '#',
    grad: 'linear-gradient(135deg, rgba(91,33,182,0.92) 0%, rgba(6,182,212,0.75) 100%)',
  },
  {
    emoji: '⚙️',
    title: 'Automation Workflows',
    desc: 'n8n-powered enterprise automation pipelines for scalable data processing',
    tags: ['n8n', 'Node.js', 'APIs'],
    href: '#',
    grad: 'linear-gradient(135deg, rgba(3,105,161,0.92) 0%, rgba(52,211,153,0.75) 100%)',
  },
  {
    emoji: '📰',
    title: 'LCBA News Platform',
    desc: 'Full-stack news platform with CMS, real-time updates & analytics dashboard',
    tags: ['Next.js', 'Express', 'SQL'],
    href: 'https://www.google.com',
    grad: 'linear-gradient(135deg, rgba(120,53,15,0.92) 0%, rgba(124,58,237,0.75) 100%)',
  },
  {
    emoji: '🌐',
    title: 'Full Stack SaaS',
    desc: 'SaaS applications with real-time features, auth & dashboard analytics',
    tags: ['React', 'TypeScript', 'Cloud'],
    href: '#',
    grad: 'linear-gradient(135deg, rgba(6,95,70,0.92) 0%, rgba(6,182,212,0.75) 100%)',
  },
];

export default function ProjectsSection() {
  const [current, setCurrent]   = useState(0);
  const [animKey, setAnimKey]   = useState(0);
  const [paused, setPaused]     = useState(false);  // ← new
  const timerRef                = useRef(null);
  const pausedRef               = useRef(false);    // ← new

  const advance = useCallback(() => {
    if (pausedRef.current) return;                  // ← skip if paused
    setCurrent(prev => (prev + 1) % projects.length);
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
  const handleMouseEnter = () => {           // ← new
    pausedRef.current = true;
    setPaused(true);
  };

  const handleMouseLeave = () => {           // ← new
    pausedRef.current = false;
    setPaused(false);
    resetTimer();
  };

  const p        = projects[current];
  const external = p.href.startsWith('http');

  return (
    <section className="road-section" id="projects">
      <div className="section-sign sign--right reveal-card" data-direction="right">
        <div className="sign-pole" />
        <div className="sign-board glass-card projects-board"
         onMouseEnter={handleMouseEnter}    // ← new
          onMouseLeave={handleMouseLeave} 
        >
          <div className="card-corner card-corner--tl" />
          <div className="card-corner card-corner--tr" />
          <div className="card-corner card-corner--bl" />
          <div className="card-corner card-corner--br" />
          <div className="section-label">// 03_PROJECTS</div>

          <div className="proj-wrap">
            <a
              key={animKey}
              href={external ? p.href : undefined}
              target={external ? '_blank' : undefined}
              rel="noreferrer"
              className="proj-slide"
              style={{ background: p.grad }}
              onClick={!external ? e => e.preventDefault() : undefined}
            >
              {/* subtle grid lines */}
              <div className="proj-grid" aria-hidden="true">
                {[0,1,2,3,4].map(i => <div key={i} className="proj-gcol" style={{left:`${(i+1)*16.66}%`}} />)}
                {[0,1,2].map(i => <div key={i} className="proj-grow" style={{top:`${(i+1)*25}%`}} />)}
              </div>

              {/* big background emoji */}
              <div className="proj-emoji-bg" aria-hidden="true">{p.emoji}</div>

              {/* overlay: counter top-right, content bottom */}
              <div className="proj-overlay">
                <div className="proj-overlay-head">
                  <span className="proj-counter">{String(current+1).padStart(2,'0')} / {String(projects.length).padStart(2,'0')}</span>
                  {external && <span className="proj-live-badge">↗ LIVE</span>}
                </div>
                <div className="proj-overlay-body">
                  <span className="proj-emoji-sm">{p.emoji}</span>
                  <h3 className="proj-title">{p.title}</h3>
                  <p  className="proj-desc">{p.desc}</p>
                  <div className="proj-tags">
                    {p.tags.map(t => <span key={t}>{t}</span>)}
                  </div>
                  {external && <div className="proj-cta">Click to view project ↗</div>}
                </div>
              </div>

              {/* corner decorations */}
              <span className="proj-corn proj-corn--tl" aria-hidden="true" />
              <span className="proj-corn proj-corn--tr" aria-hidden="true" />
              <span className="proj-corn proj-corn--bl" aria-hidden="true" />
              <span className="proj-corn proj-corn--br" aria-hidden="true" />
            </a>

            {/* dot controls */}
            <div className="proj-dots">
              {projects.map((_, i) => (
                <button
                  key={i}
                  className={`pdot${i === current ? ' pdot--on' : ''}`}
                  onClick={() => goTo(i)}
                  aria-label={`Go to ${projects[i].title}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
