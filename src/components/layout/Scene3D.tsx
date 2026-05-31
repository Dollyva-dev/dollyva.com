"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Float, Environment } from "@react-three/drei";
import { useRef, useEffect, useState } from "react";
import * as THREE from "three";

function MinimalShape() {
  const meshRef = useRef<THREE.Mesh>(null);
  const targetMouse = useRef(new THREE.Vector2(0, 0));
  const currentPosition = useRef(new THREE.Vector2(0, 0));

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Map mouse to -1 to 1 space
      targetMouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      // Smoothly interpolate position towards the mouse
      currentPosition.current.lerp(targetMouse.current, 0.02);
      
      // Move the shape slightly based on mouse, but keep it mostly centered
      meshRef.current.position.x = currentPosition.current.x * 2;
      meshRef.current.position.y = currentPosition.current.y * 1;
      
      // Add a subtle rotation based on mouse position
      meshRef.current.rotation.x = currentPosition.current.y * 0.5;
      meshRef.current.rotation.y = currentPosition.current.x * 0.5;
    }
  });

  return (
    <Float 
      speed={2} // Animation speed
      rotationIntensity={0.5} // XYZ rotation intensity
      floatIntensity={1} // Up/down float intensity
    >
      <mesh ref={meshRef}>
        {/* A simple, elegant sphere that gets distorted */}
        <sphereGeometry args={[1.5, 64, 64]} />
        <MeshDistortMaterial 
          color="#f4f4f5" // zinc-100 to match the clean aesthetic perfectly
          envMapIntensity={1}
          clearcoat={1}
          clearcoatRoughness={0.1}
          metalness={0.1}
          roughness={0.4}
          distort={0.3} // Subtle organic distortion
          speed={1.5}   // Speed of the distortion
        />
      </mesh>
    </Float>
  );
}

export function Scene3D() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none opacity-60">
      <Canvas 
        camera={{ position: [0, 0, 5], fov: 45 }} 
        dpr={[1, 2]}
      >
        {/* Soft, elegant lighting */}
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#ffffff" />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#e4e4e7" />
        
        {/* Adds realistic reflections to make the material look premium */}
        <Environment preset="city" />
        
        <MinimalShape />
      </Canvas>
    </div>
  );
}
