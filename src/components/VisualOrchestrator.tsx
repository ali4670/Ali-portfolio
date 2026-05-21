"use client";
import { useEffect, useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { ReactLenis } from "lenis/react";
import { EffectComposer, Bloom, Noise, ChromaticAberration, Vignette } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useStore } from "@/lib/store";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

export function VisualOrchestrator({ children }: { children: React.ReactNode }) {
  const setMouse = useStore((state) => state.setMouse);
  const updateLerpMouse = useStore((state) => state.updateLerpMouse);
  const setScroll = useStore((state) => state.setScroll);

  const lastMouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const vx = e.clientX - lastMouse.current.x;
      const vy = e.clientY - lastMouse.current.y;
      
      setMouse({ x: e.clientX, y: e.clientY });
      
      // Expose to CSS for floating elements
      document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
      document.documentElement.style.setProperty("--mouse-v-x", `${vx}`);
      document.documentElement.style.setProperty("--mouse-v-y", `${vy}`);
      
      lastMouse.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [setMouse]);

  useEffect(() => {
    let rafId: number;
    const loop = () => {
      updateLerpMouse();
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [updateLerpMouse]);

  return (
    <ReactLenis
      root
      options={{ 
        lerp: 0.08, 
        duration: 1.2, 
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
        infinite: false,
      }}
      onScroll={(e: any) => {
        setScroll({ y: e.scroll, velocity: e.velocity });
        ScrollTrigger.update();
      }}
    >
      <div className="relative min-h-screen selection:bg-accent selection:text-accent-foreground">
        {/* Canvas temporarily disabled for debugging */}
        <div className="relative z-10">{children}</div>
      </div>
    </ReactLenis>
  );
}

function Effects() {
  return (
    <EffectComposer enableNormalPass={false}>
      <Bloom 
        luminanceThreshold={0.2} 
        mipmapBlur 
        intensity={0.5} 
        radius={0.4}
      />
      <Noise opacity={0.05} blendFunction={BlendFunction.OVERLAY} />
      <ChromaticAberration 
        offset={new THREE.Vector2(0.001, 0.001)} 
        blendFunction={BlendFunction.NORMAL} 
      />
      <Vignette eskil={false} offset={0.1} darkness={1.1} />
    </EffectComposer>
  );
}

function Room() {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const { lerpX, lerpY } = useStore((state) => state.mouse);
  const { y: scrollY, velocity: scrollV } = useStore((state) => state.scroll);

  useFrame((state) => {
    if (groupRef.current) {
      // Act-based Scene Morphing
      const act1 = Math.min(Math.max(scrollY / 1000, 0), 1);
      const act2 = Math.min(Math.max((scrollY - 1000) / 2000, 0), 1);
      
      // Camera Storytelling
      state.camera.position.z = 5 - act1 * 2 + act2 * 3;
      state.camera.position.y = act1 * 2 - act2 * 1;
      state.camera.rotation.z = (scrollV * 0.0005) + (act2 * 0.1);
      
      // Scene Parallax & Depth
      groupRef.current.position.z = -2 + act1 * 5;
      groupRef.current.rotation.y = (lerpX - window.innerWidth / 2) * 0.0001;
      
      // Morph Geometry in Act 2
      if (meshRef.current) {
        meshRef.current.scale.setScalar(1 + act2 * 0.5 + Math.abs(scrollV * 0.01));
        meshRef.current.rotation.y += 0.01 + Math.abs(scrollV * 0.02);
      }
    }
  });

  return (
    <group ref={groupRef}>
      {/* Infinite Grid with Depth */}
      <mesh position={[0, -5, -10]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial color="#010101" />
        <gridHelper args={[200, 80, "#111", "#050505"]} rotation={[Math.PI / 2, 0, 0]} />
      </mesh>

      {/* Central Monolith - The "Core" */}
      <mesh ref={meshRef as any} position={[0, 2, -8]}>
        <octahedronGeometry args={[4, 0]} />
        <meshStandardMaterial 
          color="oklch(0.7 0.2 190)" 
          wireframe 
          transparent 
          opacity={0.15}
          emissive="oklch(0.7 0.2 190)"
          emissiveIntensity={0.5}
        />
      </mesh>
      
      <SceneLights scrollY={scrollY} scrollV={scrollV} />
    </group>
  );
}

function SceneLights({ scrollY, scrollV }: { scrollY: number; scrollV: number }) {
  const lightRef = useRef<THREE.PointLight>(null);
  const accentRef = useRef<THREE.SpotLight>(null);
  
  useFrame(() => {
    const act2 = Math.min(Math.max((scrollY - 1000) / 2000, 0), 1);
    
    if (lightRef.current) {
      lightRef.current.intensity = 2 + Math.abs(scrollV * 0.05);
      lightRef.current.position.y = 5 - act2 * 10;
    }
    
    if (accentRef.current) {
      accentRef.current.intensity = 5 + act2 * 10;
      accentRef.current.color.setHSL(0.5 + act2 * 0.2, 0.8, 0.5);
    }
  });

  return (
    <>
      <ambientLight intensity={0.1} />
      <pointLight ref={lightRef} position={[5, 5, 5]} intensity={2} color="#fff" />
      <spotLight 
        ref={accentRef} 
        position={[-10, 20, 10]} 
        angle={0.15} 
        penumbra={1} 
        intensity={5} 
        color="#0ea5e9" 
        castShadow 
      />
    </>
  );
}

function SceneContent() {
  const isShattered = useStore((state) => state.isShattered);

  return (
    <>
      <Room />
      {isShattered && <Fragments />}
    </>
  );
}

function Fragments() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const count = 100;
  const dummy = new THREE.Object3D();
  const { x, y } = useStore((state) => state.shatterPosition);

  const worldX = (x - window.innerWidth / 2) * 0.01;
  const worldY = -(y - window.innerHeight / 2) * 0.01;

  const particles = useRef(
    Array.from({ length: count }, () => ({
      pos: [worldX, worldY, -2] as [number, number, number],
      velocity: [
        (Math.random() - 0.5) * 0.2,
        (Math.random() - 0.5) * 0.2,
        (Math.random() - 0.5) * 0.2,
      ] as [number, number, number],
      rotation: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI] as [number, number, number],
    })),
  );

  useFrame(() => {
    particles.current.forEach((p, i) => {
      p.pos[0] += p.velocity[0];
      p.pos[1] += p.velocity[1];
      p.pos[2] += p.velocity[2];
      p.velocity[1] -= 0.001;

      dummy.position.set(p.pos[0], p.pos[1], p.pos[2]);
      dummy.rotation.set(p.rotation[0], p.rotation[1], p.rotation[2]);
      dummy.scale.setScalar(0.1);
      dummy.updateMatrix();
      meshRef.current?.setMatrixAt(i, dummy.matrix);
    });
    if (meshRef.current) meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="oklch(0.75 0.18 45)" wireframe />
    </instancedMesh>
  );
}


