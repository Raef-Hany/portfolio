"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotionPreference } from "@/components/ReducedMotionProvider";

function GeometryCluster() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, state.pointer.x * 0.25, 0.05);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -0.1 + state.pointer.y * 0.1, 0.05);
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.08;
    groupRef.current.rotation.z += delta * 0.05;
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
        <mesh position={[0, 0, 0]}>
          <torusKnotGeometry args={[0.7, 0.18, 160, 24]} />
          <meshStandardMaterial color="#EA580B" emissive="#EA580B" emissiveIntensity={0.18} roughness={0.3} metalness={0.7} />
        </mesh>
      </Float>

      <Float speed={1.8} rotationIntensity={0.9} floatIntensity={1.6}>
        <mesh position={[1.6, 0.9, -0.4]}>
          <icosahedronGeometry args={[0.32, 0]} />
          <meshStandardMaterial color="#F59E0B" emissive="#F59E0B" emissiveIntensity={0.18} wireframe roughness={0.3} />
        </mesh>
      </Float>

      <Float speed={1.2} rotationIntensity={0.5} floatIntensity={0.9}>
        <mesh position={[-1.5, -0.5, 0.3]}>
          <octahedronGeometry args={[0.3, 0]} />
          <meshStandardMaterial color="#FDBA74" emissive="#EA580B" emissiveIntensity={0.12} roughness={0.4} metalness={0.5} />
        </mesh>
      </Float>

      <mesh rotation={[Math.PI / 2.6, 0, 0]} position={[0, 0, 0]}>
        <torusGeometry args={[1.4, 0.008, 12, 120]} />
        <meshBasicMaterial color="#EA580B" transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[Math.PI / 4, Math.PI / 5, 0]} position={[0, 0, 0]}>
        <torusGeometry args={[1.7, 0.006, 10, 120]} />
        <meshBasicMaterial color="#F59E0B" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

export function HeroOrbit() {
  const reduced = useReducedMotionPreference();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 640px)");
    setIsMobile(query.matches);
    const onChange = (event: MediaQueryListEvent) => setIsMobile(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-[55%] opacity-80 lg:block xl:w-[48%]">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 38, near: 0.1, far: 50 }}
        dpr={[1, 1.6]}
        frameloop={reduced ? "never" : "always"}
        gl={{ antialias: true, alpha: true }}
      >
        <fog attach="fog" args={["#050816", 6, 16]} />
        <ambientLight intensity={0.45} />
        <pointLight position={[4, 3, 4]} intensity={1.6} color="#EA580B" />
        <pointLight position={[-4, -2, 3]} intensity={0.9} color="#F59E0B" />
        <Suspense fallback={null}>
          <group scale={isMobile ? 0.7 : 1}>
            <GeometryCluster />
          </group>
          <Sparkles count={30} scale={[5, 4, 3]} size={1.8} speed={0.3} color="#F59E0B" />
        </Suspense>
      </Canvas>
    </div>
  );
}
