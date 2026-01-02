"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WireframeSphere } from "../ui/WireframeSphere";
import { TextReveal } from "../ui/TextReveal";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
    const heroRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (heroRef.current && textRef.current) {
            gsap.to(textRef.current, {
                y: 100,
                opacity: 0,
                scrollTrigger: {
                    trigger: heroRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: true,
                },
            });
        }
    }, []);

    return (
        <section
            ref={heroRef}
            className="relative h-screen flex items-center justify-center overflow-hidden bg-white dark:bg-black"
        >
            <div className="absolute inset-0 z-0 opacity-30 dark:opacity-20">
                <WireframeSphere />
            </div>

            <div
                ref={textRef}
                className="relative z-10 text-center px-6"
            >
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-sm uppercase tracking-[0.4em] text-architectural-gray mb-4"
                >
                    Architect & Interior Designer
                </motion.p>

                <TextReveal
                    text="PORTFOLIO"
                    className="text-6xl md:text-8xl font-display font-bold mb-8 tracking-tighter"
                />

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                >
                    <a
                        href="#work"
                        className="inline-block border border-foreground px-10 py-4 uppercase tracking-widest text-xs hover:bg-foreground hover:text-background transition-all duration-500"
                    >
                        Explore Work
                    </a>
                </motion.div>
            </div>

            {/* Subtle bottom indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-architectural-gray/50"
            >
                <div className="w-[1px] h-12 bg-current mx-auto" />
            </motion.div>
        </section>
    );
}
