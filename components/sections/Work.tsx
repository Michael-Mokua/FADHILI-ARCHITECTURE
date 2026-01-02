"use client";

import { useState } from "react";
import { useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects, Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { Lightbox } from "../ui/Lightbox";
import { ExplodedVilla } from "../ui/three/ExplodedVilla";
import { LightingSimulator } from "../ui/three/LightingSimulator";
import { PanoramaViewer } from "../ui/three/PanoramaViewer";
import { Magnetic } from "../ui/Magnetic";

gsap.registerPlugin(ScrollTrigger);

const categories = ["All", "Villas", "Interiors", "Studies", "Completed"] as const;

export function Work() {
    const [activeCategory, setActiveCategory] = useState<typeof categories[number]>("All");

    const filteredProjects = activeCategory === "All"
        ? projects
        : projects.filter(p => p.category === activeCategory);

    const sectionRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const pin = gsap.fromTo(
            sectionRef.current,
            { translateX: 0 },
            {
                translateX: "-70vw",
                ease: "none",
                duration: 1,
                scrollTrigger: {
                    trigger: triggerRef.current,
                    start: "top top",
                    end: "2000 top",
                    scrub: 0.6,
                    pin: true,
                    anticipatePin: 1,
                },
            }
        );
        return () => {
            pin.kill();
        };
    }, []);

    return (
        <section ref={triggerRef} id="work" className="overflow-hidden bg-white dark:bg-black">
            <div className="h-screen flex items-center">
                <div
                    ref={sectionRef}
                    className="flex flex-nowrap gap-16 px-24 whitespace-nowrap relative z-10"
                >
                    {/* Intro Card */}
                    <div className="min-w-[400px] flex flex-col justify-center">
                        <h2 className="text-sm uppercase tracking-[0.4em] text-architectural-gray mb-6">Selected Work</h2>
                        <h3 className="text-6xl font-display font-bold tracking-tighter leading-tight">
                            Crafting Elevated <br /> Experiences
                        </h3>
                    </div>

                    {/* Lighting Study Card - Premium Entrance */}
                    <div className="min-w-[800px] aspect-video bg-architectural-gray/5 p-12 border border-black/5 flex gap-12">
                        <div className="flex-1 bg-black/5 relative overflow-hidden">
                            <LightingSimulator />
                        </div>
                        <div className="w-[300px] flex flex-col justify-center whitespace-normal">
                            <p className="text-[10px] uppercase tracking-[0.4em] text-architectural-gray mb-4">Study 01 / Lighting</p>
                            <h4 className="text-4xl font-display font-bold mb-6 italic">Shadow Play</h4>
                            <p className="text-sm text-architectural-gray leading-relaxed">
                                Architectural forms come alive through the interplay of light and shadow.
                            </p>
                        </div>
                    </div>

                    {filteredProjects.map((project) => (
                        <div key={project.id} className="min-w-[450px]">
                            <Magnetic>
                                <ProjectCard project={project} />
                            </Magnetic>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function ProjectCard({ project }: { project: Project }) {
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);

    return (
        <>
            <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="group cursor-pointer relative"
                onClick={() => setIsLightboxOpen(true)}
            >
                <div className="aspect-[3/4] overflow-hidden bg-architectural-gray/10 mb-4">
                    {/* Project Image Placeholder */}
                    <div className="w-full h-full flex items-center justify-center text-[10px] uppercase tracking-widest text-architectural-gray/40 group-hover:scale-110 transition-transform duration-700">
                        {project.title}
                    </div>

                    {/* Overlay on Hover */}
                    <div className="absolute inset-0 bg-architectural-blue/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 text-white">
                        <p className="text-[10px] uppercase tracking-[0.3em] mb-2">{project.category}</p>
                        <h4 className="text-2xl font-display font-medium tracking-tight mb-4">{project.title}</h4>
                        <div className="w-8 h-[1px] bg-white group-hover:w-full transition-all duration-500 delay-100" />
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold tracking-tight uppercase">{project.title}</h4>
                    <div className="flex gap-2">
                        {project.colors.map((color, i) => (
                            <div
                                key={i}
                                className="w-3 h-3 rounded-full border border-black/5"
                                style={{ backgroundColor: color }}
                            />
                        ))}
                    </div>
                </div>
            </motion.div>

            <Lightbox
                isOpen={isLightboxOpen}
                onClose={() => setIsLightboxOpen(false)}
                images={[project.image, project.image, project.image]}
                title={project.title}
                extraContent={
                    project.id === "modern-villa" ? (
                        <div className="w-full h-96 mt-8 rounded-xl overflow-hidden shadow-2xl">
                            <PanoramaViewer />
                        </div>
                    ) : project.id === "luxury-minimalist" ? (
                        <div className="w-full h-96 mt-8 rounded-xl overflow-hidden shadow-2xl bg-white/5">
                            <ExplodedVilla />
                        </div>
                    ) : null
                }
            />
        </>
    );
}
