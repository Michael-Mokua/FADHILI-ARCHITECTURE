"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Phone, Mail, Instagram, Globe } from "lucide-react";

export function Contact() {
    const [formState, setFormState] = useState({ name: "", email: "", message: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSent, setIsSent] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsSubmitting(false);
        setIsSent(true);
        setFormState({ name: "", email: "", message: "" });
    };

    return (
        <section id="contact" className="py-24 px-6 bg-architectural-blue text-white relative overflow-hidden">
            {/* Background Texture Placeholder */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="w-full h-full bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]" />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
                    <div>
                        <h2 className="text-sm uppercase tracking-[0.4em] text-architectural-gray-light mb-8">Get in Touch</h2>
                        <h3 className="text-5xl md:text-7xl font-display font-bold mb-12 tracking-tighter">
                            Architecture is just <br /> <span className="italic font-light">art we live in.</span>
                        </h3>

                        <div className="space-y-8 text-lg font-light">
                            <div className="flex items-center space-x-4">
                                <Mail className="text-architectural-gray-light" size={20} />
                                <a href="mailto:fadhiliobiria@gmail.com" className="hover:text-architectural-beige transition-colors">
                                    fadhiliobiria@gmail.com
                                </a>
                            </div>
                            <div className="flex items-center space-x-4">
                                <Phone className="text-architectural-gray-light" size={20} />
                                <a href="tel:+254795535002" className="hover:text-architectural-beige transition-colors">
                                    +254 795 535 002
                                </a>
                            </div>
                        </div>

                        <div className="mt-16 pt-16 border-t border-white/10">
                            <p className="text-xs uppercase tracking-[0.4em] text-architectural-gray-light mb-8">Project Credits</p>
                            <div className="space-y-4 text-sm text-white/60">
                                <p>Designed and created by Michael Mokua</p>
                                <div className="flex gap-6">
                                    <a href="https://michael-s-portfolio.vercel.app/" target="_blank" className="flex items-center gap-2 hover:text-white transition-colors">
                                        <Globe size={14} /> Portfolio
                                    </a>
                                    <a href="https://instagram.com/whoismichaia" target="_blank" className="flex items-center gap-2 hover:text-white transition-colors">
                                        <Instagram size={14} /> @whoismichaia
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-white/5 backdrop-blur-xl p-8 md:p-12 border border-white/10"
                    >
                        {isSent ? (
                            <div className="h-[400px] flex flex-col items-center justify-center text-center">
                                <div className="w-16 h-16 rounded-full bg-architectural-green/20 flex items-center justify-center mb-6">
                                    <Send className="text-architectural-green" size={24} />
                                </div>
                                <h4 className="text-2xl font-display font-bold mb-2">Message Received</h4>
                                <p className="text-white/60">Thank you for reaching out. Fadhili will get back to you soon.</p>
                                <button
                                    onClick={() => setIsSent(false)}
                                    className="mt-8 text-sm uppercase tracking-widest text-architectural-beige border-b border-architectural-beige"
                                >
                                    Send another message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-architectural-gray-light">Full Name</label>
                                    <input
                                        required
                                        type="text"
                                        value={formState.name}
                                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                                        className="w-full bg-transparent border-b border-white/20 pb-4 focus:border-architectural-beige outline-none transition-colors"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-architectural-gray-light">Email Address</label>
                                    <input
                                        required
                                        type="email"
                                        value={formState.email}
                                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                                        className="w-full bg-transparent border-b border-white/20 pb-4 focus:border-architectural-beige outline-none transition-colors"
                                        placeholder="john@example.com"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-architectural-gray-light">Your Message</label>
                                    <textarea
                                        required
                                        rows={4}
                                        value={formState.message}
                                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                                        className="w-full bg-transparent border-b border-white/20 pb-4 focus:border-architectural-beige outline-none transition-colors resize-none"
                                        placeholder="Tell us about your project..."
                                    />
                                </div>
                                <button
                                    disabled={isSubmitting}
                                    className="w-full bg-white text-architectural-blue py-5 uppercase tracking-[0.2em] text-xs font-bold hover:bg-architectural-beige transition-colors flex items-center justify-center gap-4"
                                >
                                    {isSubmitting ? "Sending..." : "Send Message"}
                                    <Send size={14} />
                                </button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
