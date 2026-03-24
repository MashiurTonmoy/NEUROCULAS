import Head from 'next/head';
import Link from 'next/link';
import Nav from '../components/Nav';
import ParticleBackground from '../components/ParticleBackground';
import CustomCursor from '../components/CustomCursor';

const timeline = [
  { year: '2019', title: 'First Lines of Code', desc: 'Started learning web development — HTML, CSS, then JavaScript. Built first project: a local school website.' },
  { year: '2020', title: 'JavaScript & React', desc: 'Dove deep into React and frontend development. Built several open-source components and personal projects.' },
  { year: '2021', title: 'Full Stack', desc: 'Added Node.js, Express, and MongoDB to the stack. Started taking on freelance client projects.' },
  { year: '2022', title: 'AI Integration', desc: 'Began working with OpenAI APIs and LLM systems. Built first AI chatbot for a small business client.' },
  { year: '2023', title: 'Automation Focus', desc: 'Mastered n8n and workflow automation. Delivered enterprise automation pipelines for multiple clients.' },
  { year: '2024', title: 'Founded Neuroculas', desc: 'Launched Neuroculas to formally offer AI, automation, and full stack services under one brand.' },
  { year: '2025', title: 'Scaling Up', desc: "Expanding the portfolio, taking on larger projects, and continuing to push the boundaries of what's possible with AI." },
];

const techStack = [
  { category: 'Frontend',    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  { category: 'Backend',     items: ['Node.js', 'Express.js', 'REST APIs', 'GraphQL'] },
  { category: 'AI & ML',     items: ['OpenAI API', 'LangChain', 'Hugging Face', 'Prompt Engineering'] },
  { category: 'Automation',  items: ['n8n', 'Webhooks', 'CRON Jobs', 'Event Pipelines'] },
  { category: 'Databases',   items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis'] },
  { category: 'DevOps',      items: ['Git', 'Vercel', 'Docker', 'Linux'] },
];

export default function AboutFounder() {
  return (
    <>
      <Head>
        <title>About the Founder — Mashiur Rahman Tonmoy | Neuroculas</title>
        <meta name="description" content="Meet Mashiur Rahman Tonmoy — CSE student, AI automation developer, and founder of Neuroculas." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Exo+2:wght@100;300;400;600;800;900&family=Share+Tech+Mono&family=Rajdhani:wght@300;500;700&display=swap" rel="stylesheet" />
      </Head>

      <ParticleBackground />
      <CustomCursor />
      <div className="scroll-progress" id="scrollProgress"></div>
      <Nav />

      <main style={{ position: 'relative', zIndex: 10 }}>
        <div className="page-hero">
          <div style={{ position:'absolute',inset:0,background:'radial-gradient(ellipse at 50% 60%, rgba(6,182,212,0.1) 0%, rgba(124,58,237,0.08) 40%, transparent 70%)',pointerEvents:'none' }}></div>
          <div className="page-hero-content">
            <div className="page-tag">// MEET THE FOUNDER</div>
            <h1 className="page-title">Mashiur Rahman<br /><span className="accent-text">Tonmoy</span></h1>
            <p className="page-subtitle">CSE student, AI automation developer, and the person behind Neuroculas — building systems that make businesses smarter, faster, and more efficient.</p>
          </div>
        </div>

        <div className="page-content">
          <Link href="/" className="back-btn">← Back to Portfolio</Link>

          <div className="content-grid" style={{ marginBottom: '24px' }}>
            <div className="glass-card info-card">
              <div className="card-corner card-corner--tl"></div><div className="card-corner card-corner--tr"></div>
              <div className="card-corner card-corner--bl"></div><div className="card-corner card-corner--br"></div>
              <div className="section-label">// BIO</div>
              <div style={{ position:'relative',width:80,height:80,marginBottom:16 }}>
                <div className="avatar-ring"></div>
                <div className="avatar-core"><span>MRT</span></div>
              </div>
              <h3><span>◈</span> Who I Am</h3>
              <p>I&apos;m Mashiur Rahman Tonmoy — a Computer Science & Engineering student with 3+ years of hands-on experience building real products for real clients.<br /><br />My focus sits at the intersection of AI, automation, and the web. I believe the best software is invisible: it just works, gets out of the way, and saves people time every single day.<br /><br />Outside of client work I&apos;m studying CSE, experimenting with new AI models, and constantly building small tools to scratch my own itches.</p>
            </div>

            <div className="glass-card info-card">
              <div className="card-corner card-corner--tl"></div><div className="card-corner card-corner--tr"></div>
              <div className="card-corner card-corner--bl"></div><div className="card-corner card-corner--br"></div>
              <div className="section-label">// QUICK STATS</div>
              <h3><span>◈</span> At a Glance</h3>
              <div className="about-stats" style={{ marginBottom:'20px' }}>
                <div className="stat-item"><div className="stat-num">3+</div><div className="stat-label">Yrs Exp</div></div>
                <div className="stat-item"><div className="stat-num">15+</div><div className="stat-label">Projects</div></div>
                <div className="stat-item"><div className="stat-num">6</div><div className="stat-label">Tech Stacks</div></div>
              </div>
              <div className="about-roles">
                <div className="role-item"><span className="role-icon">◈</span> CSE Student</div>
                <div className="role-item"><span className="role-icon">◈</span> AI Automation Developer</div>
                <div className="role-item"><span className="role-icon">◈</span> Full Stack Developer (MERN + Next.js)</div>
                <div className="role-item"><span className="role-icon">◈</span> Founder — Neuroculas</div>
                <div className="role-item"><span className="role-icon">◈</span> Open Source Contributor</div>
              </div>
            </div>
          </div>

          <div className="glass-card info-card" style={{ marginBottom:'24px' }}>
            <div className="card-corner card-corner--tl"></div><div className="card-corner card-corner--tr"></div>
            <div className="card-corner card-corner--bl"></div><div className="card-corner card-corner--br"></div>
            <div className="section-label">// PHILOSOPHY</div>
            <h3><span>◈</span> How I Work</h3>
            <div className="content-grid" style={{ marginTop:'16px' }}>
              {[
                { icon:'🎯', title:'Outcome-focused', desc:'I measure success by the impact on your business — not lines of code or features shipped.' },
                { icon:'🔍', title:'Transparent', desc:'Clear scopes, honest timelines, and no surprises. You always know where the project stands.' },
                { icon:'📐', title:'Quality over speed', desc:"I move fast but write clean, documented, maintainable code you can confidently hand to any developer." },
                { icon:'🔁', title:'Iterative', desc:'I prefer short feedback loops. You see real progress weekly, not a surprise reveal at the end.' },
              ].map(p => (
                <div className="value-item" key={p.title} style={{ marginBottom:'10px' }}>
                  <div className="value-icon">{p.icon}</div>
                  <div className="value-text"><h4>{p.title}</h4><p>{p.desc}</p></div>
                </div>
              ))}
            </div>
          </div>

          <div className="content-grid" style={{ marginBottom:'24px' }}>
            <div className="glass-card info-card">
              <div className="card-corner card-corner--tl"></div><div className="card-corner card-corner--tr"></div>
              <div className="card-corner card-corner--bl"></div><div className="card-corner card-corner--br"></div>
              <div className="section-label">// JOURNEY</div>
              <h3><span>◈</span> My Story</h3>
              <div className="timeline" style={{ marginTop:'16px' }}>
                {timeline.map((t, i) => (
                  <div className="timeline-item" key={t.year}>
                    <div className="timeline-left">
                      <div className="timeline-dot"></div>
                      {i < timeline.length - 1 && <div className="timeline-line"></div>}
                    </div>
                    <div className="timeline-right">
                      <div className="timeline-year">{t.year}</div>
                      <h4>{t.title}</h4>
                      <p>{t.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card info-card">
              <div className="card-corner card-corner--tl"></div><div className="card-corner card-corner--tr"></div>
              <div className="card-corner card-corner--bl"></div><div className="card-corner card-corner--br"></div>
              <div className="section-label">// TECH STACK</div>
              <h3><span>◈</span> Tools I Use</h3>
              <div style={{ marginTop:'16px', display:'flex', flexDirection:'column', gap:'14px' }}>
                {techStack.map(cat => (
                  <div key={cat.category}>
                    <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.65rem', color:'var(--primary-light)', letterSpacing:'0.15em', marginBottom:'7px' }}>{cat.category}</div>
                    <div style={{ display:'flex', flexWrap:'wrap', gap:'6px' }}>
                      {cat.items.map(item => (
                        <span key={item} style={{ fontFamily:'var(--font-mono)', fontSize:'0.68rem', color:'var(--white)', background:'rgba(124,58,237,0.08)', border:'1px solid rgba(124,58,237,0.2)', borderRadius:'4px', padding:'3px 10px' }}>{item}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-card info-card" style={{ textAlign:'center' }}>
            <div className="card-corner card-corner--tl"></div><div className="card-corner card-corner--tr"></div>
            <div className="card-corner card-corner--bl"></div><div className="card-corner card-corner--br"></div>
            <h3 style={{ justifyContent:'center' }}><span>◈</span> Let&apos;s Work Together</h3>
            <p style={{ marginBottom:'20px', fontSize:'0.85rem', color:'var(--white-dim)', maxWidth:'440px', margin:'0 auto 20px' }}>I&apos;m open to freelance projects, long-term collaborations, and interesting problems. If you have something to build, let&apos;s talk.</p>
            <div style={{ display:'flex', gap:'12px', justifyContent:'center', flexWrap:'wrap' }}>
              <Link href="/#contact" className="cta-btn">Get in Touch →</Link>
              <Link href="/about-neuroculas" className="cta-btn" style={{ background:'transparent', border:'1px solid rgba(124,58,237,0.4)' }}>About Neuroculas</Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
