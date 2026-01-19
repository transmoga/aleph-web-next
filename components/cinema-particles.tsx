"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTheme } from "next-themes";
import * as THREE from "three";

// Mouse position tracker
function useMousePosition() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);
  
  return mouse;
}

// Scroll position tracker
function useScrollPosition() {
  const [scroll, setScroll] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollHeight > 0 ? window.scrollY / scrollHeight : 0;
      setScroll(progress);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  return scroll;
}

// Morphing particle system that responds to scroll and mouse
function MorphingParticles({ count = 3000, mouse, scroll, isDark }: { count?: number; mouse: { x: number; y: number }; scroll: number; isDark: boolean }) {
  const mesh = useRef<THREE.Points>(null);
  const targetPositions = useRef<Float32Array | null>(null);
  
  // Create multiple formations to morph between
  const formations = useMemo(() => {
    // Formation 1: Sphere
    const sphere = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      const radius = 4 + Math.random() * 0.5;
      sphere[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      sphere[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      sphere[i * 3 + 2] = radius * Math.cos(phi);
    }
    
    // Formation 2: Helix/DNA strand
    const helix = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const t = (i / count) * Math.PI * 8;
      const radius = 2 + Math.sin(t * 0.5) * 0.5;
      helix[i * 3] = Math.cos(t) * radius;
      helix[i * 3 + 1] = (i / count - 0.5) * 12;
      helix[i * 3 + 2] = Math.sin(t) * radius;
    }
    
    // Formation 3: Film frame / rectangle
    const frame = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const aspect = 16 / 9;
      const width = 8;
      const height = width / aspect;
      const onEdge = Math.random() > 0.7;
      
      if (onEdge) {
        const edge = Math.floor(Math.random() * 4);
        switch (edge) {
          case 0: // top
            frame[i * 3] = (Math.random() - 0.5) * width;
            frame[i * 3 + 1] = height / 2;
            break;
          case 1: // bottom
            frame[i * 3] = (Math.random() - 0.5) * width;
            frame[i * 3 + 1] = -height / 2;
            break;
          case 2: // left
            frame[i * 3] = -width / 2;
            frame[i * 3 + 1] = (Math.random() - 0.5) * height;
            break;
          case 3: // right
            frame[i * 3] = width / 2;
            frame[i * 3 + 1] = (Math.random() - 0.5) * height;
            break;
        }
      } else {
        frame[i * 3] = (Math.random() - 0.5) * width;
        frame[i * 3 + 1] = (Math.random() - 0.5) * height;
      }
      frame[i * 3 + 2] = (Math.random() - 0.5) * 0.5;
    }
    
    // Formation 4: Exploded/chaos
    const chaos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      chaos[i * 3] = (Math.random() - 0.5) * 25;
      chaos[i * 3 + 1] = (Math.random() - 0.5) * 25;
      chaos[i * 3 + 2] = (Math.random() - 0.5) * 25;
    }
    
    return [sphere, helix, frame, chaos];
  }, [count]);
  
  const initialPositions = useMemo(() => {
    return new Float32Array(formations[0]);
  }, [formations]);
  
  const scales = useMemo(() => {
    const s = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      s[i] = Math.random() * 0.5 + 0.5;
    }
    return s;
  }, [count]);

  useFrame((state) => {
    if (!mesh.current) return;
    const time = state.clock.getElapsedTime();
    
    // Determine which formation based on scroll
    const formationIndex = Math.min(Math.floor(scroll * formations.length), formations.length - 1);
    const nextFormationIndex = Math.min(formationIndex + 1, formations.length - 1);
    const localProgress = (scroll * formations.length) % 1;
    
    const currentFormation = formations[formationIndex];
    const nextFormation = formations[nextFormationIndex];
    
    const positions = mesh.current.geometry.attributes.position.array as Float32Array;
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      
      // Interpolate between formations
      const targetX = THREE.MathUtils.lerp(currentFormation[i3], nextFormation[i3], localProgress);
      const targetY = THREE.MathUtils.lerp(currentFormation[i3 + 1], nextFormation[i3 + 1], localProgress);
      const targetZ = THREE.MathUtils.lerp(currentFormation[i3 + 2], nextFormation[i3 + 2], localProgress);
      
      // Add wave motion
      const waveX = Math.sin(time * 0.5 + i * 0.01) * 0.1;
      const waveY = Math.cos(time * 0.3 + i * 0.02) * 0.1;
      const waveZ = Math.sin(time * 0.4 + i * 0.015) * 0.1;
      
      // Mouse influence - particles near mouse get displaced
      const dx = positions[i3] - mouse.x * 5;
      const dy = positions[i3 + 1] - mouse.y * 5;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const mouseInfluence = Math.max(0, 1 - dist / 3) * 0.8;
      const pushX = dx * mouseInfluence * 0.3;
      const pushY = dy * mouseInfluence * 0.3;
      
      // Smooth interpolation to target
      positions[i3] = THREE.MathUtils.lerp(positions[i3], targetX + waveX + pushX, 0.03);
      positions[i3 + 1] = THREE.MathUtils.lerp(positions[i3 + 1], targetY + waveY + pushY, 0.03);
      positions[i3 + 2] = THREE.MathUtils.lerp(positions[i3 + 2], targetZ + waveZ, 0.03);
    }
    
    mesh.current.geometry.attributes.position.needsUpdate = true;
    
    // Subtle rotation based on mouse
    mesh.current.rotation.y = THREE.MathUtils.lerp(mesh.current.rotation.y, mouse.x * 0.2 + time * 0.02, 0.05);
    mesh.current.rotation.x = THREE.MathUtils.lerp(mesh.current.rotation.x, mouse.y * 0.1, 0.05);
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={initialPositions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-scale"
          count={count}
          array={scales}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={isDark ? 0.025 : 0.04}
        color={isDark ? "#ffffff" : "#1a1410"}
        transparent
        opacity={isDark ? 0.6 : 0.9}
        sizeAttenuation
        depthWrite={false}
        blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </points>
  );
}

// Flowing light beams
function LightBeams({ scroll, isDark }: { scroll: number; isDark: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const beamCount = 8;
  
  const beamData = useMemo(() => {
    return Array.from({ length: beamCount }, (_, i) => ({
      angle: (i / beamCount) * Math.PI * 2,
      length: 15 + Math.random() * 10,
      speed: 0.2 + Math.random() * 0.3,
      offset: Math.random() * Math.PI * 2,
    }));
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();
    
    groupRef.current.rotation.z = time * 0.05;
    groupRef.current.children.forEach((child, i) => {
      const data = beamData[i];
      const mesh = child as THREE.Mesh;
      const material = mesh.material as THREE.MeshBasicMaterial;
      
      // Pulse opacity
      material.opacity = (Math.sin(time * data.speed + data.offset) * 0.5 + 0.5) * 0.08 * (1 - scroll * 0.5);
      
      // Scale based on scroll
      mesh.scale.y = 1 + scroll * 0.5;
    });
  });

  return (
    <group ref={groupRef} position={[0, 0, -5]}>
      {beamData.map((data, i) => (
        <mesh
          key={i}
          rotation={[0, 0, data.angle]}
          position={[Math.cos(data.angle) * 2, Math.sin(data.angle) * 2, 0]}
        >
          <planeGeometry args={[0.02, data.length]} />
          <meshBasicMaterial
            color={isDark ? "#ffffff" : "#5C4033"}
            transparent
            opacity={isDark ? 0.05 : 0.12}
            side={THREE.DoubleSide}
            blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
          />
        </mesh>
      ))}
    </group>
  );
}

// Cinematic grid floor
function CinematicGrid({ mouse, scroll, isDark }: { mouse: { x: number; y: number }; scroll: number; isDark: boolean }) {
  const mesh = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uScroll: { value: 0 },
    uIsDark: { value: isDark ? 1.0 : 0.0 },
  }), [isDark]);

  useFrame((state) => {
    if (!mesh.current || !materialRef.current) return;
    const time = state.clock.getElapsedTime();
    
    materialRef.current.uniforms.uTime.value = time;
    materialRef.current.uniforms.uMouse.value.set(mouse.x, mouse.y);
    materialRef.current.uniforms.uScroll.value = scroll;
    
    // Wave deformation
    const positions = mesh.current.geometry.attributes.position.array as Float32Array;
    const count = mesh.current.geometry.attributes.position.count;
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const x = positions[i3];
      const z = positions[i3 + 2];
      
      const wave = Math.sin(time * 0.5 + x * 0.2) * Math.cos(time * 0.3 + z * 0.2);
      const mouseWave = Math.exp(-((x - mouse.x * 10) ** 2 + (z - mouse.y * 10) ** 2) / 20) * 0.5;
      
      positions[i3 + 1] = (wave * 0.3 + mouseWave) * (1 - scroll * 0.8);
    }
    mesh.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <mesh ref={mesh} rotation={[-Math.PI / 2, 0, 0]} position={[0, -4, 0]}>
      <planeGeometry args={[40, 40, 60, 60]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={`
          varying vec2 vUv;
          varying float vElevation;
          
          void main() {
            vUv = uv;
            vElevation = position.z;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uTime;
          uniform vec2 uMouse;
          uniform float uScroll;
          uniform float uIsDark;
          varying vec2 vUv;
          varying float vElevation;
          
          void main() {
            // Create grid lines
            vec2 grid = abs(fract(vUv * 30.0 - 0.5) - 0.5) / fwidth(vUv * 30.0);
            float line = min(grid.x, grid.y);
            float gridPattern = 1.0 - min(line, 1.0);
            
            // Fade based on distance from center
            float dist = length(vUv - 0.5);
            float fade = 1.0 - smoothstep(0.0, 0.5, dist);
            
            // Add glow near elevation changes
            float glow = smoothstep(-0.1, 0.3, vElevation) * 0.5;
            
            float alpha = gridPattern * fade * 0.12 * (1.0 - uScroll * 0.7) + glow * 0.05;
            alpha *= uIsDark > 0.5 ? 1.0 : 1.4;
            
            vec3 color = uIsDark > 0.5 ? vec3(1.0) : vec3(0.24, 0.17, 0.12);
            gl_FragColor = vec4(color, alpha);
          }
        `}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

// Camera controller
function CameraController({ scroll }: { scroll: number }) {
  const { camera } = useThree();
  
  useFrame(() => {
    // Move camera based on scroll
    const targetZ = 10 - scroll * 3;
    const targetY = scroll * 2;
    
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.05);
    camera.lookAt(0, 0, 0);
  });
  
  return null;
}

// Main scene component
function Scene({ isDark }: { isDark: boolean }) {
  const mouse = useMousePosition();
  const scroll = useScrollPosition();
  
  return (
    <>
      <fog attach="fog" args={[isDark ? "#0a0a0a" : "#f5f3f0", 10, 35]} />
      <ambientLight intensity={isDark ? 0.1 : 0.4} />
      <pointLight position={[10, 10, 10]} intensity={isDark ? 0.3 : 0.25} />
      <pointLight position={[-10, -10, -10]} intensity={0.2} color={isDark ? "#4488ff" : "#a08060"} />
      
      <CameraController scroll={scroll} />
      <MorphingParticles count={2500} mouse={mouse} scroll={scroll} isDark={isDark} />
      <LightBeams scroll={scroll} isDark={isDark} />
      <CinematicGrid mouse={mouse} scroll={scroll} isDark={isDark} />
    </>
  );
}

export function CinemaParticles() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);
  
  // Default to dark, use resolvedTheme once mounted
  const isDark = !mounted || resolvedTheme !== "light";
  
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
        dpr={[1, 2]}
      >
        <Scene isDark={isDark} />
      </Canvas>
    </div>
  );
}
