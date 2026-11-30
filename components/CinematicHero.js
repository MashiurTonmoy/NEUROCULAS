import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial } from '@react-three/drei';

function AnimatedSphere() {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={meshRef} args={[1, 100, 200]} scale={2}>
        <MeshDistortMaterial
          color="#3b82f6"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  );
}

export default function CinematicHero() {
  return (
    <section className="hero" id="home" style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, opacity: 0.7 }}>
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
          <ambientLight intensity={1.5} />
          <directionalLight position={[10, 10, 5]} intensity={2} />
          <pointLight position={[-10, -10, -5]} color="#8b5cf6" intensity={3} />
          <AnimatedSphere />
        </Canvas>
      </div>

      <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
        <div>
          <h1 style={{ background: 'linear-gradient(to right, #ffffff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Modern Software That Simplifies Business.
          </h1>
          <div style={{ color: "var(--accent-ink)", fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '12px' }}>
            Building the Future of Business Software
          </div>
          <p className="lead" style={{ color: 'var(--ink-soft)' }}>
            Neuroculas builds modern SaaS solutions that help startups,
            educational institutions, and factories manage operations
            efficiently through simple, reliable, and scalable software.
          </p>
          <div className="hero-ctas">
            <a href="#contact" className="btn btn-primary" style={{ background: 'var(--accent)', boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)' }}>
              Get Started
            </a>
            <a href="#products" className="btn btn-secondary" style={{ background: 'transparent', borderColor: 'var(--surface-border)', color: 'var(--ink)' }}>
              View Products
            </a>
          </div>
          <div className="hero-trust">
            <div>
              <b style={{ color: 'var(--ink)' }}>4</b>Core Products
            </div>
            <div>
              <b style={{ color: 'var(--ink)' }}>$45</b>Starting Price
            </div>
            <div>
              <b style={{ color: 'var(--ink)' }}>24/7</b>Dedicated Support
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
