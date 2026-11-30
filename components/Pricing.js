import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const STARTER_FEATURES = [
  "Modern Dashboard",
  "Secure Cloud Access",
  "Responsive Design",
  "Ongoing Support",
];

const FULL_SYSTEM_FEATURES = [
  "Everything in the Monthly plan",
  "Fully Custom-Built Platform",
  "Dedicated Development Team",
  "Priority Support & Onboarding",
];

export default function Pricing() {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll(".price-card"),
        { opacity: 0, scale: 0.95, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id="pricing" ref={containerRef}>
      <div className="wrap">
        <div className="section-head center">
          <div className="eyebrow" style={{ justifyContent: "center" }}>Pricing</div>
          <h2>Simple Pricing.</h2>
          <p>One transparent monthly plan, plus a custom option for full systems.</p>
        </div>

        <div className="price-wrap">
          <div className="price-card">
            <h3>Monthly Plan</h3>
            <div className="price-amt">$45<span>/ month</span></div>
            <p>Affordable pricing for businesses that need reliable software solutions.</p>
            <ul className="price-list">
              {STARTER_FEATURES.map((f) => (
                <li key={f}>
                  <CheckCircleIcon />
                  {f}
                </li>
              ))}
            </ul>
            <a href="#contact" className="btn btn-primary">Get Started</a>
          </div>

          <div className="price-card price-card--outline">
            <h3>Full System</h3>
            <div className="price-amt">Custom<span>/ discussed</span></div>
            <p>Want a complete, end-to-end system built for your business? Let's talk pricing together.</p>
            <ul className="price-list">
              {FULL_SYSTEM_FEATURES.map((f) => (
                <li key={f}>
                  <CheckCircleIcon />
                  {f}
                </li>
              ))}
            </ul>
            <a href="#contact" className="btn btn-primary">Discuss Pricing</a>
          </div>
        </div>
      </div>
    </section>
  );
}
