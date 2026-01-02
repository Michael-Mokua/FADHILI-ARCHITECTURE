"use client";

import { motion } from "framer-motion";
import { Search, ZoomIn, Maximize2 } from "lucide-react";
import { DynamicFloorPlan } from "../ui/three/DynamicFloorPlan";

export function WorkingDrawings() {
    return (
        <section id="technical" className="py-24 px-6 bg-architectural-beige/5 dark:bg-zinc-900/10">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
                    <div>
                        <h2 className="text-sm uppercase tracking-[0.4em] text-architectural-gray mb-6">Technical precision</h2>
                        <h3 className="text-4xl md:text-5xl font-display font-bold tracking-tighter">
                            Working Drawings <br /> & Documentation
                        </h3>
                    </div>
                    <div className="flex gap-4">
                        <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-architectural-gray">
                            <div className="w-2 h-2 rounded-full bg-architectural-blue" />
                            Scale 1:100
                        </div>
                        <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-architectural-gray">
                            <div className="w-2 h-2 rounded-full bg-architectural-green" />
                            Annotated
                        </div>
                    </div>
                </div>

                <div className="relative aspect-video bg-white dark:bg-zinc-950 border border-architectural-gray/10 overflow-hidden group">
                    <div className="absolute inset-0">
                        <DynamicFloorPlan />
                    </div>

                    {/* Technical UI Overlay */}
                    <div className="absolute top-8 left-8 space-y-4">
                        <div className="bg-white/80 dark:bg-black/80 backdrop-blur p-4 border border-black/5 dark:border-white/5">
                            <p className="text-[10px] uppercase tracking-widest text-architectural-gray mb-1">Sheet Number</p>
                            <p className="text-sm font-bold">A-102 / FLOOR PLAN</p>
                        </div>
                    </div>

                    <div className="absolute bottom-8 right-8 flex gap-2">
                        <button className="p-4 bg-white dark:bg-black border border-black/5 dark:border-white/5 hover:bg-architectural-beige transition-colors">
                            <ZoomIn size={18} />
                        </button>
                        <button className="p-4 bg-white dark:bg-black border border-black/5 dark:border-white/5 hover:bg-architectural-beige transition-colors">
                            <Maximize2 size={18} />
                        </button>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 backdrop-blur-sm">
                        <div className="text-center text-white">
                            <Search className="mx-auto mb-4" size={32} />
                            <p className="uppercase tracking-[0.4em] text-xs font-bold">Click to Inspect Drawings</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
