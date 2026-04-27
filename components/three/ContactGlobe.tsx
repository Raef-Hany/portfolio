"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useReducedMotionPreference } from "@/components/ReducedMotionProvider";

function Globe() {
  const wireRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (wireRef.current) {
      wireRef.current.rotation.y += delta * 0.14;
      wireRef.current.rotation.x += delta * 0.035;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.2;
    }
  });

  return (
    <group>
      <mesh ref={wireRef}>
        <sphereGeometry args={[2.3, 32, 32]} />
        <meshBasicMaterial color="#EA580B" wireframe transparent opacity={0.45} />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[3.05, 0.035, 16, 120]} />
        <meshBasicMaterial color="#F59E0B" transparent opacity={0.75} />
      </mesh>
      <mesh rotation={[Math.PI / 6, Math.PI / 4, 0]}>
        <torusGeometry args={[3.45, 0.018, 12, 100]} />
        <meshBasicMaterial color="#FDBA74" transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

export function ContactGlobe() {
  const reduced = useReducedMotionPreference();
  return (
    <div className="absolute inset-0 h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        dpr={[1, 1.5]}
        frameloop={reduced ? "never" : "always"}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.7} />
        <pointLight position={[4, 4, 4]} color="#EA580B" intensity={1.7} />
        <pointLight position={[-4, -2, 4]} color="#F59E0B" intensity={0.8} />
        <Suspense fallback={null}>
          <Globe />
        </Suspense>
      </Canvas>
    </div>
  );
}
