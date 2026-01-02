"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Sphere, MeshDistortMaterial, Html } from "@react-three/drei";
import * as THREE from "three";

function Hotspot({ position, label, onClick }: any) {
    return (
        <Html position={position}>
            <div
                onClick={onClick}
                className="group relative cursor-pointer"
            >
                <div className="w-4 h-4 bg-white/50 backdrop-blur rounded-full border border-white flex items-center justify-center group-hover:scale-125 transition-transform">
                    <div className="w-1.5 h-1.5 bg-black rounded-full" />
                </div>
                <div className="absolute left-6 top-0 hidden group-hover:block bg-black text-white px-2 py-1 text-[8px] uppercase tracking-widest whitespace-nowrap">
                    {label}
                </div>
            </div>
        </Html>
    );
}

export function PanoramaViewer() {
    return (
        <div className="w-full h-full relative overflow-hidden">
            <div className="absolute top-4 left-4 z-10 pointer-events-none">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/50">
                    360 Interior Inspection
                </p>
            </div>

            <Canvas>
                <PerspectiveCamera makeDefault position={[0, 0, 0.1]} />
                <ambientLight intensity={1} />

                {/* Sky / Environment Sphere */}
                <mesh scale={[-1, 1, 1]}>
                    <sphereGeometry args={[10, 64, 64]} />
                    <meshStandardMaterial color="#222" side={THREE.BackSide} roughness={0.5} />
                </mesh>

                {/* Interior Walls Concept */}
                <mesh rotation={[0, 0, 0]} position={[0, 0, -5]}>
                    <planeGeometry args={[10, 10]} />
                    <meshStandardMaterial color="#808080" side={THREE.DoubleSide} />
                </mesh>
                <mesh rotation={[0, Math.PI / 2, 0]} position={[-5, 0, 0]}>
                    <planeGeometry args={[10, 10]} />
                    <meshStandardMaterial color="#A9A9A9" side={THREE.DoubleSide} />
                </mesh>
                <mesh rotation={[0, -Math.PI / 2, 0]} position={[5, 0, 0]}>
                    <planeGeometry args={[10, 10]} />
                    <meshStandardMaterial color="#A9A9A9" side={THREE.DoubleSide} />
                </mesh>

                {/* Hotspots */}
                <Hotspot position={[-2, 1, -4.5]} label="Premium Floor-to-Ceiling Windows" onClick={() => alert("Spec: Double-glazed UV-filtered glass")} />
                <Hotspot position={[3, 0.5, -2]} label="Custom Walnut Cabinetry" onClick={() => alert("Material: Dark Walnut with soft-close hinges")} />

                <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    rotateSpeed={-0.5} // Invert rotation for more natural panorama feel
                />
            </Canvas>
        </div>
    );
}
