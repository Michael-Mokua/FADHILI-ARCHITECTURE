"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Float } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";

function VillaPart({ position, color, args, label, isExploded }: any) {
    const meshRef = useRef<THREE.Mesh>(null);
    const targetY = isExploded ? position[1] * 3 : position[1];

    useFrame(() => {
        if (meshRef.current) {
            meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY, 0.1);
        }
    });

    return (
        <mesh ref={meshRef} position={[position[0], position[1], position[2]]}>
            <boxGeometry args={args} />
            <meshStandardMaterial color={color} transparent opacity={0.8} roughness={0.2} />
        </mesh>
    );
}

export function ExplodedVilla() {
    const [isExploded, setIsExploded] = useState(false);

    return (
        <div className="w-full h-full relative cursor-pointer" onClick={() => setIsExploded(!isExploded)}>
            <div className="absolute bottom-4 right-4 z-10 pointer-events-none">
                <p className="text-[10px] uppercase tracking-[0.3em] text-architectural-gray animate-pulse">
                    Click to {isExploded ? "Assemble" : "Explode"}
                </p>
            </div>

            <Canvas>
                <PerspectiveCamera makeDefault position={[5, 5, 5]} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} />

                <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                    <group>
                        {/* Step 1: Foundation */}
                        <VillaPart position={[0, 0, 0]} color="#808080" args={[4, 0.2, 4]} label="Foundation" isExploded={isExploded} />
                        {/* Step 2: Ground Floor */}
                        <VillaPart position={[0, 0.6, 0]} color="#ffffff" args={[3.8, 1, 3.8]} label="Ground Floor" isExploded={isExploded} />
                        {/* Step 3: First Floor */}
                        <VillaPart position={[0, 1.7, 0]} color="#ffffff" args={[3.8, 1, 3.8]} label="First Floor" isExploded={isExploded} />
                        {/* Step 4: Roof */}
                        <VillaPart position={[0, 2.6, 0]} color="#A9A9A9" args={[4.2, 0.4, 4.2]} label="Roof Structure" isExploded={isExploded} />
                    </group>
                </Float>

                <OrbitControls enableZoom={false} />
            </Canvas>
        </div>
    );
}
