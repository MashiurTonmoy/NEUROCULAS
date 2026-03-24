import Link from 'next/link';

export default function Nav() {
  return (
    <nav className="nav" id="nav">
      <Link href="/" className="nav-logo" style={{ textDecoration: 'none' }}>
        <span className="logo-bracket">[</span>
        <span className="logo-text">NEUROCULAS</span>
        <span className="logo-bracket">]</span>
      </Link>
      <ul className="nav-links">
        <li><a href="/#about"    data-label="01">About</a></li>
        <li><a href="/#skills"   data-label="02">Skills</a></li>
        <li><a href="/#projects" data-label="03">Projects</a></li>
        <li><a href="/#services" data-label="04">Services</a></li>
        <li><a href="/#contact"  data-label="05">Contact</a></li>
        <li><Link href="/about-neuroculas" data-label="06">Company</Link></li>
        <li><Link href="/about-founder"    data-label="07">Founder</Link></li>
      </ul>
      <div className="nav-status">
        <span className="status-dot"></span>
        <span className="status-text">ONLINE</span>
      </div>
    </nav>
  );
}
