import GitHubIcon from "@mui/icons-material/GitHub";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import CallIcon from "@mui/icons-material/Call";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-col">
            <div className="logo" style={{ marginBottom: "14px" }}>
              <svg viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="14" stroke="var(--surface-border)" strokeWidth="1.4" />
                <circle cx="16" cy="16" r="9.5" stroke="#3b82f6" strokeWidth="1.4" strokeDasharray="2 4" />
                <circle cx="16" cy="16" r="6" fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" strokeWidth="1.4" />
                <text x="16" y="20" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9" fontWeight="800" fill="#ffffff">N</text>
              </svg>
              Neuroculas
            </div>
            <p style={{ fontSize: "14px", maxWidth: "260px" }}>
              Building the future of business software — simple, reliable, and scalable.
            </p>
          </div>

          <div className="footer-col">
            <h5>Navigation</h5>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#founder">Founder</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-col">
            <h5>Products</h5>
            <a href="#products">Startup Management</a>
            <a href="#products">Institute Management</a>
            <a href="#products">Factory Management</a>
            <a href="#products">Custom SaaS Solutions</a>
          </div>

          <div className="footer-col">
            <h5>Contact</h5>
            <a href="mailto:tonmoymashiur@gmail.com">tonmoymashiur@gmail.com</a>
            <a href="tel:+8801913194656">+880 1913 194 656</a>
            <a href="https://wa.me/8801913194656" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Neuroculas. All rights reserved.</p>
          <div className="socials">
            <a href="https://github.com/MashiurTonmoy" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GitHubIcon />
            </a>
            <a href="https://wa.me/8801913194656" target="_blank" rel="noopener noreferrer" aria-label="Message on WhatsApp">
              <WhatsAppIcon />
            </a>
            <a href="tel:+8801913194656" aria-label="Call">
              <CallIcon />
            </a>
          </div>
          <div className="legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
