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
  return (
    <>
      <Head>
        <title>Neuroculas — Mashiur Rahman Tonmoy</title>
        <meta name="google-site-verification" content="X0R4jfC1bOKy9XG3a5l9pPpPk1J6dtQstr3guZpE5yI" />
        <meta name="description" content="AI Automation Developer & Full Stack Engineer. Building intelligent systems that solve real-world problems." />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Exo+2:wght@100;300;400;600;800;900&family=Share+Tech+Mono&family=Rajdhani:wght@300;500;700&display=swap" rel="stylesheet" />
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
