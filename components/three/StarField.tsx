"use client";

import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload } from "@react-three/drei";
import * as random from "maath/random";
import * as THREE from "three";
import { useReducedMotionPreference } from "@/components/ReducedMotionProvider";

function Stars() {
  const ref = useRef<THREE.Points>(null);
  const [sphere] = useState(() => random.inSphere(new Float32Array(5001), { radius: 1.2 }) as Float32Array);

  useFrame((_state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color="#EA580B"
          size={0.0021}
          sizeAttenuation
          depthWrite={false}
          opacity={0.85}
        />
      </Points>
      <Points positions={sphere} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color="#F59E0B"
          size={0.0012}
          sizeAttenuation
          depthWrite={false}
          opacity={0.5}
        />
      </Points>
    </group>
  );
}

export function StarField() {
  const reduced = useReducedMotionPreference();
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 h-full w-full bg-primary">
      <Canvas
        camera={{ position: [0, 0, 1] }}
        dpr={[1, 1.5]}
        frameloop={reduced ? "never" : "always"}
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <Stars />
          <Preload all />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(234,88,11,0.10),transparent_42%),radial-gradient(ellipse_at_bottom_left,rgba(245,158,11,0.06),transparent_45%),linear-gradient(180deg,rgba(5,8,22,0.2),#050816_88%)]" />
    </div>
  );
}
