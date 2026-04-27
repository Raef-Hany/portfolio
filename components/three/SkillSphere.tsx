"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Text } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotionPreference } from "@/components/ReducedMotionProvider";

function fibonacciSphere(n: number, radius: number) {
  const pts: [number, number, number][] = [];
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / Math.max(1, n - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = phi * i;
    pts.push([Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius]);
  }
  return pts;
}

function SkillCloud({ tags }: { tags: string[] }) {
  const groupRef = useRef<THREE.Group>(null);
  const positions = useMemo(() => fibonacciSphere(tags.length, 2.4), [tags.length]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.12;
    groupRef.current.rotation.x += delta * 0.02;
  });

  return (
    <Float speed={1.1} rotationIntensity={0.35} floatIntensity={0.9}>
      <group ref={groupRef}>
        <mesh>
          <sphereGeometry args={[2.4, 18, 14]} />
          <meshBasicMaterial color="#EA580B" wireframe transparent opacity={0.22} />
        </mesh>
        {tags.map((tag, i) => {
          const [x, y, z] = positions[i];
          const accent = i % 5 === 0;
          return (
            <Text
              key={tag + i}
              position={[x, y, z]}
              fontSize={accent ? 0.26 : 0.2}
              color={accent ? "#F59E0B" : "#FFEDD5"}
              anchorX="center"
              anchorY="middle"
              outlineWidth={0.018}
              outlineColor="#050816"
              maxWidth={2}
            >
              {tag}
            </Text>
          );
        })}
      </group>
    </Float>
  );
}

export function SkillSphere({ tags }: { tags: string[] }) {
  const reduced = useReducedMotionPreference();
  return (
    <div className="h-[380px] w-full md:h-[440px]">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 38 }}
        dpr={[1, 1.5]}
        frameloop={reduced ? "never" : "always"}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[4, 4, 4]} intensity={0.75} color="#FFEDD5" />
        <pointLight position={[-3, 2, 4]} intensity={1.2} color="#EA580B" />
        <Suspense fallback={null}>
          <SkillCloud tags={tags} />
          <OrbitControls enablePan={false} enableZoom={false} autoRotate={!reduced} autoRotateSpeed={0.55} />
        </Suspense>
      </Canvas>
    </div>
  );
}
