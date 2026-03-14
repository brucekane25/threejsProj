"use client";

import { OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { SpotLight } from "three";

function Box() {
    const meshRef = useRef<any>();
    useFrame(() => {
      meshRef.current.rotation.x += 0.01
      meshRef.current.rotation.y += 0.01

    }
    )
    return (
    <mesh ref={meshRef}>
      <torusGeometry args={[10]}/>
      <meshStandardMaterial color="grey"/>
    </mesh>
  );
}

export default function Scene() {
  return (
    <Canvas className="h-screen w-screen">
      <ambientLight />
      <directionalLight position={[3,3,0]}/>
      <Box />
      <OrbitControls />
    </Canvas>
  );
}
