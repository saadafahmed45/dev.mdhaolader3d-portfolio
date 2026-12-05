"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * FloatingObject creates a floating abstract chrome metallic sphere
 * with orbiting geometric accent rings and gentle mouse-reactive rotation.
 */
export default function FloatingObject({ isMobile = false }) {
  const groupRef = useRef(null);
  const sphereRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const satelliteRef = useRef(null);

  // Target pointer coordinates for smooth lerping
  const targetRotation = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    // Gentle continuous floating motion
    const elapsedTime = state.clock.getElapsedTime();

    if (groupRef.current) {
      // Natural bobbing on the Y-axis
      groupRef.current.position.y = Math.sin(elapsedTime * 0.8) * 0.12;

      // Mouse-reactive parallax interpolation
      const pointerX = state.pointer.x * 0.4;
      const pointerY = state.pointer.y * 0.4;

      targetRotation.current.x = THREE.MathUtils.lerp(
        targetRotation.current.x,
        pointerY,
        0.05
      );
      targetRotation.current.y = THREE.MathUtils.lerp(
        targetRotation.current.y,
        pointerX,
        0.05
      );

      groupRef.current.rotation.x = targetRotation.current.x;
      groupRef.current.rotation.y = targetRotation.current.y + elapsedTime * 0.1;
    }

    // Smooth counter-rotations for geometric rings
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = elapsedTime * 0.25;
      ring1Ref.current.rotation.y = elapsedTime * 0.15;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -elapsedTime * 0.2;
      ring2Ref.current.rotation.z = elapsedTime * 0.15;
    }

    if (satelliteRef.current) {
      const radius = 2.4;
      satelliteRef.current.position.x = Math.cos(elapsedTime * 0.6) * radius;
      satelliteRef.current.position.z = Math.sin(elapsedTime * 0.6) * radius;
      satelliteRef.current.position.y = Math.sin(elapsedTime * 1.2) * 0.5;
      satelliteRef.current.rotation.x += delta;
      satelliteRef.current.rotation.y += delta;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Central High-Finish Chrome Sphere */}
      <mesh ref={sphereRef} castShadow receiveShadow>
        <sphereGeometry args={[1.5, isMobile ? 32 : 64, isMobile ? 32 : 64]} />
        <meshStandardMaterial
          color="#d6d6d6"
          metalness={0.92}
          roughness={0.08}
          envMapIntensity={1.2}
        />
      </mesh>

      {/* Primary Tilted Orbital Ring */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[2.2, 0.018, 16, isMobile ? 64 : 100]} />
        <meshStandardMaterial
          color="#C7FF41"
          metalness={0.8}
          roughness={0.2}
          emissive="#C7FF41"
          emissiveIntensity={0.25}
        />
      </mesh>

      {/* Secondary Outer Fine Wireframe Ring */}
      <mesh ref={ring2Ref} rotation={[-Math.PI / 3, Math.PI / 6, 0]}>
        <torusGeometry args={[2.7, 0.01, 16, isMobile ? 48 : 80]} />
        <meshStandardMaterial
          color="#888888"
          metalness={0.95}
          roughness={0.1}
          wireframe={false}
        />
      </mesh>

      {/* Floating Geometric Satellite Element */}
      <mesh ref={satelliteRef}>
        <octahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial
          color="#C7FF41"
          metalness={0.9}
          roughness={0.15}
          emissive="#C7FF41"
          emissiveIntensity={0.3}
        />
      </mesh>
    </group>
  );
}
