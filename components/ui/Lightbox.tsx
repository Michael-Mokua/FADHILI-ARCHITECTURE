"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

interface LightboxProps {
    isOpen: boolean;
    onClose: () => void;
    images: string[];
    title: string;
    extraContent?: React.ReactNode;
}

export function Lightbox({ isOpen, onClose, images, title, extraContent }: LightboxProps) {
    const [currentIndex, setCurrentIndex] = useState(0);

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center p-4 md:p-12"
            >
                <button
                    onClick={onClose}
                    className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
                >
                    <X size={32} />
                </button>

                <div className="relative w-full max-w-5xl aspect-video flex items-center justify-center">
                    <button
                        onClick={() => setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                        className="absolute left-0 text-white/30 hover:text-white transition-colors p-4"
                    >
                        <ChevronLeft size={48} />
                    </button>

                    <div className="w-full h-full flex items-center justify-center overflow-hidden">
                        {/* Placeholder for images */}
                        <div className="w-full h-full bg-architectural-gray/10 flex items-center justify-center text-white/20 uppercase tracking-[0.5em] text-sm text-center px-12">
                            [ {title} - View {currentIndex + 1} ]<br />
                            Detailed architectural render showcasing premium materials and light play.
                        </div>
                    </div>

                    <button
                        onClick={() => setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                        className="absolute right-0 text-white/30 hover:text-white transition-colors p-4"
                    >
                        <ChevronRight size={48} />
                    </button>
                </div>

                <div className="mt-8 text-center w-full max-w-5xl">
                    <h4 className="text-xl font-display font-bold text-white mb-2">{title}</h4>
                    <p className="text-architectural-gray-light text-xs uppercase tracking-widest mb-6">
                        Slide {currentIndex + 1} of {images.length}
                    </p>
                    {extraContent}
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
