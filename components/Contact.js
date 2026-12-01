import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import CallIcon from "@mui/icons-material/Call";
import EmailIcon from "@mui/icons-material/Email";

export default function Contact() {
  return (
    <section id="contact">
      <div className="wrap contact-grid">
        <div>
          <div className="eyebrow">Contact</div>
          <h2 style={{ fontSize: "36px", fontWeight: 800, marginBottom: "14px" }}>
            Let&apos;s Build Something Reliable.
          </h2>
          <p style={{ fontSize: "16px", marginBottom: 0 }}>
            Tell us about your business and reach out through any channel below — we&apos;ll get back to you shortly.
          </p>

          <div className="contact-direct">
            <a href="https://wa.me/8801913194656" target="_blank" rel="noopener noreferrer">
              <span className="ci-badge"><WhatsAppIcon /></span>
              Chat on WhatsApp — +880 1913 194 656
            </a>
            <a href="tel:+8801913194656">
              <span className="ci-badge"><CallIcon /></span>
              Call Directly — +880 1913 194 656
            </a>
            <a href="mailto:tonmoymashiur@gmail.com">
              <span className="ci-badge"><EmailIcon /></span>
              tonmoymashiur@gmail.com
            </a>
          </div>
        </div>

        <div className="about-visual" style={{ aspectRatio: "auto", height: "100%", minHeight: "420px" }}>
          <svg viewBox="0 0 320 320" width="100%" height="100%">
            <defs>
              <linearGradient id="cardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#141a29" />
                <stop offset="100%" stopColor="#0f131d" />
              </linearGradient>
              <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#1d4ed8" />
              </linearGradient>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            <rect x="40" y="60" width="240" height="170" rx="16" fill="url(#cardGrad)" stroke="#1f273d" strokeWidth="1.5" />
            <rect x="60" y="86" width="90" height="10" rx="5" fill="#3b82f6" fillOpacity="0.4" />
            <rect x="60" y="108" width="140" height="10" rx="5" fill="#1e293b" />
            <rect x="60" y="130" width="120" height="10" rx="5" fill="#1e293b" />
            <rect x="60" y="160" width="200" height="42" rx="10" fill="url(#accentGrad)" />
            <circle cx="230" cy="50" r="26" fill="#141a29" stroke="#3b82f6" strokeWidth="2" filter="url(#glow)" />
            <path d="M220 50l7 7 13-14" fill="none" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="70" cy="250" r="18" fill="#141a29" stroke="#1f273d" strokeWidth="1.5" />
            <circle cx="260" cy="240" r="8" fill="#3b82f6" fillOpacity="0.3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
