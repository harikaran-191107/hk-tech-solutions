"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function RotatingIcosahedron() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.25;
      meshRef.current.rotation.y += delta * 0.35;
    }
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1.6, 1]} />
      <meshStandardMaterial
        color="#06b6d4"
        wireframe
        emissive="#2563eb"
        emissiveIntensity={0.6}
      />
    </mesh>
  );
}

export function Selective3DAccent() {
  return (
    <div className="w-full h-64 sm:h-72 rounded-2xl overflow-hidden bg-navy-900/60 border border-cyan-500/20 relative">
      <Canvas camera={{ position: [0, 0, 4.2], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1.2} color="#22d3ee" />
        <RotatingIcosahedron />
      </Canvas>
      <div className="absolute bottom-3 left-4 text-[11px] uppercase tracking-widest text-cyan-400/70 pointer-events-none">
        Interactive 3D Core
      </div>
    </div>
  );
}
