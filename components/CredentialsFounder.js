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

const ACHIEVEMENTS = [
  "Built & published multiple full-stack projects on GitHub independently.",
  "Secured 2nd Runner-Up in an Intra-University Programming Contest.",
];

export default function CredentialsFounder() {
  return (
    <section id="founder" className="ncf-section">
      <div className="ncf-wrap">

        <div className="ncf-eyebrow">
          <span className="ncf-dot" />
          Founder &amp; Credentials
        </div>
        <h2 className="ncf-title">The Person Behind Neuroculas.</h2>
        <p className="ncf-subtitle">One developer. Verified training. Real projects.</p>

        <div className="ncf-grid">

          {/* LEFT — dark profile card */}
          <div className="ncf-card ncf-card-dark">
            <div className="ncf-label">FOUNDER</div>
           <h3 className="ncf-name" style={{ color: "white" }}>
  Md. Mashiur Rahman Tonmoy
</h3>
            <p className="ncf-role">Full Stack &amp; Automation Developer</p>
            <p className="ncf-desc">CSE Student at CUET, building full-stack products and automation tools end to end.</p>

            <ul className="ncf-list">
              {SKILLS.map((s) => (
                <li key={s.label} className="ncf-list-item">
                  <span className="ncf-check"><CheckIcon style={{ fontSize: 20 }} /></span>
                  <span>
                    <b>{s.label}:</b> {s.value}
                  </span>
                </li>
              ))}
            </ul>

            <h1 style={{ color: "white" }}>
  Projects
</h1>

<ul className="ncf-list">
  {PROJECTS.map((project) => (
    <li key={project} className="ncf-list-item">
      <span className="ncf-check">
        <CheckIcon style={{ fontSize: 20 }} />
      </span>
      <span>{project}</span>
    </li>
  ))}
</ul>

            <div className="ncf-contacts">
              <a href="mailto:tonmoymashiur@gmail.com" className="ncf-btn">
                <EmailIcon style={{ fontSize: 20 }} /> Email
              </a>
              <a href="tel:+8801913194656" className="ncf-btn">
                <CallIcon style={{ fontSize: 20 }} /> Call
              </a>
              <a
                href="https://github.com/MashiurTonmoy"
                target="_blank"
                rel="noopener noreferrer"
                className="ncf-btn ncf-btn-accent"
              >
                <GitHubIcon style={{ fontSize: 20 }} /> GitHub
              </a>
            </div>
          </div>

          {/* RIGHT — white cert card */}
          <div className="ncf-card ncf-card-light">
            <div className="ncf-label ncf-label-muted">CERTIFICATION</div>
            <h3 className="ncf-cert-title">C#.NET Training <span>/ verified</span></h3>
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
                <VerifiedIcon style={{ fontSize: 18 }} /> Verified
              </span>
            </div>

            <ul className="ncf-list">
              {PROJECTS.slice(0, 3).map((p) => (
                <li key={p} className="ncf-list-item">
                  <span className="ncf-check ncf-check-light"><CheckIcon style={{ fontSize: 20 }} /></span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>

            <div className="ncf-stats">
              <div className="ncf-stat"><b>6+</b><span>Live Projects</span></div>
              <div className="ncf-stat"><b>1+</b><span>Years Building</span></div>
              <div className="ncf-stat"><b>1</b><span>Cert. Verified</span></div>
            </div>

            <button className="ncf-cta">
              <WorkspacePremiumIcon style={{ fontSize: 20 }} /> View Full Credential
            </button>
          </div>

        </div>
      </div>

      <style jsx>{`
        .ncf-section {
          --ncf-accent: #3b5bfd;
          --ncf-ink: #0e1220;
          --ncf-muted: #6b7280;
          --ncf-border: #e7e8ee;
          padding: 96px 24px;
          background: #ffffff;
        }

        .ncf-wrap {
          max-width: 1120px;
          margin: 0 auto;
        }

        .ncf-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--ncf-accent);
          margin-bottom: 16px;
        }

        .ncf-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--ncf-accent);
          display: inline-block;
        }

        .ncf-title {
          font-size: 40px;
          font-weight: 800;
          color: var(--ncf-ink);
          letter-spacing: -0.02em;
          margin: 0 0 12px;
        }

        .ncf-subtitle {
          font-size: 17px;
          color: var(--ncf-muted);
          margin: 0 0 48px;
        }

        .ncf-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 32px;
        }

        .ncf-card {
          border-radius: 24px;
          padding: 44px;
          display: flex;
          flex-direction: column;
        }

        .ncf-card-dark {
          background: var(--ncf-ink);
          color: #fff;
        }

        .ncf-card-light {
          background: #fff;
          border: 1px solid var(--ncf-border);
        }

        .ncf-label {
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: #8b93ff;
          margin-bottom: 18px;
        }

        .ncf-label-muted {
          color: var(--ncf-accent);
        }

        .ncf-name {
          font-size: 26px;
          font-weight: 800;
          margin: 0 0 8px;
          letter-spacing: -0.01em;
        }

        .ncf-cert-title {
          font-size: 32px;
          font-weight: 800;
          color: var(--ncf-ink);
          margin: 0 0 12px;
          letter-spacing: -0.01em;
        }

        .ncf-cert-title span {
          font-size: 17px;
          font-weight: 500;
          color: var(--ncf-muted);
        }

        .ncf-role {
          font-size: 17px;
          font-weight: 600;
          color: #b9c0ff;
          margin: 0 0 16px;
        }

        .ncf-desc {
          font-size: 16px;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.72);
          margin: 0 0 32px;
        }

        .ncf-card-light .ncf-desc {
          color: var(--ncf-muted);
        }

        .ncf-cert-img-wrap {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          margin-bottom: 28px;
        }

      .ncf-cert-img {
  width: 100%;
  height: auto;
  object-fit: contain;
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
          background: rgba(14, 18, 32, 0.85);
          padding: 6px 12px;
          border-radius: 999px;
        }

        .ncf-list {
          list-style: none;
          margin: 0 0 32px;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 22px;
        }

        .ncf-list-item {
          display: flex;
          align-items: center;
          gap: 16px;
          font-size: 18px;
          font-weight: 500;
          color: #fff;
        }

        .ncf-card-light .ncf-list-item {
          color: var(--ncf-ink);
        }

        .ncf-check {
          width: 28px;
          height: 28px;
          flex-shrink: 0;
          border-radius: 50%;
          background: var(--ncf-accent);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ncf-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border-top: 1px solid var(--ncf-border);
          padding-top: 24px;
          margin-bottom: 28px;
        }

        .ncf-stat {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .ncf-stat b {
          font-size: 24px;
          font-weight: 800;
          color: var(--ncf-ink);
        }

        .ncf-stat span {
          font-size: 13px;
          color: var(--ncf-muted);
          margin-top: 4px;
        }

        .ncf-contacts {
          margin-top: auto;
          display: flex;
          gap: 12px;
        }

        .ncf-btn {
          flex: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 15px;
          font-weight: 700;
          color: #fff;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 999px;
          padding: 16px 20px;
          text-decoration: none;
        }

        .ncf-btn-accent {
          background: var(--ncf-accent);
          border-color: var(--ncf-accent);
        }

        .ncf-cta {
          width: 100%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 16px;
          font-weight: 700;
          color: #fff;
          background: var(--ncf-ink);
          border: none;
          border-radius: 999px;
          padding: 18px 24px;
          cursor: pointer;
        }

        @media (max-width: 900px) {
          .ncf-section {
            padding: 64px 18px;
          }
          .ncf-title {
            font-size: 30px;
          }
          .ncf-grid {
            grid-template-columns: 1fr;
          }
          .ncf-card {
            padding: 32px 24px;
          }
          .ncf-list-item {
            font-size: 16px;
          }
           .ncf-contacts {
             flex-direction: column;
             gap: 8px;
           }
         }
        @media (max-width: 600px) {
          .ncf-section {
            padding: 48px 12px;
          }
          .ncf-title {
            font-size: 24px;
          }
          .ncf-subtitle {
            font-size: 15px;
          }
          .ncf-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
          .ncf-card {
            padding: 24px 16px;
          }
          .ncf-name {
            font-size: 22px;
          }
          .ncf-cert-title {
            font-size: 26px;
          }
          .ncf-list-item {
            font-size: 14px;
          }
        }
      `}</style>
    </section>
  );
}