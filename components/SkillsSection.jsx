import { useEffect } from 'react';

const leftSkills = [
  { icon: '⚡', name: 'JavaScript', pct: '92%' },
  { icon: '⚛', name: 'React',      pct: '88%' },
  { icon: '▲', name: 'Next.js',    pct: '85%' },
  { icon: '🔷', name: 'TypeScript', pct: '80%' },
  { icon: '🤖', name: 'AI API Integration', pct: '90%' },
];

const rightSkills = [
  { icon: '🟢', name: 'Node.js',        pct: '87%' },
  { icon: '🚀', name: 'Express.js',     pct: '85%' },
  { icon: '🍃', name: 'MongoDB',        pct: '82%' },
  { icon: '🗄',  name: 'SQL',           pct: '78%' },
  { icon: '⚙️', name: 'Automation (n8n)', pct: '88%' },
];

export default function SkillsSection() {
  useEffect(() => {
    const cards = document.querySelectorAll('.skill-card');
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = parseInt(entry.target.dataset.delay || 0);
          setTimeout(() => entry.target.classList.add('visible'), delay);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    cards.forEach(c => obs.observe(c));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="road-section" id="skills">
      <div className="section-label-floating">// 02_SKILLS</div>

      <div className="skills-side skills-side--left">
        {leftSkills.map((s, i) => (
          <div
            key={s.name}
            className="skill-card glass-card reveal-card"
            data-direction="left"
            data-delay={i * 100}
          >
            <div className="skill-icon">{s.icon}</div>
            <div className="skill-name">{s.name}</div>
            <div className="skill-bar">
              <div className="skill-fill" style={{ '--pct': s.pct }}></div>
            </div>
          </div>
        ))}
      </div>

      <div className="skills-side skills-side--right">
        {rightSkills.map((s, i) => (
          <div
            key={s.name}
            className="skill-card glass-card reveal-card"
            data-direction="right"
            data-delay={50 + i * 100}
          >
            <div className="skill-icon">{s.icon}</div>
            <div className="skill-name">{s.name}</div>
            <div className="skill-bar">
              <div className="skill-fill" style={{ '--pct': s.pct }}></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
