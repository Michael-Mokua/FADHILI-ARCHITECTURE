"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, SoftShadows, ContactShadows, Sky } from "@react-three/drei";
import * as THREE from "three";

function ArchitecturalMass() {
    return (
        <group>
            {/* Main Building Block */}
            <mesh castShadow receiveShadow position={[0, 1.5, 0]}>
                <boxGeometry args={[3, 3, 3]} />
                <meshStandardMaterial color="#ffffff" roughness={0.1} />
            </mesh>
            {/* Overhang */}
            <mesh castShadow receiveShadow position={[0, 3.1, 1]}>
                <boxGeometry args={[4, 0.2, 5]} />
                <meshStandardMaterial color="#808080" />
            </mesh>
            {/* Ground Plane */}
            <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
                <planeGeometry args={[20, 20]} />
                <meshStandardMaterial color="#f0f0f0" />
            </mesh>
        </group>
    );
}

export function LightingSimulator() {
    const [time, setTime] = useState(0.5); // 0 to 1 (Day to Night)

    // Calculate sun position based on time
    const sunPos: [number, number, number] = [
        Math.cos(time * Math.PI) * 10,
        Math.sin(time * Math.PI) * 10,
        -5
    ];

    return (
        <div className="w-full h-full relative group">
            <div className="absolute top-4 left-4 z-10 space-y-2 pointer-events-auto">
                <label className="text-[10px] uppercase tracking-widest text-architectural-gray font-bold block">
                    Time of Day
                </label>
                <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={time}
                    onChange={(e) => setTime(parseFloat(e.target.value))}
                    className="w-32 accent-architectural-blue"
                />
                <div className="text-[10px] text-architectural-gray uppercase">
                    {time < 0.3 ? "Sunrise" : time > 0.7 ? "Sunset" : "Midday"}
                </div>
            </div>

            <Canvas shadows>
                <PerspectiveCamera makeDefault position={[8, 8, 8]} />
                <Sky sunPosition={sunPos} />
                <ambientLight intensity={0.2} />
                <directionalLight
                    position={sunPos}
                    intensity={time > 0.1 && time < 0.9 ? 1.5 : 0.1}
                    castShadow
                    shadow-mapSize={[1024, 1024]}
                />
                <SoftShadows size={25} samples={10} focus={0.5} />
                <ArchitecturalMass />
                <ContactShadows resolution={1024} scale={20} blur={2} opacity={0.5} far={10} />
                <OrbitControls enableZoom={false} autoRotate={false} />
            </Canvas>
        </div>
    );
}
