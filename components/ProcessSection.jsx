const steps = [
  {
    num: '01',
    title: 'Discovery Call',
    desc: 'We discuss your goals, pain points, and the outcomes you want to achieve.',
  },
  {
    num: '02',
    title: 'Proposal & Scope',
    desc: 'I deliver a clear proposal: timeline, deliverables, and fixed-price quote.',
  },
  {
    num: '03',
    title: 'Build & Iterate',
    desc: "Agile development with weekly demos so you always know what's happening.",
  },
  {
    num: '04',
    title: 'Launch & Support',
    desc: 'Full handover, docs, and 30-day post-launch support included.',
  },
];

export default function ProcessSection() {
  return (
    <section className="road-section" id="process">
      <div className="section-sign sign--left reveal-card" data-direction="left">
        <div className="sign-pole"></div>
        <div className="sign-board glass-card process-board">
          <div className="card-corner card-corner--tl"></div>
          <div className="card-corner card-corner--tr"></div>
          <div className="card-corner card-corner--bl"></div>
          <div className="card-corner card-corner--br"></div>
          <div className="section-label">// 06_PROCESS</div>
          <h2 className="services-title">
            How We<br />
            <span className="accent-text">Work Together</span>
          </h2>
          <div className="process-list">
            {steps.map((s, i) => (
              <div className="process-step" key={s.num}>
                <div className="process-step-left">
                  <div className="process-num">{s.num}</div>
                  {i < steps.length - 1 && <div className="process-line"></div>}
                </div>
                <div className="process-step-right">
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
