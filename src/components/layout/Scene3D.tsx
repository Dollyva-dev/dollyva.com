"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

function GlassRibbon({
  color,
  depth,
  scale,
  speed,
  amplitude,
  radius,
}: {
  color: string;
  depth: number;
  scale: number;
  speed: number;
  amplitude: number;
  radius: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    const points: THREE.Vector3[] = [];

    for (let i = -30; i <= 30; i++) {
      const x = i * 0.7;

      const y =
        Math.sin(i * 0.22) * amplitude +
        Math.sin(i * 0.08) * amplitude * 1.6 +
        Math.cos(i * 0.05) * amplitude * 0.8;

      points.push(new THREE.Vector3(x, y, 0));
    }

    const curve = new THREE.CatmullRomCurve3(points);

    return new THREE.TubeGeometry(curve, 700, radius, 48, false);
  }, [amplitude, radius]);

  useFrame(({ clock, mouse }) => {
    if (!meshRef.current) return;

    const t = clock.getElapsedTime();

    const targetZ =
      Math.sin(t * speed) * 0.03 + mouse.x * 0.05;

    const targetY =
      Math.sin(t * speed * 0.8) * 0.15;

    meshRef.current.rotation.z = THREE.MathUtils.lerp(
      meshRef.current.rotation.z,
      targetZ,
      0.04
    );

    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      mouse.y * 0.03,
      0.04
    );

    meshRef.current.position.y = THREE.MathUtils.lerp(
      meshRef.current.position.y,
      targetY,
      0.04
    );
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      position={[0, 0, depth]}
      scale={scale}
    >
      <meshPhysicalMaterial
        color={color}

        transmission={1}
        thickness={8}
        ior={1.45}

        envMapIntensity={6}

        roughness={0.01}
        metalness={0}
        clearcoat={1}
        clearcoatRoughness={0.01}
        reflectivity={1}

        attenuationColor={new THREE.Color("#ffffff")}
        attenuationDistance={1.2}

        transparent
        opacity={0.98}
      />
    </mesh>
  );
}

function SceneContent() {
  return (
    <group position={[0, 0, -2]} scale={1.6}>
      <GlassRibbon
        color="#ffffff"
        depth={0}
        scale={1}
        speed={0.28}
        amplitude={0.35}
        radius={0.44}
      />

      <GlassRibbon
        color="#fbfaf8"
        depth={-1.5}
        scale={1.1}
        speed={0.22}
        amplitude={0.55}
        radius={0.38}
      />

      <GlassRibbon
        color="#f7f5f2"
        depth={-3}
        scale={1.25}
        speed={0.18}
        amplitude={0.75}
        radius={0.34}
      />
    </group>
  );
}

export function Scene3D() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }} dpr={[1, 2]}>
        
        {/* 🔥 THIS IS WHAT WAS MISSING BEFORE */}
        <Environment preset="studio" />

        {/* better lighting contrast */}
        <ambientLight intensity={0.9} />
        <directionalLight position={[5, 6, 5]} intensity={3.2} />
        <directionalLight position={[-5, -3, 3]} intensity={1.0} />

        <SceneContent />
      </Canvas>
    </div>
  );
}