const plans = [
  {
    name: 'Starter',
    price: '$499',
    period: '/ project',
    features: [
      'Single-page web app',
      'Basic API integration',
      '1 revision round',
      '14-day delivery',
      'Email support',
    ],
    featured: false,
  },
  {
    name: 'Pro',
    price: '$1,499',
    period: '/ project',
    features: [
      'Full stack application',
      'AI/LLM integration',
      'Automation pipeline',
      '3 revision rounds',
      '30-day support',
    ],
    featured: true,
    badge: '⭐ MOST POPULAR',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    features: [
      'Complex AI systems',
      'Multi-service automation',
      'Dedicated collaboration',
      'Unlimited revisions',
      'Ongoing retainer',
    ],
    featured: false,
  },
];

export default function PricingSection() {
  return (
    <section className="road-section" id="pricing">
      <div className="section-sign sign--right reveal-card" data-direction="right">
        <div className="sign-pole"></div>
        <div className="sign-board glass-card pricing-board">
          <div className="card-corner card-corner--tl"></div>
          <div className="card-corner card-corner--tr"></div>
          <div className="card-corner card-corner--bl"></div>
          <div className="card-corner card-corner--br"></div>
          <div className="section-label">// 07_PRICING</div>
          <h2 className="services-title">
            Transparent<br />
            <span className="accent-text">Pricing</span>
          </h2>
          <div className="pricing-cards">
            {plans.map(p => (
              <div key={p.name} className={`pricing-card${p.featured ? ' featured' : ''}`}>
                {p.badge && <div className="pricing-badge">{p.badge}</div>}
                <div className="pricing-name">{p.name}</div>
                <div className="pricing-price">
                  {p.price}
                  {p.period && <span>{p.period}</span>}
                </div>
                <div className="pricing-features">
                  {p.features.map(f => (
                    <div className="pricing-feature" key={f}>{f}</div>
                  ))}
                </div>
                <button className="pricing-cta" onClick={() => window.location.href = '#contact'}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
