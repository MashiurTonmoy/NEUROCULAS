import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial, Stars } from '@react-three/drei';
import * as THREE from 'three';

function ParticleField() {
  const count = 300;
  const points = useMemo(() => {
    const coords = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      coords[i * 3] = (Math.random() - 0.5) * 16;
      coords[i * 3 + 1] = (Math.random() - 0.5) * 12;
      coords[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return coords;
  }, [count]);

  const pointsRef = useRef();

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.03;
      pointsRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.02) * 0.05;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={points}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#60a5fa"
        transparent
        opacity={0.65}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function GlowingOrb() {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.15;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.25;
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.8} floatIntensity={1.4}>
      <group position={[2.5, 0, -1]}>
        <Sphere ref={meshRef} args={[1.5, 90, 90]}>
          <MeshDistortMaterial
            color="#2563eb"
            emissive="#1e3a8a"
            emissiveIntensity={0.4}
            distort={0.45}
            speed={1.6}
            roughness={0.15}
            metalness={0.85}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </Sphere>
      </group>
    </Float>
  );
}

function CyberRing() {
  const ringRef = useRef();

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.getElapsedTime() * 0.1;
      ringRef.current.rotation.x = 1.1 + Math.sin(state.clock.getElapsedTime() * 0.2) * 0.08;
    }
  });

  return (
    <group position={[2.5, 0, -1]}>
      <mesh ref={ringRef}>
        <torusGeometry args={[2.3, 0.015, 16, 100]} />
        <meshStandardMaterial
          color="#60a5fa"
          emissive="#3b82f6"
          emissiveIntensity={1.2}
          transparent
          opacity={0.7}
        />
      </mesh>
    </group>
  );
}

export default function ThreeScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      style={{ pointerEvents: 'none' }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[10, 15, 8]} intensity={2.2} color="#ffffff" />
      <pointLight position={[-8, -5, -4]} color="#3b82f6" intensity={4} />
      <pointLight position={[5, 8, 3]} color="#60a5fa" intensity={3} />
      <Stars radius={50} depth={30} count={600} factor={2} fade speed={0.8} />
      <GlowingOrb />
      <CyberRing />
      <ParticleField />
    </Canvas>
  );
}
