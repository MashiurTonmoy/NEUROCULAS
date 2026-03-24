import Head from 'next/head';
import Nav from '../components/Nav';
import ParticleBackground from '../components/ParticleBackground';
import CustomCursor from '../components/CustomCursor';
import RoadScene from '../components/RoadScene';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import SkillsSection from '../components/SkillsSection';
import ProjectsSection from '../components/ProjectsSection';
import ServicesSection from '../components/ServicesSection';
import TestimonialsSection from '../components/TestimonialsSection';
import ProcessSection from '../components/ProcessSection';
import PricingSection from '../components/PricingSection';
import ContactSection from '../components/ContactSection';
import { SectionNav, HUD, RevealObserver, TiltEffect } from '../components/UIEffects';

export default function Home() {
  return (
    <>
      <Head>
        <title>Neuroculas — Mashiur Rahman Tonmoy</title>
        <meta name="google-site-verification" content="X0R4jfC1bOKy9XG3a5l9pPpPk1J6dtQstr3guZpE5yI" />
        <meta name="description" content="AI Automation Developer & Full Stack Engineer. Building intelligent systems that solve real-world problems." />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Exo+2:wght@100;300;400;600;800;900&family=Share+Tech+Mono&family=Rajdhani:wght@300;500;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <ParticleBackground />
      <CustomCursor />
      <RoadScene />

      <div className="scroll-progress" id="scrollProgress"></div>
      <Nav />
      <SectionNav />
      <HUD />

      <RevealObserver />
      <TiltEffect />

      <main className="scene-viewport" id="sceneViewport">
        <div className="world" id="world">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ServicesSection />
          <TestimonialsSection />
          <ProcessSection />
          <PricingSection />
          <ContactSection />
        </div>
      </main>
    </>
  );
}
