"use client";

import { useEffect, useRef, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { EffectComposer, Bloom, DepthOfField } from "@react-three/postprocessing";

function QuantumTerrain() {
  const pointsRef = useRef<THREE.Points>(null);
  const dustRef = useRef<THREE.Points>(null);
  const mouse = useRef({ x: 0, y: 0 });

  // Track mouse coordinates for camera tilt
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Track prefers-reduced-motion
  const isReducedMotion = useRef(false);
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    isReducedMotion.current = mediaQuery.matches;
    const handleReducedMotion = (e: MediaQueryListEvent) => {
      isReducedMotion.current = e.matches;
    };
    mediaQuery.addEventListener("change", handleReducedMotion);
    return () => mediaQuery.removeEventListener("change", handleReducedMotion);
  }, []);

  // Create round glowing node texture
  const texture = useMemo(() => {
    if (typeof window === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
      gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(8, 8, 8, 0, Math.PI * 2);
      ctx.fill();
    }
    return new THREE.CanvasTexture(canvas);
  }, []);

  // 1. Grid Terrain coordinates & colors - Increased density to 120x120
  const gridWidth = 120;
  const gridHeight = 120;
  const terrainCount = gridWidth * gridHeight;

  const { terrainPositions, terrainColors } = useMemo(() => {
    const positions = new Float32Array(terrainCount * 3);
    const colors = new Float32Array(terrainCount * 3);

    const color1 = new THREE.Color("#09090b"); // Zinc 950 (Almost pure black)
    const color2 = new THREE.Color("#18181b"); // Zinc 900 (Very dark charcoal)
    const color3 = new THREE.Color("#27272a"); // Zinc 800 (Dark gray)

    let idx = 0;
    for (let x = 0; x < gridWidth; x++) {
      for (let z = 0; z < gridHeight; z++) {
        // Center the grid coordinates
        const posX = (x - gridWidth / 2) * 0.45; // Tighter spacing for high density
        const posZ = (z - gridHeight / 2) * 0.45;

        positions[idx * 3] = posX;
        positions[idx * 3 + 1] = 0; // Height will be computed dynamically in useFrame
        positions[idx * 3 + 2] = posZ;

        // Color blend based on radial distance from center
        const dist = Math.sqrt(posX * posX + posZ * posZ);
        const ratio = Math.min(1.0, dist / 20);
        
        let c = new THREE.Color();
        if (ratio < 0.4) {
          c.lerpColors(color1, color2, ratio * 2.5);
        } else {
          c.lerpColors(color2, color3, (ratio - 0.4) * 1.6);
        }

        colors[idx * 3] = c.r;
        colors[idx * 3 + 1] = c.g;
        colors[idx * 3 + 2] = c.b;

        idx++;
      }
    }
    return { terrainPositions: positions, terrainColors: colors };
  }, []);

  // 2. Floating Quantum Dust coordinates - Increased count to 2000
  const dustCount = 2000;
  const { dustPositions, dustColors } = useMemo(() => {
    const positions = new Float32Array(dustCount * 3);
    const colors = new Float32Array(dustCount * 3);

    const palette = [
      new THREE.Color("#09090b"),
      new THREE.Color("#18181b"),
      new THREE.Color("#27272a"),
    ];

    for (let i = 0; i < dustCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 50;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 50;

      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return { dustPositions: positions, dustColors: colors };
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const speed = isReducedMotion.current ? 0.08 : 0.45;

    // A. Animate Terrain Heights
    if (pointsRef.current) {
      const posAttr = pointsRef.current.geometry.attributes.position;
      const arr = posAttr.array as Float32Array;

      for (let i = 0; i < terrainCount; i++) {
        const x = arr[i * 3];
        const z = arr[i * 3 + 2];

        // Complex wave equations for rolling landscape
        const dist = Math.sqrt(x * x + z * z);
        const wave1 = Math.sin(x * 0.18 + time * speed) * Math.cos(z * 0.18 + time * speed * 0.8) * 3.5;
        const wave2 = Math.sin(dist * 0.15 - time * speed * 1.2) * 1.5;
        const wave3 = Math.cos(x * 0.05 - time * speed * 0.4) * 1.0;

        arr[i * 3 + 1] = wave1 + wave2 + wave3 - 4.0; // Center terrain below the camera
      }
      posAttr.needsUpdate = true;
    }

    // B. Animate Floating Dust
    if (dustRef.current) {
      const posAttr = dustRef.current.geometry.attributes.position;
      const arr = posAttr.array as Float32Array;
      const drift = isReducedMotion.current ? 0.0 : 0.015;

      for (let i = 0; i < dustCount; i++) {
        arr[i * 3 + 1] += Math.sin(time + i) * drift;
      }
      posAttr.needsUpdate = true;
      dustRef.current.rotation.y = time * 0.015;
    }

    // C. Interactive Camera Parallax & Orbit
    const targetX = mouse.current.x * 7;
    const targetY = mouse.current.y * 5 + 9; // Tilt looking down
    
    state.camera.position.x += (targetX - state.camera.position.x) * 0.04;
    state.camera.position.y += (targetY - state.camera.position.y) * 0.04;
    state.camera.lookAt(0, -2, 0);
  });

  return (
    <>
      {/* Terrain Nodes */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[terrainPositions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[terrainColors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.07}
          map={texture || undefined}
          vertexColors
          transparent
          opacity={0.95}
          depthWrite={false}
          sizeAttenuation={true}
        />
      </points>

      {/* Floating Dust */}
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[dustPositions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[dustColors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          map={texture || undefined}
          vertexColors
          transparent
          opacity={0.7}
          depthWrite={false}
          sizeAttenuation={true}
        />
      </points>
    </>
  );
}

export function Dark3DQuantumField() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  return (
    <div className="absolute inset-0 h-full w-full pointer-events-none z-0 bg-[#ffffff]">
      <Canvas
        camera={{ position: [0, 9, 22], fov: 50 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        {/* Extended white fog to prevent terrain from washing out too quickly */}
        <fog attach="fog" args={["#ffffff", 25, 75]} />
        <ambientLight intensity={1.5} />

        <QuantumTerrain />

        {/* Cinematic Postprocessing (Enabled on desktop only) */}
        {!isMobile && (
          <EffectComposer>
            <DepthOfField
              focusDistance={0.55}
              focalLength={0.035}
              bokehScale={2.0}
              height={480}
            />
            <Bloom
              luminanceThreshold={0.5}
              luminanceSmoothing={0.8}
              intensity={0.2}
              height={300}
            />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
