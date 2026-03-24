import Link from 'next/link';

export default function AboutSection() {
  return (
    <section className="road-section" id="about">
      <div className="section-sign sign--left reveal-card" data-direction="left">
        <div className="sign-pole"></div>
        <div className="sign-board glass-card">
          <div className="card-corner card-corner--tl"></div>
          <div className="card-corner card-corner--tr"></div>
          <div className="card-corner card-corner--bl"></div>
          <div className="card-corner card-corner--br"></div>
          <div className="section-label">// 01_ABOUT</div>
          <div className="about-avatar">
            <div className="avatar-ring"></div>
            <div className="avatar-core"><span>Hi</span></div>
          </div>
          <h2 className="about-name">
            Mashiur Rahman<br />
            <span className="accent-text">Tonmoy</span>
          </h2>
          <div className="about-roles">
            <div className="role-item"><span className="role-icon">◈</span> CSE Student</div>
            <div className="role-item"><span className="role-icon">◈</span> AI Automation Developer</div>
            <div className="role-item"><span className="role-icon">◈</span> Full Stack Developer</div>
            <div className="role-item"><span className="role-icon">◈</span> Founder — Neuroculas</div>
          </div>
          <p className="about-bio">
            Building the future at the intersection of AI intelligence and web architecture.
            I craft automation systems and intelligent applications that solve real-world problems.
          </p>
          <div className="about-stats">
            <div className="stat-item">
              <div className="stat-num">3+</div>
              <div className="stat-label">Years Dev</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">15+</div>
              <div className="stat-label">Projects</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">∞</div>
              <div className="stat-label">Ideas</div>
            </div>
          </div>
          <div style={{ marginTop: '16px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link href="/about-neuroculas" className="cta-btn" style={{ fontSize: '0.75rem', padding: '8px 16px' }}>
              About Neuroculas →
            </Link>
            <Link href="/about-founder" className="cta-btn" style={{ fontSize: '0.75rem', padding: '8px 16px', background: 'transparent', border: '1px solid rgba(124,58,237,0.4)' }}>
              Meet the Founder →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
