import Head from "next/head";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import CredentialsFounder from "@/components/CredentialsFounder";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  // JSON-LD: Organization Schema
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Neuroculas",
    url: "https://neuroculas.netlify.app",
    logo: "https://neuroculas.netlify.app/assets/og-image.jpg",
    description:
      "Neuroculas builds modern SaaS solutions, custom websites, e-commerce platforms, and business management software for startups, institutions, and factories.",
    founder: {
      "@type": "Person",
      name: "Md. Mashiur Rahman Tonmoy",
      jobTitle: "Full Stack & Automation Developer",
      url: "https://github.com/MashiurTonmoy",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+880-1913-194-656",
      contactType: "customer service",
      email: "tonmoymashiur@gmail.com",
      availableLanguage: ["English", "Bengali"],
    },
    sameAs: [
      "https://github.com/MashiurTonmoy",
      "https://wa.me/8801913194656",
    ],
  };

  // JSON-LD: WebSite Schema with SearchAction
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Neuroculas",
    url: "https://neuroculas.netlify.app",
    description:
      "Custom website development, SaaS solutions, e-commerce platforms, and business management software.",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://neuroculas.netlify.app/?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  // JSON-LD: Service Schema — all 8 products
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Neuroculas Services",
    itemListElement: [
      {
        "@type": "Service",
        position: 1,
        name: "Startup Management Software",
        description:
          "Helping startups organize teams, projects, operations, and growth from one platform. Cloud-based SaaS with modern dashboard.",
        provider: { "@type": "Organization", name: "Neuroculas" },
        serviceType: "SaaS Development",
        offers: {
          "@type": "Offer",
          price: "45",
          priceCurrency: "USD",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: "45",
            priceCurrency: "USD",
            billingDuration: "P1M",
          },
        },
      },
      {
        "@type": "Service",
        position: 2,
        name: "Institute Management System",
        description:
          "Complete software for schools, colleges, academies, and training centers. Student management, attendance, grading, and administration.",
        provider: { "@type": "Organization", name: "Neuroculas" },
        serviceType: "Education Management Software",
        offers: {
          "@type": "Offer",
          price: "45",
          priceCurrency: "USD",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: "45",
            priceCurrency: "USD",
            billingDuration: "P1M",
          },
        },
      },
      {
        "@type": "Service",
        position: 3,
        name: "Factory Management Software",
        description:
          "Manage production, inventory, employees, workflow, and reporting efficiently. Industrial-grade cloud-based management platform.",
        provider: { "@type": "Organization", name: "Neuroculas" },
        serviceType: "Manufacturing Management Software",
        offers: {
          "@type": "Offer",
          price: "45",
          priceCurrency: "USD",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: "45",
            priceCurrency: "USD",
            billingDuration: "P1M",
          },
        },
      },
      {
        "@type": "Service",
        position: 4,
        name: "Custom SaaS Solutions",
        description:
          "Need something unique? Neuroculas builds custom business software tailored to your workflow. End-to-end SaaS development.",
        provider: { "@type": "Organization", name: "Neuroculas" },
        serviceType: "Custom Software Development",
      },
      {
        "@type": "Service",
        position: 5,
        name: "E-commerce Website Development",
        description:
          "Full-featured online stores with product catalog, shopping cart, checkout, and payment gateway integrations. Built with modern tech stack.",
        provider: { "@type": "Organization", name: "Neuroculas" },
        serviceType: "E-commerce Development",
      },
      {
        "@type": "Service",
        position: 6,
        name: "Business Website Design & Development",
        description:
          "Professional websites that represent your brand and convert visitors into customers. Responsive, fast, and SEO-optimized.",
        provider: { "@type": "Organization", name: "Neuroculas" },
        serviceType: "Web Design",
      },
      {
        "@type": "Service",
        position: 7,
        name: "Custom Website Development",
        description:
          "Any type of website you can imagine — portfolios, landing pages, web apps, dashboards, and more. Built with React, Next.js, and Node.js.",
        provider: { "@type": "Organization", name: "Neuroculas" },
        serviceType: "Web Development",
      },
      {
        "@type": "Service",
        position: 8,
        name: "Backend Development & API Services",
        description:
          "Robust APIs, databases, and server infrastructure that power your applications. Node.js, Express.js, MongoDB stack.",
        provider: { "@type": "Organization", name: "Neuroculas" },
        serviceType: "Backend Development",
      },
    ],
  };

  // JSON-LD: FAQ Schema — rich snippets in Google
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What services does Neuroculas offer?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Neuroculas offers 8 core services: Startup Management Software, Institute Management System, Factory Management Software, Custom SaaS Solutions, E-commerce Website Development, Business Website Design, Custom Website Development, and Backend API Services. All solutions are cloud-based, scalable, and built with modern technologies like React.js, Next.js, Node.js, and MongoDB.",
        },
      },
      {
        "@type": "Question",
        name: "How much does Neuroculas software cost?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Neuroculas offers a Monthly Plan starting at $45/month which includes a modern dashboard, secure cloud access, responsive design, and ongoing support. For businesses needing a fully custom-built platform, they offer a Full System plan with custom pricing that includes a dedicated development team, priority support, and onboarding.",
        },
      },
      {
        "@type": "Question",
        name: "Who is behind Neuroculas?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Neuroculas is founded by Md. Mashiur Rahman Tonmoy, a Full Stack & Automation Developer and CSE student at CUET (Chittagong University of Engineering and Technology). He has expertise in React.js, Next.js, Node.js, Express.js, MongoDB, Git, REST APIs, and automation tools like n8n. He has built and published multiple full-stack projects and holds a verified C#.NET Training certificate from IICT, CUET.",
        },
      },
      {
        "@type": "Question",
        name: "Does Neuroculas build e-commerce websites?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, Neuroculas specializes in building full-featured e-commerce websites with product catalogs, shopping carts, checkout systems, and payment gateway integrations. Each online store is custom-built with modern UI/UX design, fast performance, secure architecture, and mobile-responsive layouts.",
        },
      },
      {
        "@type": "Question",
        name: "What technologies does Neuroculas use?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Neuroculas uses a modern full-stack technology stack including React.js and Next.js for frontend development, Node.js and Express.js for backend services, MongoDB for databases, and tools like Git, REST APIs, and n8n for automation. All applications are cloud-based and built with enterprise-grade security.",
        },
      },
      {
        "@type": "Question",
        name: "Can Neuroculas build a custom website for my business?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Absolutely. Neuroculas builds any type of website — business websites, portfolios, landing pages, web applications, dashboards, and custom platforms. Every project is tailored to your specific needs with modern UI/UX design, responsive layouts, fast performance, and scalable architecture.",
        },
      },
      {
        "@type": "Question",
        name: "How can I contact Neuroculas?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can contact Neuroculas through WhatsApp at +880 1913 194 656, call directly at +880 1913 194 656, or email tonmoymashiur@gmail.com. The team provides 24/7 dedicated support.",
        },
      },
    ],
  };

  return (
    <>
      <Head>
        {/* ── Primary Meta Tags ── */}
        <title>
          Neuroculas — Custom Website Development, SaaS Solutions & E-commerce
          | Mashiur Rahman Tonmoy
        </title>
        <meta
          name="description"
          content="Neuroculas builds custom websites, e-commerce stores, SaaS platforms, and business management software. Startup, institute & factory management systems starting at $45/mo. Built by Mashiur Rahman Tonmoy."
        />
        <meta
          name="keywords"
          content="website development, custom website builder, e-commerce website developer, SaaS development company, web application development, startup management software, institute management system, factory management software, business website design, custom software development, website creation service, build a website, hire web developer, full stack developer Bangladesh, affordable website development, React Next.js developer, Neuroculas, Mashiur Rahman Tonmoy, cloud-based business software, web development agency"
        />
        <meta name="author" content="Md. Mashiur Rahman Tonmoy" />
        <meta name="publisher" content="Neuroculas" />
        <meta
          name="robots"
          content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        />
        <meta name="googlebot" content="index, follow" />
        <link rel="canonical" href="https://neuroculas.netlify.app" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#2f5fed" />

        {/* ── Google Search Console Verification ── */}
        <meta
          name="google-site-verification"
          content="889-_SnOSOH_IRXpNMuyB_-Oqm_qqGgDW_oyxpqn-A8"
        />
        <meta
          name="google-site-verification"
          content="X0R4jfC1bOKy9XG3a5l9pPpPk1J6dtQstr3guZpE5yI"
        />

        {/* ── Open Graph / Facebook / LinkedIn / WhatsApp ── */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Neuroculas" />
        <meta
          property="og:title"
          content="Neuroculas — Custom Website Development, SaaS & E-commerce Solutions"
        />
        <meta
          property="og:description"
          content="Build custom websites, e-commerce stores, and SaaS platforms with Neuroculas. Modern software for startups, institutions, and factories. Starting at $45/mo."
        />
        <meta property="og:url" content="https://neuroculas.netlify.app" />
        <meta
          property="og:image"
          content="https://neuroculas.netlify.app/assets/og-image.jpg"
        />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta
          property="og:image:alt"
          content="Neuroculas — Modern Software That Simplifies Business"
        />
        <meta property="og:locale" content="en_US" />

        {/* ── Twitter Card ── */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Neuroculas — Custom Website Development, SaaS & E-commerce Solutions"
        />
        <meta
          name="twitter:description"
          content="Build custom websites, e-commerce stores, and SaaS platforms with Neuroculas. Modern software for startups, institutions, and factories."
        />
        <meta
          name="twitter:image"
          content="https://neuroculas.netlify.app/assets/og-image.jpg"
        />
        <meta
          name="twitter:image:alt"
          content="Neuroculas — Modern Software That Simplifies Business"
        />

        {/* ── Fonts ── */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Exo+2:wght@100;300;400;600;800;900&family=Share+Tech+Mono&family=Rajdhani:wght@300;500;700&display=swap"
          rel="stylesheet"
        />

        {/* ── JSON-LD Structured Data ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(serviceSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema),
          }}
        />
      </Head>

      <Header />
      <Hero />
      <Products />
      <Features />
      <Pricing />
      <CredentialsFounder />
      <About />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
