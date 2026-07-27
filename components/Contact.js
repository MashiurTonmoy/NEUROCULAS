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
            <rect x="40" y="60" width="240" height="170" rx="14" fill="#ffffff" stroke="#e8eaef" strokeWidth="1.4" />
            <rect x="60" y="86" width="90" height="10" rx="5" fill="#eef3ff" />
            <rect x="60" y="108" width="140" height="10" rx="5" fill="#f2f4f8" />
            <rect x="60" y="130" width="120" height="10" rx="5" fill="#f2f4f8" />
            <rect x="60" y="160" width="200" height="42" rx="10" fill="#eef3ff" stroke="#2f5fed" strokeWidth="1.2" />
            <circle cx="230" cy="50" r="26" fill="#eef3ff" stroke="#2f5fed" strokeWidth="1.4" />
            <path d="M220 50l7 7 13-14" fill="none" stroke="#2f5fed" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="70" cy="250" r="18" fill="#f2f4f8" stroke="#e8eaef" strokeWidth="1.4" />
          </svg>
        </div>
      </div>
    </section>
  );
}
