"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

function StairStep({ rotation, position }: { rotation: number; position: [number, number, number] }) {
    return (
        <mesh position={position} rotation={[0, rotation, 0]}>
            <boxGeometry args={[1.5, 0.1, 0.5]} />
            <meshStandardMaterial color="#808080" roughness={0.3} metalness={0.8} />
        </mesh>
    );
}

function HelicalStructure() {
    const groupRef = useRef<THREE.Group>(null);
    const steps = 20;

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += 0.005;
        }
    });

    return (
        <group ref={groupRef}>
            {Array.from({ length: steps }).map((_, i) => (
                <StairStep
                    key={i}
                    rotation={i * (Math.PI / 10)}
                    position={[
                        Math.cos(i * 0.3) * 0.5,
                        i * 0.2 - 2,
                        Math.sin(i * 0.3) * 0.5
                    ]}
                />
            ))}
            {/* Central Pillar */}
            <mesh position={[0, 0, 0]}>
                <cylinderGeometry args={[0.1, 0.1, 5]} />
                <meshStandardMaterial color="#A9A9A9" />
            </mesh>
        </group>
    );
}

export function HelicalStairScene() {
    return (
        <div className="w-full h-[400px] cursor-grab active:cursor-grabbing">
            <Canvas shadows>
                <PerspectiveCamera makeDefault position={[5, 5, 5]} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} castShadow />
                <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
                <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
                    <HelicalStructure />
                </Float>
                <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
            </Canvas>
        </div>
    );
}
