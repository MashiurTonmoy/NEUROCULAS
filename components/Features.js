import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import DashboardCustomizeIcon from "@mui/icons-material/DashboardCustomize";
import CloudIcon from "@mui/icons-material/Cloud";
import SecurityIcon from "@mui/icons-material/Security";
import BoltIcon from "@mui/icons-material/Bolt";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";

const FEATURES = [
  { icon: DashboardCustomizeIcon, title: "Modern UI/UX", desc: "Interfaces designed for clarity, speed, and everyday ease of use." },
  { icon: CloudIcon, title: "Cloud-Based", desc: "Access your business tools anywhere, on any device, anytime." },
  { icon: SecurityIcon, title: "Secure Architecture", desc: "Enterprise-grade safeguards built into every layer of the system." },
  { icon: BoltIcon, title: "Fast Performance", desc: "Optimized systems that keep your operations moving without delay." },
  { icon: TrendingUpIcon, title: "Scalable Systems", desc: "Software that grows with your team, from ten users to ten thousand." },
  { icon: SupportAgentIcon, title: "Dedicated Support", desc: "A team that's genuinely invested in your success, always reachable." },
];

export default function Features() {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll(".feat"),
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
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
    <section className="bg-soft" ref={containerRef}>
      <div className="wrap">
        <div className="section-head center">
          <div className="eyebrow" style={{ justifyContent: "center" }}>Why Neuroculas</div>
          <h2>Built to Be Trusted at Scale.</h2>
          <p>Every product shares the same foundation: clean design, dependable engineering.</p>
        </div>
        <div className="feat-grid">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div className="feat" key={f.title}>
                <div className="icon-badge">
                  <Icon />
                </div>
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
