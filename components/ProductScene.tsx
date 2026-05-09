"use client";

import { Environment, Float, OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function OrangeTangleToy({ compact = false, followPointer = true }: { compact?: boolean; followPointer?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const pointerInfluence = followPointer ? state.pointer.x * 0.34 : 0;
    const target = scrollProgress * Math.PI * 1.15 + pointerInfluence;
    groupRef.current.rotation.y += (target - groupRef.current.rotation.y) * 0.045;
    const targetX = Math.sin(state.clock.elapsedTime * 0.36) * 0.035 + (followPointer ? -state.pointer.y * 0.1 : 0);
    groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.045;
    groupRef.current.position.x += ((followPointer ? state.pointer.x * 0.12 : 0) - groupRef.current.position.x) * 0.04;
    groupRef.current.position.y += ((followPointer ? state.pointer.y * 0.08 : 0) - groupRef.current.position.y) * 0.04;
  });

  const scale = compact ? 0.92 : 1.08;
  const orangeMaterial = (
    <meshPhysicalMaterial
      color="#ff5a08"
      roughness={0.16}
      metalness={0.03}
      clearcoat={0.95}
      clearcoatRoughness={0.08}
      transmission={0.04}
    />
  );

  return (
    <Float speed={0.55} rotationIntensity={0.06} floatIntensity={0.18}>
      <group ref={groupRef} scale={scale} rotation={[0.18, -0.32, -0.06]}>
        <mesh rotation={[0.12, 0.24, -0.55]} position={[-0.24, -0.02, 0.08]}>
          <torusKnotGeometry args={[0.82, 0.16, 220, 28, 2, 3]} />
          {orangeMaterial}
        </mesh>
        <mesh rotation={[Math.PI / 2, 0.1, -0.54]} position={[-0.52, -0.14, 0.12]}>
          <torusGeometry args={[0.66, 0.15, 28, 128]} />
          {orangeMaterial}
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0.08]} position={[0.55, 0.12, -0.06]}>
          <cylinderGeometry args={[0.31, 0.35, 1.08, 48]} />
          {orangeMaterial}
        </mesh>
        <mesh position={[0.56, 0.63, -0.06]}>
          <sphereGeometry args={[0.33, 48, 48]} />
          {orangeMaterial}
        </mesh>
        <mesh position={[0.55, -0.42, -0.06]}>
          <sphereGeometry args={[0.3, 48, 48]} />
          {orangeMaterial}
        </mesh>
        <mesh rotation={[0.3, -0.5, 0.22]} position={[-0.14, -0.04, 0.2]}>
          <capsuleGeometry args={[0.17, 0.72, 18, 42]} />
          {orangeMaterial}
        </mesh>
        <mesh rotation={[0.4, 0.22, -0.8]} position={[0.06, 0.34, 0.25]}>
          <capsuleGeometry args={[0.14, 0.64, 18, 42]} />
          <meshPhysicalMaterial color="#ff8a22" roughness={0.14} clearcoat={1} clearcoatRoughness={0.06} />
        </mesh>
        <mesh rotation={[-0.4, -0.12, 0.72]} position={[-0.28, -0.38, 0.28]}>
          <capsuleGeometry args={[0.13, 0.6, 18, 42]} />
          <meshPhysicalMaterial color="#f2410a" roughness={0.13} clearcoat={1} clearcoatRoughness={0.05} />
        </mesh>
        <mesh position={[0.22, 0.12, 0.45]}>
          <sphereGeometry args={[0.18, 32, 32]} />
          <meshPhysicalMaterial color="#ffffff" roughness={0.08} clearcoat={1} clearcoatRoughness={0.02} />
        </mesh>
      </group>
    </Float>
  );
}

export default function ProductScene({ compact = false, followPointer = true }: { compact?: boolean; followPointer?: boolean }) {
  const [isNarrow, setIsNarrow] = useState(false);
  const renderCompact = compact || isNarrow;

  useEffect(() => {
    const media = window.matchMedia("(max-width: 760px)");
    const update = () => setIsNarrow(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0.35, renderCompact ? 4.9 : 4.2], fov: renderCompact ? 44 : 42 }}
      dpr={[1, 1.7]}
      gl={{ alpha: true, antialias: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={1.2} />
      <directionalLight position={[4, 4, 3]} intensity={2.2} />
      <pointLight position={[-3, -2, 4]} intensity={1.3} color="#f97316" />
      <OrangeTangleToy compact={renderCompact} followPointer={followPointer} />
      <Environment preset="city" />
      <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.75} />
    </Canvas>
  );
}
