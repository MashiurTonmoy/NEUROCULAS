import HubIcon from "@mui/icons-material/Hub";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap">
        <div>
          <div style={{ color: "#117dea" }}>
            Building the Future of Business Software
          </div>
          <h1>Modern Software That Simplifies Business.</h1>
          <p className="lead">
            Neuroculas builds modern SaaS solutions that help startups,
            educational institutions, and factories manage operations
            efficiently through simple, reliable, and scalable software.
          </p>
          <div className="hero-ctas">
            <a href="#contact" className="btn btn-primary">
              Get Started
            </a>
            <a href="#products" className="btn btn-secondary">
              View Products
            </a>
          </div>
          <div className="hero-trust">
            <div>
              <b>4</b>Core Products
            </div>
            <div>
              <b>$45</b>Starting Price
            </div>
            <div>
              <b>24/7</b>Dedicated Support
            </div>
          </div>
        </div>

        <div className="dash">
          <div className="dash-topbar">
            <span className="dash-dot"></span>
            <span className="dash-dot"></span>
            <span className="dash-dot"></span>
          </div>

          <div className="hero-anim">
            <div className="hero-anim-grid"></div>
            <div className="hero-anim-frame">
              <div className="hero-anim-ring"></div>
              <svg className="hero-anim-lines" viewBox="0 0 192 192">
                <line x1="96" y1="96" x2="34" y2="46" />
                <line x1="96" y1="96" x2="154" y2="30" />
                <line x1="96" y1="96" x2="58" y2="157" />
                <line x1="96" y1="96" x2="150" y2="142" />
              </svg>
              <span className="hero-anim-node n1"></span>
              <span className="hero-anim-node n2"></span>
              <span className="hero-anim-node n3"></span>
              <span className="hero-anim-node n4"></span>
              <div className="hero-anim-core">
                <HubIcon />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
