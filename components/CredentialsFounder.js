import VerifiedIcon from "@mui/icons-material/Verified";
import EmailIcon from "@mui/icons-material/Email";
import CallIcon from "@mui/icons-material/Call";
import GitHubIcon from "@mui/icons-material/GitHub";
import CheckIcon from "@mui/icons-material/Check";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";

const SKILLS = [
  { label: "Frontend", value: "React.js, Next.js, HTML5, CSS3" },
  { label: "Backend", value: "Node.js, Express.js, MongoDB" },
  { label: "Tools", value: "Git, REST APIs, Automation, n8n" },
];

const PROJECTS = [
  "Neuroculas Portfolio · Next.js",
  "3D Portfolio · Three.js",
  "Card Generator · HTML/CSS/JS",
  "My Chatbot · Node.js",
  "Solar System Sim · JavaScript",
  "LCBA News Portal · Firebase",
];

export default function CredentialsFounder() {
  return (
    <section id="founder" className="ncf-section">
      <div className="ncf-wrap">
        <div className="section-head center">
          <div className="eyebrow" style={{ justifyContent: "center" }}>Founder &amp; Credentials</div>
          <h2>The Person Behind Neuroculas.</h2>
          <p>One developer. Verified training. Real projects.</p>
        </div>

        <div className="ncf-grid">
          {/* LEFT — Founder Profile Card */}
          <div className="ncf-card">
            <div className="ncf-label">FOUNDER</div>
            <h3 className="ncf-name" style={{ color: "var(--ink)" }}>
              Md. Mashiur Rahman Tonmoy
            </h3>
            <p className="ncf-role" style={{ color: "var(--accent-ink)" }}>Full Stack &amp; Automation Developer</p>
            <p className="ncf-desc">CSE Student at CUET, building full-stack products and automation tools end to end.</p>

            <div className="ncf-sub-heading" style={{ color: "var(--ink)", fontWeight: 700, fontSize: "15px", marginBottom: "12px", marginTop: "8px" }}>
              Core Skills
            </div>
            <ul className="ncf-list">
              {SKILLS.map((s) => (
                <li key={s.label} className="ncf-list-item">
                  <span className="ncf-check"><CheckIcon style={{ fontSize: 18 }} /></span>
                  <span style={{ color: "var(--ink-soft)" }}>
                    <b style={{ color: "var(--ink)" }}>{s.label}:</b> {s.value}
                  </span>
                </li>
              ))}
            </ul>

            <div className="ncf-sub-heading" style={{ color: "var(--ink)", fontWeight: 700, fontSize: "15px", marginBottom: "12px", marginTop: "16px" }}>
              Key Projects
            </div>
            <ul className="ncf-list" style={{ marginBottom: "28px" }}>
              {PROJECTS.slice(0, 4).map((project) => (
                <li key={project} className="ncf-list-item">
                  <span className="ncf-check">
                    <CheckIcon style={{ fontSize: 18 }} />
                  </span>
                  <span style={{ color: "var(--ink-soft)" }}>{project}</span>
                </li>
              ))}
            </ul>

            <div className="ncf-contacts">
              <a href="mailto:tonmoymashiur@gmail.com" className="ncf-btn">
                <EmailIcon style={{ fontSize: 18 }} /> Email
              </a>
              <a href="tel:+8801913194656" className="ncf-btn">
                <CallIcon style={{ fontSize: 18 }} /> Call
              </a>
              <a
                href="https://github.com/MashiurTonmoy"
                target="_blank"
                rel="noopener noreferrer"
                className="ncf-btn ncf-btn-accent"
              >
                <GitHubIcon style={{ fontSize: 18 }} /> GitHub
              </a>
            </div>
          </div>

          {/* RIGHT — Certification & Verification Card */}
          <div className="ncf-card">
            <div className="ncf-label ncf-label-muted">CERTIFICATION</div>
            <h3 className="ncf-cert-title" style={{ color: "var(--ink)" }}>
              C#.NET Training <span style={{ color: "var(--ink-faint)", fontSize: "15px", fontWeight: 500 }}>/ verified</span>
            </h3>
            <p className="ncf-desc">
              Institute of Information &amp; Communication Technology (IICT), CUET — issued
              under the EDGE Project, BCC, ICT Division.
            </p>

            <div className="ncf-cert-img-wrap">
              <img
                src="/assets/certificate-csharp.jpg"
                alt="C#.NET Training Certificate"
                className="ncf-cert-img"
              />
              <span className="ncf-verified">
                <VerifiedIcon style={{ fontSize: 16 }} /> Verified
              </span>
            </div>

            <div className="ncf-stats">
              <div className="ncf-stat">
                <b style={{ color: "var(--ink)" }}>6+</b>
                <span style={{ color: "var(--ink-faint)" }}>Live Projects</span>
              </div>
              <div className="ncf-stat">
                <b style={{ color: "var(--ink)" }}>1+</b>
                <span style={{ color: "var(--ink-faint)" }}>Years Building</span>
              </div>
              <div className="ncf-stat">
                <b style={{ color: "var(--ink)" }}>1</b>
                <span style={{ color: "var(--ink-faint)" }}>Cert. Verified</span>
              </div>
            </div>

            <a
              href="https://github.com/MashiurTonmoy"
              target="_blank"
              rel="noopener noreferrer"
              className="ncf-cta"
            >
              <WorkspacePremiumIcon style={{ fontSize: 18 }} /> View Full Credential on GitHub
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .ncf-section {
          padding: 110px 0;
          background: var(--bg);
        }

        .ncf-wrap {
          max-width: var(--maxw);
          margin: 0 auto;
          padding: 0 28px;
        }

        .ncf-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 28px;
          align-items: stretch;
        }

        .ncf-card {
          background: var(--surface);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          padding: 40px;
          display: flex;
          flex-direction: column;
          box-shadow: var(--shadow-md);
        }

        .ncf-label {
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--accent-ink);
          margin-bottom: 16px;
        }

        .ncf-label-muted {
          color: var(--gold);
        }

        .ncf-name {
          font-size: 24px;
          font-weight: 800;
          margin: 0 0 6px;
          letter-spacing: -0.01em;
        }

        .ncf-cert-title {
          font-size: 26px;
          font-weight: 800;
          margin: 0 0 12px;
          letter-spacing: -0.01em;
        }

        .ncf-role {
          font-size: 16px;
          font-weight: 600;
          margin: 0 0 14px;
        }

        .ncf-desc {
          font-size: 15px;
          line-height: 1.6;
          color: var(--ink-soft);
          margin: 0 0 24px;
        }

        .ncf-cert-img-wrap {
          position: relative;
          border-radius: var(--radius-md);
          overflow: hidden;
          margin-bottom: 24px;
          border: 1px solid var(--surface-border);
          background: var(--bg-soft);
        }

        .ncf-cert-img {
          width: 100%;
          height: auto;
          object-fit: contain;
          max-height: 220px;
        }

        .ncf-verified {
          position: absolute;
          top: 12px;
          right: 12px;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 12px;
          font-weight: 700;
          color: #fff;
          background: rgba(9, 11, 16, 0.85);
          padding: 6px 12px;
          border-radius: 999px;
          border: 1px solid var(--surface-border);
        }

        .ncf-list {
          list-style: none;
          margin: 0 0 18px;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .ncf-list-item {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 15px;
        }

        .ncf-check {
          width: 24px;
          height: 24px;
          flex-shrink: 0;
          border-radius: 50%;
          background: var(--accent-soft);
          color: var(--accent);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ncf-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border-top: 1px solid var(--surface-border);
          padding-top: 20px;
          margin-top: auto;
          margin-bottom: 24px;
        }

        .ncf-stat {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .ncf-stat b {
          font-size: 22px;
          font-weight: 800;
        }

        .ncf-stat span {
          font-size: 12px;
          margin-top: 2px;
        }

        .ncf-contacts {
          margin-top: auto;
          display: flex;
          gap: 10px;
        }

        .ncf-btn {
          flex: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          font-size: 14px;
          font-weight: 600;
          color: var(--ink);
          background: var(--bg-soft);
          border: 1px solid var(--surface-border);
          border-radius: 999px;
          padding: 12px 16px;
          text-decoration: none;
          transition: border-color 0.15s, background 0.15s;
        }

        .ncf-btn:hover {
          border-color: var(--accent);
          color: var(--accent-ink);
        }

        .ncf-btn-accent {
          background: var(--accent);
          border-color: var(--accent);
          color: #fff;
        }

        .ncf-btn-accent:hover {
          background: #2563eb;
          color: #fff;
        }

        .ncf-cta {
          width: 100%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 15px;
          font-weight: 700;
          color: #fff;
          background: var(--accent);
          border: none;
          border-radius: 999px;
          padding: 16px 20px;
          cursor: pointer;
          text-decoration: none;
          transition: background 0.15s, transform 0.15s;
        }

        .ncf-cta:hover {
          background: #2563eb;
          transform: translateY(-1px);
        }

        @media (max-width: 900px) {
          .ncf-grid {
            grid-template-columns: 1fr;
          }
          .ncf-card {
            padding: 30px 22px;
          }
        }
      `}</style>
    </section>
  );
}
