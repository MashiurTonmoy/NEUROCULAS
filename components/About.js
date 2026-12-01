export default function About() {
  return (
    <section className="bg-soft" id="about">
      <div className="wrap about-grid">
        <div>
          <div className="eyebrow">About Neuroculas</div>
          <h2>Driven by Innovation.</h2>
          <p>
            Neuroculas is dedicated to building modern SaaS products that simplify
            business operations through clean design, scalable technology, and
            practical solutions.
          </p>
          <p>Our focus is creating software that helps organizations work smarter and grow efficiently.</p>
          <div className="about-stats">
            <div><b>8</b><span>Product Lines</span></div>
            <div><b>100%</b><span>Cloud-Based</span></div>
            <div><b>1:1</b><span>Founder-Led</span></div>
          </div>
        </div>

        <div className="about-visual">
          <div className="orbit-ring" style={{ width: "88%", height: "88%", position: "absolute", borderRadius: "50%", border: "1px solid var(--border)" }}></div>
          <div className="orbit-ring" style={{ width: "62%", height: "62%", position: "absolute", borderRadius: "50%", border: "1px solid rgba(59, 130, 246, 0.2)" }}></div>

          <div className="emblem">
            <div className="emblem-ring-outer"></div>
            <div className="emblem-ring-inner"></div>
            <div className="emblem-dot"></div>
            <div className="emblem-core">
              <span className="monogram">N</span>
              <span className="est">Neuroculas</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
