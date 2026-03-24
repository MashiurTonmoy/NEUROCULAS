import { useEffect } from 'react';

export default function RoadScene() {
  useEffect(() => {
    const starField = document.getElementById('starField');
    if (starField && starField.childElementCount === 0) {
      const frag = document.createDocumentFragment();
      for (let i = 0; i < 80; i++) {
        const star = document.createElement('div');
        const size  = Math.random() * 2 + 0.5;
        const alpha = Math.random() * 0.8 + 0.1;
        star.className = 'star';
        Object.assign(star.style, {
          left: `${Math.random() * 100}%`,
          top:  `${Math.random() * 100}%`,
          width:  `${size}px`,
          height: `${size}px`,
          opacity: alpha,
          '--dur': `${(Math.random() * 4 + 2).toFixed(1)}s`,
          '--del': `-${(Math.random() * 5).toFixed(1)}s`,
          '--max': alpha,
        });
        frag.appendChild(star);
      }
      starField.appendChild(frag);
    }

    const dashTrack = document.getElementById('dashTrack');
    if (dashTrack && dashTrack.childElementCount === 0) {
      const frag = document.createDocumentFragment();
      for (let i = 0; i < 20; i++) {
        const dash = document.createElement('div');
        dash.className = 'road-dash';
        frag.appendChild(dash);
      }
      dashTrack.appendChild(frag);
    }

    ['roadsideLeft', 'roadsideRight'].forEach(id => {
      const container = document.getElementById(id);
      if (!container || container.childElementCount > 0) return;
      const frag = document.createDocumentFragment();
      for (let i = 0; i < 12; i++) {
        const pylon = document.createElement('div');
        const light = document.createElement('div');
        const body  = document.createElement('div');
        pylon.className = 'pylon';
        light.className = 'pylon-light';
        body.className  = 'pylon-body';
        const topPct   = (i / 12) * 80 + 2;
        const heightPx = 20 + (i / 12) * 30;
        const flashDur = (Math.random() * 2 + 1).toFixed(1);
        light.style.setProperty('--flash', `${flashDur}s`);
        light.style.width  = `${4 + (i / 12) * 8}px`;
        light.style.height = `${4 + (i / 12) * 8}px`;
        pylon.style.top    = `${topPct}%`;
        body.style.width   = `${2 + (i / 12) * 3}px`;
        body.style.height  = `${heightPx}px`;
        pylon.appendChild(light);
        pylon.appendChild(body);
        frag.appendChild(pylon);
      }
      container.appendChild(frag);
    });

    const mountains = document.querySelector('.mountains');
    const skyLayer  = document.querySelector('.sky-layer');
    let ticking = false;

    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(() => {
          const y = window.scrollY;
          if (mountains) mountains.style.transform = `translateY(${y * 0.08}px)`;
          if (skyLayer)  skyLayer.style.transform  = `translateY(${y * 0.04}px)`;
          const dt = document.getElementById('dashTrack');
          if (dt) {
            const bonus = Math.max(0, Math.min(0.5, y * 0.0003));
            dt.style.animationDuration = `${Math.max(0.15, 0.6 - bonus)}s`;
          }
          ticking = false;
        });
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="sky-layer">
        <div className="horizon-glow"></div>
        <div className="star-field" id="starField"></div>
        <div className="mountains">
          <svg viewBox="0 0 1440 300" preserveAspectRatio="none" className="mountain-svg">
            <polygon
              points="0,300 180,80 320,200 500,40 700,180 900,60 1100,160 1280,30 1440,120 1440,300"
              fill="none"
              stroke="rgba(124,58,237,0.15)"
              strokeWidth="1"
            />
            <polygon
              points="0,300 180,80 320,200 500,40 700,180 900,60 1100,160 1280,30 1440,120 1440,300"
              fill="url(#mtGrad)"
            />
            <defs>
              <linearGradient id="mtGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="rgba(124,58,237,0.07)" />
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      <div className="road-container" id="roadContainer">
        <div className="road-surface">
          <div className="lane-center">
            <div className="dash-track" id="dashTrack"></div>
          </div>
          <div className="road-edge road-edge--left"></div>
          <div className="road-edge road-edge--right"></div>
          <div className="road-glow road-glow--left"></div>
          <div className="road-glow road-glow--right"></div>
        </div>
        <div className="fog fog--near"></div>
        <div className="fog fog--far"></div>
        <div className="fog fog--horizon"></div>
        <div className="roadside" id="roadsideLeft"></div>
        <div className="roadside roadside--right" id="roadsideRight"></div>
      </div>
    </>
  );
}
