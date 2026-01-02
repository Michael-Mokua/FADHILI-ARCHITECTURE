"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { cn } from "@/lib/utils";
import { HelicalStairScene } from "../ui/HelicalStairScene";
import { MaterialLab } from "../ui/three/MaterialLab";

const designProcess = [
    {
        id: "A",
        title: "3D Visualization",
        description: "Creating immersive 3D environments that allow clients to feel the space before it is built.",
        tag: "interactive",
    },
    {
        id: "B",
        title: "Interior Visualization",
        description: "Detailed rendering of materials, lighting, and textures to achieve the intended atmosphere.",
        tag: "renders",
    },
    {
        id: "C",
        title: "Working Drawing",
        description: "Precise technical documentation ensuring design integrity during construction.",
        tag: "technical",
    },
];

export function About() {
    const { ref, inView } = useInView({
        threshold: 0.2,
        triggerOnce: true,
    });

    return (
        <section id="about" className="py-24 px-6 bg-architectural-beige/5 dark:bg-zinc-900/10" ref={ref}>
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-sm uppercase tracking-[0.4em] text-architectural-gray mb-8">Philosophy</h2>
                        <blockquote className="text-3xl md:text-4xl font-display font-light leading-snug mb-12">
                            "As an Architectural assistant and Interior Designer I believe it is my priority to be{" "}
                            <span className="text-architectural-blue dark:text-architectural-beige font-semibold italic">empathetic and attentive</span>{" "}
                            to my clients' needs to create design that makes their senses feel elevated once they enter the space."
                        </blockquote>
                        <p className="text-architectural-gray dark:text-zinc-500 max-w-xl leading-relaxed">
                            By researching and understanding the clients and their needs in depth, I hope to provide design solutions that reflect them and their beliefs.
                        </p>
                    </motion.div>

                    {/* 3D Visual Showcase */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="aspect-[4/5] bg-architectural-gray/5 dark:bg-zinc-800/50 relative overflow-hidden group border border-architectural-gray/10"
                    >
                        <div className="absolute inset-0 z-0">
                            <HelicalStairScene />
                        </div>
                        <div className="absolute bottom-4 left-4 z-10 text-[8px] uppercase tracking-widest text-architectural-gray bg-white/80 dark:bg-black/80 px-2 py-1">
                            Interactive 3D Study: Helical Stairs
                        </div>
                    </motion.div>
                </div>

                {/* Design Process */}
                <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {designProcess.map((step, index) => (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                            className="p-8 border border-architectural-gray/10 hover:border-architectural-blue/30 transition-colors group"
                        >
                            <div className="text-4xl font-display font-bold text-architectural-gray/20 group-hover:text-architectural-blue/20 transition-colors mb-6">
                                {step.id}
                            </div>
                            <h3 className="text-xl font-bold mb-4">{step.title}</h3>
                            <p className="text-sm text-architectural-gray leading-relaxed mb-6">
                                {step.description}
                            </p>

                            {step.id === "B" && (
                                <div className="h-48 mb-6 border border-black/5 dark:border-white/5 overflow-hidden">
                                    <MaterialLab />
                                </div>
                            )}

                            <div className="text-[10px] uppercase tracking-widest font-bold text-architectural-blue dark:text-architectural-gray">
                                {step.tag}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
