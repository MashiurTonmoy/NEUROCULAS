import { useRef } from 'react';

const links = [
  { icon: '📧', label: 'Email',       val: 'tonmoy@neuroculas.com', href: 'mailto:tonmoy@neuroculas.com' },
  { icon: '🐙', label: 'GitHub',      val: 'github.com/tonmoy',     href: 'https://github.com' },
  { icon: '💼', label: 'LinkedIn',    val: 'linkedin.com/in/tonmoy', href: 'https://linkedin.com' },
  { icon: '🐦', label: 'Twitter / X', val: '@neuroculas',           href: 'https://twitter.com' },
];

export default function ContactSection() {
  const nameRef  = useRef();
  const emailRef = useRef();
  const msgRef   = useRef();
  const btnRef   = useRef();

  function handleSend() {
    const fields = [nameRef.current, emailRef.current, msgRef.current];
    const empty  = fields.filter(f => !f.value);
    if (empty.length) {
      empty.forEach(f => {
        f.style.borderColor = '#ff5f57';
        setTimeout(() => { f.style.borderColor = ''; }, 1500);
      });
      return;
    }
    const btn = btnRef.current;
    const span = btn.querySelector('span');
    const orig = span.textContent;
    span.textContent = '✓ MESSAGE TRANSMITTED';
    btn.style.background = 'linear-gradient(135deg, #059669, #047857)';
    setTimeout(() => {
      span.textContent = orig;
      btn.style.background = '';
      fields.forEach(f => { f.value = ''; });
    }, 3000);
  }

  return (
    <section className="road-section contact-section" id="contact">
      <div className="contact-terminal reveal-card glass-card" data-direction="up">
        <div className="card-corner card-corner--tl"></div>
        <div className="card-corner card-corner--tr"></div>
        <div className="card-corner card-corner--bl"></div>
        <div className="card-corner card-corner--br"></div>

        <div className="terminal-bar">
          <div className="terminal-dots">
            <span className="tdot tdot--red"></span>
            <span className="tdot tdot--yellow"></span>
            <span className="tdot tdot--green"></span>
          </div>
          <span className="terminal-title">neuroculas@connect ~ %</span>
        </div>

        <div className="terminal-body">
          <div className="terminal-heading">
            <span className="heading-glow">Let&apos;s Build AI</span>
            <br />
            <span className="heading-accent">Together</span>
          </div>

          <div className="terminal-lines">
            <div className="t-line"><span className="t-prompt">$</span> <span className="t-cmd">open</span> <span className="t-arg">channel --mode=collaborate</span></div>
            <div className="t-line t-out">✓ Channel established. Ready for input.</div>
            <div className="t-line"><span className="t-prompt">$</span> <span className="t-cmd">contact</span> <span className="t-arg">--reach=now</span></div>
          </div>

          <div className="contact-links">
            {links.map(l => (
              <a key={l.label} href={l.href} className="contact-link" target="_blank" rel="noreferrer">
                <div className="contact-link-icon">{l.icon}</div>
                <div className="contact-link-info">
                  <span className="contact-link-label">{l.label}</span>
                  <span className="contact-link-val">{l.val}</span>
                </div>
              </a>
            ))}
          </div>

          <div className="contact-form">
            <div className="form-row">
              <input ref={nameRef}  className="term-input" type="text"  placeholder="Your name..." />
              <input ref={emailRef} className="term-input" type="email" placeholder="your@email.com" />
            </div>
            <textarea ref={msgRef} className="term-input term-textarea" placeholder="$ type your message here..."></textarea>
            <button ref={btnRef} className="send-btn" onClick={handleSend}>
              <span>TRANSMIT MESSAGE</span>
              <div className="send-btn-glow"></div>
            </button>
          </div>

          <div className="t-line t-cursor-line">
            <span className="t-prompt">$</span> <span className="term-blink">▋</span>
          </div>
        </div>

        <div className="contact-footer">
          <span>© 2025 Neuroculas</span>
          <span className="footer-sep">⬡</span>
          <span>Mashiur Rahman Tonmoy</span>
          <span className="footer-sep">⬡</span>
          <span>All Systems Online</span>
        </div>
      </div>
    </section>
  );
}
