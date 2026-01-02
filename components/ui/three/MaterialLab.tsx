"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Backdrop, ContactShadows } from "@react-three/drei";

const materials = {
    Oak: { color: "#D2B48C", roughness: 0.6, metalness: 0 },
    Marble: { color: "#ffffff", roughness: 0.1, metalness: 0.2 },
    Concrete: { color: "#808080", roughness: 0.8, metalness: 0 },
    Walnut: { color: "#5D4037", roughness: 0.5, metalness: 0 }
};

export function MaterialLab() {
    const [activeMaterial, setActiveMaterial] = useState<keyof typeof materials>("Oak");

    return (
        <div className="w-full h-full relative">
            <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-2 pointer-events-auto">
                {Object.keys(materials).map((mat) => (
                    <button
                        key={mat}
                        onClick={() => setActiveMaterial(mat as keyof typeof materials)}
                        className={`px-3 py-1 text-[8px] uppercase tracking-tighter border transition-all ${activeMaterial === mat ? "bg-black text-white" : "bg-white/50 text-black border-black/10"
                            }`}
                    >
                        {mat}
                    </button>
                ))}
            </div>

            <Canvas shadows>
                <PerspectiveCamera makeDefault position={[4, 3, 4]} />
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} castShadow />

                <group position={[0, -1, 0]}>
                    <mesh castShadow receiveShadow>
                        <boxGeometry args={[2, 0.1, 2]} />
                        <meshStandardMaterial {...materials[activeMaterial]} />
                    </mesh>
                    <mesh castShadow receiveShadow position={[-0.95, 1, 0]}>
                        <boxGeometry args={[0.1, 2, 2]} />
                        <meshStandardMaterial color="#ffffff" roughness={0.1} />
                    </mesh>
                    <mesh castShadow receiveShadow position={[0, 1, -0.95]}>
                        <boxGeometry args={[2, 2, 0.1]} />
                        <meshStandardMaterial color="#ffffff" roughness={0.1} />
                    </mesh>
                </group>

                <ContactShadows position={[0, -1, 0]} opacity={0.4} scale={10} blur={2} far={4.5} />
                <OrbitControls enableZoom={false} />
            </Canvas>
        </div>
    );
}
