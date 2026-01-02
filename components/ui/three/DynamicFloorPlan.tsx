"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Text } from "@react-three/drei";
import { useState } from "react";

function Room({ position, args, color, label }: any) {
    const [hovered, setHovered] = useState(false);

    return (
        <group
            position={position}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
        >
            <mesh castShadow receiveShadow position={[0, hovered ? 1 : 0.5, 0]}>
                <boxGeometry args={args} />
                <meshStandardMaterial color={color} transparent opacity={0.6} roughness={0.5} />
            </mesh>
            {hovered && (
                <Text
                    position={[0, 2.5, 0]}
                    fontSize={0.2}
                    color="black"
                    anchorX="center"
                    anchorY="middle"
                >
                    {label}
                </Text>
            )}
        </group>
    );
}

export function DynamicFloorPlan() {
    return (
        <div className="w-full h-full relative group">
            <div className="absolute top-4 left-4 z-10 pointer-events-none">
                <p className="text-[10px] uppercase tracking-[0.3em] text-architectural-gray">
                    Hover rooms to inspect volume
                </p>
            </div>

            <Canvas shadows>
                <PerspectiveCamera makeDefault position={[5, 5, 5]} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} castShadow />

                <group position={[-1.5, 0, -1.5]}>
                    <Room position={[0, 0, 0]} args={[2, 1, 2]} color="#001F3F" label="Living Room" />
                    <Room position={[2.1, 0, 0]} args={[1.5, 1, 2]} color="#228B22" label="Kitchen" />
                    <Room position={[0, 0, 2.1]} args={[2, 1, 1.5]} color="#8B4513" label="Bedroom" />
                    <Room position={[2.1, 0, 2.1]} args={[1.2, 1, 1.2]} color="#808080" label="Bathroom" />
                </group>

                {/* Floor Plate */}
                <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
                    <planeGeometry args={[10, 10]} />
                    <meshStandardMaterial color="#f0f0f0" />
                </mesh>

                <OrbitControls enableZoom={false} />
            </Canvas>
        </div>
    );
}
