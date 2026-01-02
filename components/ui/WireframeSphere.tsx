"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, MeshDistortMaterial, Sphere, Float } from "@react-three/drei";

export function WireframeSphere() {
    return (
        <Canvas className="absolute inset-0 z-0">
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} />
            <Float speed={2} rotationIntensity={1} floatIntensity={2}>
                <Sphere args={[1, 64, 64]} scale={2}>
                    <MeshDistortMaterial
                        color="#808080"
                        attach="material"
                        distort={0.4}
                        speed={2}
                        wireframe
                    />
                </Sphere>
            </Float>
            <OrbitControls enableZoom={false} />
        </Canvas>
    );
}
