"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useProjectAI } from "@/hooks/useProjectAI";
import { Project } from "@/data/projects";
import { Sparkles, X } from "lucide-react";

export function AIRecommendations() {
    const { getRecommendations } = useProjectAI();
    const [recs, setRecs] = useState<Project[]>([]);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            const recommendations = getRecommendations();
            if (recommendations.length > 0) {
                setRecs(recommendations);
                setIsVisible(true);
            }
        }, 10000); // Show after 10s of browsing

        return () => clearTimeout(timer);
    }, []);

    if (!isVisible || recs.length === 0) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, transform: "translateY(100px)" }}
                animate={{ opacity: 1, transform: "translateY(0px)" }}
                exit={{ opacity: 0, transform: "translateY(100px)" }}
                className="fixed bottom-8 left-8 z-50 max-w-sm w-full glass p-6 shadow-2xl border-architectural-blue/20"
            >
                <button
                    onClick={() => setIsVisible(false)}
                    className="absolute top-4 right-4 text-architectural-gray hover:text-foreground"
                >
                    <X size={16} />
                </button>

                <div className="flex items-center gap-2 mb-4 text-architectural-blue dark:text-architectural-beige">
                    <Sparkles size={16} />
                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Curated for you</span>
                </div>

                <h4 className="text-sm font-bold mb-4">You might be interested in:</h4>

                <div className="space-y-4">
                    {recs.map((project) => (
                        <div key={project.id} className="flex gap-4 group cursor-pointer">
                            <div className="w-16 h-16 bg-architectural-gray/10 group-hover:bg-architectural-blue/10 transition-colors flex items-center justify-center text-[8px] text-center p-2 uppercase">
                                {project.title}
                            </div>
                            <div>
                                <p className="text-xs font-medium group-hover:text-architectural-blue transition-colors">
                                    {project.title}
                                </p>
                                <p className="text-[10px] text-architectural-gray uppercase tracking-widest mt-1">
                                    {project.category}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
