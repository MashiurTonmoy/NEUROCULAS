import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import SchoolIcon from "@mui/icons-material/School";
import FactoryIcon from "@mui/icons-material/Factory";
import SettingsSuggestIcon from "@mui/icons-material/SettingsSuggest";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import StorefrontIcon from "@mui/icons-material/Storefront";
import WebIcon from "@mui/icons-material/Web";
import DnsIcon from "@mui/icons-material/Dns";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const PRODUCTS = [
  {
    icon: RocketLaunchIcon,
    title: "Startup Management",
    desc: "Helping startups organize teams, projects, operations, and growth from one platform.",
  },
  {
    icon: SchoolIcon,
    title: "Institute Management",
    desc: "Complete software for schools, colleges, academies, and training centers.",
  },
  {
    icon: FactoryIcon,
    title: "Factory Management",
    desc: "Manage production, inventory, employees, workflow, and reporting efficiently.",
  },
  {
    icon: SettingsSuggestIcon,
    title: "Custom SaaS Solutions",
    desc: "Need something unique? Neuroculas builds custom business software tailored to your workflow.",
  },
  {
    icon: ShoppingCartIcon,
    title: "E-commerce Websites",
    desc: "Full-featured online stores with catalog, cart, checkout, and payment integrations.",
  },
  {
    icon: StorefrontIcon,
    title: "Business Websites",
    desc: "Professional websites that represent your brand and convert visitors into customers.",
  },
  {
    icon: WebIcon,
    title: "Custom Websites",
    desc: "Any type of website you can imagine — portfolios, landing pages, web apps, and more.",
  },
  {
    icon: DnsIcon,
    title: "Backend Services",
    desc: "Robust APIs, databases, and server infrastructure that power your applications.",
  },
];

export default function Products() {
  const gridRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (gridRef.current) {
      gsap.fromTo(
        gridRef.current.children,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 80%",
          },
        }
      );
    }
  }, []);

  return (
    <section id="products">
      <div className="wrap">
        <div className="section-head center">
          <div className="eyebrow" style={{ justifyContent: "center" }}>Products</div>
          <h2>Software Built for How You Operate.</h2>
          <p>Eight focused offerings, one platform philosophy — simple, reliable, and scalable.</p>
        </div>
        <div className="products-grid" ref={gridRef}>
          {PRODUCTS.map((p) => {
            const Icon = p.icon;
            return (
              <div className="card" key={p.title}>
                <div className="icon-badge">
                  <Icon />
                </div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <a href="#contact" className="learn">
                  Learn More <ArrowForwardIcon />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
