"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

type ScrollMotion = {
  progress: number;
  target: number;
  velocity: number;
};

function GlassRibbon({
  color,
  depth,
  scale,
  speed,
  amplitude,
  radius,
  scrollMotion,
  index,
}: {
  color: string;
  depth: number;
  scale: number;
  speed: number;
  amplitude: number;
  radius: number;
  scrollMotion: React.MutableRefObject<ScrollMotion>;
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
    const geo = new THREE.TubeGeometry(curve, 600, radius, 32, false);
    const origArr = geo.attributes.position.array.slice() as Float32Array;

    return { geometry: geo, originalPositions: origArr };
  }, [amplitude, radius]);

  useFrame(({ mouse }, delta) => {
    if (!meshRef.current) return;

    // Fluid clock updates decoupled from local execution frame drops
    const dt = Math.min(delta, 0.08);
    timeRef.current += dt * speed;

    const motion = scrollMotion.current;
    const previousProgress = motion.progress;
    motion.progress = THREE.MathUtils.damp(motion.progress, motion.target, 5.5, dt);
    motion.velocity = (motion.progress - previousProgress) / Math.max(dt, 0.0001);

    const easedScroll = motion.progress * motion.progress * (3 - 2 * motion.progress);
    const scrollOffset = easedScroll - 0.5;
    const scrollLift = scrollOffset * 1.15;
    const scrollTwist = scrollOffset * 0.15;
    const scrollPulse = motion.velocity * 0.025;

    // Elastic momentum damping for smooth parallax reactions to the cursor
    const targetZ = Math.sin(timeRef.current) * 0.05 + mouse.x * 0.08 + scrollTwist;
    const targetY = Math.sin(timeRef.current * 0.8) * 0.12 + scrollLift + scrollPulse;
    const targetX = Math.sin(timeRef.current * 0.35 + index * 0.6 + easedScroll * 4.0) * 0.22 + scrollOffset * 0.35;

    meshRef.current.rotation.z = THREE.MathUtils.damp(meshRef.current.rotation.z, targetZ, 4.4, dt);
    meshRef.current.rotation.x = THREE.MathUtils.damp(meshRef.current.rotation.x, mouse.y * 0.03 + scrollOffset * 0.12, 4.0, dt);
    meshRef.current.rotation.y = THREE.MathUtils.damp(meshRef.current.rotation.y, scrollOffset * 0.2, 4.0, dt);
    meshRef.current.position.x = THREE.MathUtils.damp(meshRef.current.position.x, targetX, 4.8, dt);
    meshRef.current.position.y = THREE.MathUtils.damp(meshRef.current.position.y, targetY, 4.8, dt);

    const positions = geometry.attributes.position;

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
    geometry.computeVertexNormals();
  });

  // Pure white light dispersion profiles ensure zero gray or blue discolorations
  const cachedAttenuationColor = useMemo(() => new THREE.Color("#ffffff"), []);

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      position={[0, 0, depth]}
      scale={scale}
    >
      <meshPhysicalMaterial
        color={color}
        
        // 💎 TRANSPARENT LIQUID CRYSTAL ENGINE
        transmission={0.92}           // Slightly reduced to minimize dark edge banding
        thickness={1.6}               // Lower depth reduces edge darkening
        ior={1.35}                    // Softer refraction to avoid harsh borders
        
        // ✨ HIGH-GLOSS SHEEN COATINGS
        envMapIntensity={0.9}         // Softer environment highlights reduce black rims
        roughness={0.04}              // Tiny roughness diffuses edge contrast
        metalness={0.0}               // Stripped completely to clear out dark reflections
        clearcoat={0.35}              // Lower clearcoat reduces harsh specular rims
        clearcoatRoughness={0.12}     
        reflectivity={0.4}            // Keeps reflections subtle
        specularIntensity={0.4}
        
        // 🔳 MOLECULAR FILTER DENSITY
        attenuationColor={cachedAttenuationColor}
        attenuationDistance={6.0}     // Longer distance reduces perceived edge darkening
      />
    </mesh>
  );
}

function SceneContent() {
  const scrollMotion = useRef<ScrollMotion>({ progress: 0, target: 0, velocity: 0 });

  useEffect(() => {
    const updateScroll = () => {
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const target = documentHeight > 0 ? window.scrollY / documentHeight : 0;

      scrollMotion.current.target = THREE.MathUtils.clamp(target, 0, 1);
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
      <GlassRibbon color="#cbcbcb" depth={0} scale={1} speed={0.35} amplitude={0.35} radius={0.38} scrollMotion={scrollMotion} index={0} />
      <GlassRibbon color="#cdcdcd" depth={-1.8} scale={1.12} speed={0.28} amplitude={0.55} radius={0.32} scrollMotion={scrollMotion} index={1} />
      <GlassRibbon color="#ffffff" depth={-3.6} scale={1.28} speed={0.22} amplitude={0.75} radius={0.26} scrollMotion={scrollMotion} index={2} />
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
    <div className="fixed inset-0 -z-10 pointer-events-none w-full h-full">
      <Canvas 
        camera={{ position: [0, 0, 10], fov: 42 }} 
        dpr={[1, 2]}
        gl={{ alpha: false, antialias: true }}
      >
        {/* CRITICAL FOR TRANSMISSION: Provides an interior background layer inside the canvas for glass shaders to warp */}
        <color attach="background" args={["#ffffff"]} />
        
        {/* Softbox lighting environment layout maps pristine light sheets naturally */}
        <Environment preset="studio" />

        <ambientLight intensity={1.6} />
        <directionalLight position={[10, 20, 10]} intensity={2.5} color="#fffdfd" />
        <directionalLight position={[-10, -10, 5]} intensity={0.5} color="#ffffff" />

        <SceneContent />
      </Canvas>
    </div>
  );
}