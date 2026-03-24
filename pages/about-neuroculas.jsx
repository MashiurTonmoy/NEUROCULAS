import Head from 'next/head';
import Link from 'next/link';
import Nav from '../components/Nav';
import ParticleBackground from '../components/ParticleBackground';
import CustomCursor from '../components/CustomCursor';

const values = [
  { icon: '🧠', title: 'AI-First Thinking', desc: 'Every solution starts with asking: how can intelligence make this better?' },
  { icon: '⚡', title: 'Speed Without Compromise', desc: 'We move fast but never sacrifice code quality or user experience.' },
  { icon: '🔄', title: 'Automation by Default', desc: 'If a human is doing it repeatedly, we automate it.' },
  { icon: '🤝', title: 'Client Partnership', desc: 'We treat every project like our own product — your success is our success.' },
];

const offerings = [
  { icon: '🤖', title: 'AI Chatbots & Assistants', desc: 'LLM-powered tools with memory, context, and real business logic.' },
  { icon: '🔄', title: 'n8n Automation', desc: 'End-to-end workflow automation across any stack of tools.' },
  { icon: '📊', title: 'Analytics Dashboards', desc: 'Real-time data visualisation and reporting systems.' },
  { icon: '🌐', title: 'SaaS Development', desc: 'Production-grade web apps from MVP to scale.' },
  { icon: '🔌', title: 'API Integrations', desc: 'Connecting services, data sources, and platforms seamlessly.' },
  { icon: '🛡', title: 'Tech Consulting', desc: 'Strategy sessions to help you choose the right stack and roadmap.' },
];

export default function AboutNeuroculas() {
  return (
    <>
      <Head>
        <title>About Neuroculas — AI & Automation Studio</title>
        <meta name="description" content="Neuroculas is an AI-first development studio specializing in automation, intelligent applications, and full stack development." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Exo+2:wght@100;300;400;600;800;900&family=Share+Tech+Mono&family=Rajdhani:wght@300;500;700&display=swap" rel="stylesheet" />
      </Head>

      <ParticleBackground />
      <CustomCursor />
      <div className="scroll-progress" id="scrollProgress"></div>
      <Nav />

      <main style={{ position: 'relative', zIndex: 10 }}>
        <div className="page-hero">
          <div style={{ position:'absolute',inset:0,background:'radial-gradient(ellipse at 50% 60%, rgba(124,58,237,0.12) 0%, transparent 70%)',pointerEvents:'none' }}></div>
          <div className="page-hero-content">
            <div className="page-tag">// ABOUT THE COMPANY</div>
            <h1 className="page-title"><span className="accent-text">Neuroculas</span></h1>
            <p className="page-subtitle">An AI-first development studio building automation systems, intelligent applications, and full-stack products that actually move the needle for businesses.</p>
          </div>
        </div>

        <div className="page-content">
          <Link href="/" className="back-btn">← Back to Portfolio</Link>

          <div className="content-grid full" style={{ marginBottom:'24px' }}>
            <div className="glass-card info-card">
              <div className="card-corner card-corner--tl"></div><div className="card-corner card-corner--tr"></div>
              <div className="card-corner card-corner--bl"></div><div className="card-corner card-corner--br"></div>
              <div className="section-label">// MISSION</div>
              <h3><span>◈</span> What We Do</h3>
              <p>Neuroculas exists to make AI and automation accessible to businesses of every size. We turn complex technical challenges — custom chatbots, process automation, data pipelines, SaaS products — into clean, maintainable, production-ready software.<br /><br />We don&apos;t just build code. We build systems that keep working after handover, complete with documentation and support so your team stays in control.</p>
            </div>
          </div>

          <div className="content-grid" style={{ marginBottom:'24px' }}>
            <div className="glass-card info-card">
              <div className="card-corner card-corner--tl"></div><div className="card-corner card-corner--tr"></div>
              <div className="card-corner card-corner--bl"></div><div className="card-corner card-corner--br"></div>
              <div className="section-label">// VALUES</div>
              <h3><span>◈</span> What Drives Us</h3>
              <div className="value-list">
                {values.map(v => (
                  <div className="value-item" key={v.title}>
                    <div className="value-icon">{v.icon}</div>
                    <div className="value-text"><h4>{v.title}</h4><p>{v.desc}</p></div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card info-card">
              <div className="card-corner card-corner--tl"></div><div className="card-corner card-corner--tr"></div>
              <div className="card-corner card-corner--bl"></div><div className="card-corner card-corner--br"></div>
              <div className="section-label">// BY THE NUMBERS</div>
              <h3><span>◈</span> Track Record</h3>
              <div className="about-stats" style={{ marginBottom:'24px' }}>
                <div className="stat-item"><div className="stat-num">3+</div><div className="stat-label">Years Active</div></div>
                <div className="stat-item"><div className="stat-num">15+</div><div className="stat-label">Projects</div></div>
                <div className="stat-item"><div className="stat-num">100%</div><div className="stat-label">Satisfaction</div></div>
              </div>
              <p style={{ fontSize:'0.82rem', color:'var(--white-dim)', lineHeight:'1.8' }}>From solo founders to growing teams, Neuroculas has helped clients automate workflows, launch MVPs fast, and integrate AI into their existing products. Every engagement comes with a clear scope, fair pricing, and reliable delivery.</p>
              <div style={{ marginTop:'20px' }}>
                <Link href="/about-founder" className="cta-btn" style={{ fontSize:'0.8rem', padding:'10px 20px' }}>Meet the Founder →</Link>
              </div>
            </div>
          </div>

          <div className="glass-card info-card" style={{ marginBottom:'24px' }}>
            <div className="card-corner card-corner--tl"></div><div className="card-corner card-corner--tr"></div>
            <div className="card-corner card-corner--bl"></div><div className="card-corner card-corner--br"></div>
            <div className="section-label">// WHAT WE OFFER</div>
            <h3><span>◈</span> Services at a Glance</h3>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:'14px', marginTop:'16px' }}>
              {offerings.map(o => (
                <div key={o.title} style={{ padding:'16px', background:'rgba(124,58,237,0.04)', border:'1px solid rgba(124,58,237,0.12)', borderRadius:'8px', transition:'border-color 0.2s,transform 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(124,58,237,0.35)'; e.currentTarget.style.transform='translateY(-3px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(124,58,237,0.12)'; e.currentTarget.style.transform=''; }}>
                  <div style={{ fontSize:'1.4rem', marginBottom:'8px' }}>{o.icon}</div>
                  <h4 style={{ fontSize:'0.85rem', fontWeight:700, color:'var(--white)', marginBottom:'5px' }}>{o.title}</h4>
                  <p style={{ fontSize:'0.73rem', color:'var(--white-dim)', lineHeight:'1.5' }}>{o.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card info-card" style={{ textAlign:'center' }}>
            <div className="card-corner card-corner--tl"></div><div className="card-corner card-corner--tr"></div>
            <div className="card-corner card-corner--bl"></div><div className="card-corner card-corner--br"></div>
            <h3 style={{ justifyContent:'center' }}><span>◈</span> Ready to Build Something?</h3>
            <p style={{ marginBottom:'20px', fontSize:'0.85rem', color:'var(--white-dim)', maxWidth:'400px', margin:'0 auto 20px' }}>Whether you need a quick automation or a full product, let&apos;s talk about what&apos;s possible.</p>
            <div style={{ display:'flex', gap:'12px', justifyContent:'center', flexWrap:'wrap' }}>
              <Link href="/#contact" className="cta-btn">Start a Project →</Link>
              <Link href="/#pricing" className="cta-btn" style={{ background:'transparent', border:'1px solid rgba(124,58,237,0.4)' }}>View Pricing</Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
