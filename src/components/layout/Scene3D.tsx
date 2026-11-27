"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

type ScrollMotion = {
  progress: number;
  target: number;
  velocity: number;
};

// Module-level mutable state to track scroll updates across frames
// without violating React Compiler rules regarding props immutability.
const globalScrollMotion: ScrollMotion = {
  progress: 0,
  target: 0,
  velocity: 0,
};

function GlassRibbon({
  color,
  depth,
  scale,
  speed,
  amplitude,
  radius,
  index,
}: {
  color: string;
  depth: number;
  scale: number;
  speed: number;
  amplitude: number;
  radius: number;
  index: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const timeRef = useRef(0);

  // 🌊 DYNAMIC LIQUID THICKNESS GEOMETRY
  // Caches pristine baseline vectors once using useMemo to eliminate performance layout leaks
  const { geometry, originalPositions } = useMemo(() => {
    const points: THREE.Vector3[] = [];

    for (let i = -35; i <= 35; i++) {
      const x = i * 0.75;
      const y =
        Math.sin(i * 0.22) * amplitude +
        Math.sin(i * 0.08) * amplitude * 1.6 +
        Math.cos(i * 0.05) * amplitude * 0.8;

      points.push(new THREE.Vector3(x, y, 0));
    }

    const curve = new THREE.CatmullRomCurve3(points);
    const geo = new THREE.TubeGeometry(curve, 80, radius, 8, false);
    const origArr = geo.attributes.position.array.slice() as Float32Array;

    return { geometry: geo, originalPositions: origArr };
  }, [amplitude, radius]);

  // Keep a ref to the active geometry to satisfy React Compiler's mutability rules inside useFrame
  const activeGeometryRef = useRef<THREE.TubeGeometry | null>(null);
  useEffect(() => {
    activeGeometryRef.current = geometry;
  }, [geometry]);

  useFrame(({ pointer }, delta) => {
    if (!meshRef.current) return;

    // Fluid clock updates decoupled from local execution frame drops
    const dt = Math.min(delta, 0.08);
    timeRef.current += dt * speed;

    const motion = globalScrollMotion;
    const previousProgress = motion.progress;
    motion.progress = THREE.MathUtils.damp(motion.progress, motion.target, 5.5, dt);
    motion.velocity = (motion.progress - previousProgress) / Math.max(dt, 0.0001);

    const easedScroll = motion.progress * motion.progress * (3 - 2 * motion.progress);
    const scrollOffset = easedScroll - 0.5;
    const scrollLift = scrollOffset * 1.15;
    const scrollTwist = scrollOffset * 0.15;
    const scrollPulse = motion.velocity * 0.025;

    // Elastic momentum damping for smooth parallax reactions to the cursor
    const targetZ = Math.sin(timeRef.current) * 0.05 + pointer.x * 0.08 + scrollTwist;
    const targetY = Math.sin(timeRef.current * 0.8) * 0.12 + scrollLift + scrollPulse;
    const targetX = Math.sin(timeRef.current * 0.35 + index * 0.6 + easedScroll * 4.0) * 0.22 + scrollOffset * 0.35;

    meshRef.current.rotation.z = THREE.MathUtils.damp(meshRef.current.rotation.z, targetZ, 4.4, dt);
    meshRef.current.rotation.x = THREE.MathUtils.damp(meshRef.current.rotation.x, pointer.y * 0.03 + scrollOffset * 0.12, 4.0, dt);
    meshRef.current.rotation.y = THREE.MathUtils.damp(meshRef.current.rotation.y, scrollOffset * 0.2, 4.0, dt);
    meshRef.current.position.x = THREE.MathUtils.damp(meshRef.current.position.x, targetX, 4.8, dt);
    meshRef.current.position.y = THREE.MathUtils.damp(meshRef.current.position.y, targetY, 4.8, dt);

    const activeGeom = activeGeometryRef.current;
    if (!activeGeom) return;
    const positions = activeGeom.attributes.position;

    // 💧 MOLTEN SURFACE BULGE CALCULATIONS
    // Mutates vertex scales dynamically to create heavy flowing fluid patterns
    for (let i = 0; i < positions.count; i++) {
      const idx = i * 3;
      const origX = originalPositions[idx];
      const origY = originalPositions[idx + 1];
      const origZ = originalPositions[idx + 2];

      // A rolling wave pattern running across the X axis length over time
      const pulse = Math.sin(origX * 0.4 - timeRef.current * 2.0 + easedScroll * 5.0) * 0.15 + 1.0 + motion.velocity * 0.01;
      const ySkew = origX * 0.012;

      positions.setX(i, origX * pulse);
      positions.setY(i, origY * pulse + ySkew);
      positions.setZ(i, origZ * pulse);
    }

    positions.needsUpdate = true;
    activeGeom.computeVertexNormals();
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
        transparent={true}
        opacity={0.65}
        roughness={0.08}
        metalness={0.1}
        clearcoat={0.8}
        clearcoatRoughness={0.1}
        reflectivity={0.8}
        envMapIntensity={1.0}
      />
    </mesh>
  );
}

function SceneContent() {
  useEffect(() => {
    const updateScroll = () => {
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const target = documentHeight > 0 ? window.scrollY / documentHeight : 0;

      globalScrollMotion.target = THREE.MathUtils.clamp(target, 0, 1);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  return (
    <group position={[-0.35, -0.25, -2]} scale={1.5}>
      <GlassRibbon color="#fff5f5" depth={0} scale={1} speed={0.35} amplitude={0.35} radius={0.38} index={0} />
      <GlassRibbon color="#cdcdcd" depth={-1.8} scale={1.12} speed={0.28} amplitude={0.55} radius={0.32} index={1} />
      <GlassRibbon color="#ffffff" depth={-3.6} scale={1.28} speed={0.22} amplitude={0.75} radius={0.26} index={2} />
    </group>
  );
}

export function Scene3D() {
  return (
    <div className="fixed inset-0 z-10 pointer-events-none w-full h-full">
      <Canvas 
        camera={{ position: [0, 0, 10], fov: 42 }} 
        dpr={[1, 2]}
        gl={{ alpha: false, antialias: true }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (event) => {
            event.preventDefault();
          });
        }}
      >
        {/* CRITICAL FOR TRANSMISSION: Provides an interior background layer inside the canvas for glass shaders to warp */}
        <color attach="background" args={["#ffffff"]} />
        
        <Suspense fallback={null}>
          {/* Softbox lighting environment layout maps pristine light sheets naturally */}
          <Environment preset="studio" />

          <ambientLight intensity={1.6} />
          <directionalLight position={[10, 20, 10]} intensity={2.5} color="#fffdfd" />
          <directionalLight position={[-10, -10, 5]} intensity={0.5} color="#ffffff" />

          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
}