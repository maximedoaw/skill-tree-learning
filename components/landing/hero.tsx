"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Pin, PenTool, Book, Heart, Bookmark, Coffee, Feather } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

export const Hero = () => {
    const containerRef = useRef(null);
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, -50]);
    const y2 = useTransform(scrollY, [0, 500], [0, 50]);
    const rotate = useTransform(scrollY, [0, 500], [-12, 5]);

    return (
        <section ref={containerRef} className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-[#FCFBF7] min-h-screen flex items-center">
            {/* Paper Texture Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]" />

            {/* Artistic Ink Splashes (Very subtle) */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-slate-200/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    {/* Left Column - Text & CTA */}
                    <div className="text-left relative z-20">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1 }}
                            className="font-handwriting text-2xl text-blue-600/70 mb-4"
                        >
                            Le manuscrit de ton savoir...
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="font-serif text-5xl md:text-6xl lg:text-[76px] font-normal tracking-tight mb-8 leading-[1.1] text-slate-800"
                        >
                            Écris le prochain <br />
                            <span className="italic text-slate-900 border-b-2 border-blue-100 italic">
                                Chapitre
                            </span> de ta vie
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                            className="text-lg md:text-xl text-slate-500 mb-10 max-w-lg leading-relaxed font-serif"
                        >
                            Pas de cours impersonnels. Ici, l’IA devient ta plume. Elle esquisse un parcours sur mesure, tel un journal intime que tu complètes chaque jour.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                            className="flex flex-col sm:flex-row items-center gap-6 mb-12"
                        >
                            <Link href="/onboarding" className="w-full sm:w-auto">
                                <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-10 rounded-none bg-slate-900 hover:bg-slate-800 text-white shadow-xl transition-all hover:-translate-y-1 border-b-4 border-slate-700">
                                    Ouvrir mon journal <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                            </Link>
                            <a href="#features" className="font-handwriting text-2xl text-slate-400 hover:text-slate-600 transition-colors">
                                Découvrir les notes...
                            </a>
                        </motion.div>
                    </div>

                    {/* Right Column - Hand-Crafted Visuals */}
                    <div className="relative h-[600px] hidden lg:flex items-center justify-center">

                        {/* Main "Paper Scroll" / Journal Page */}
                        <motion.div
                            style={{ y: y1, rotate }}
                            className="relative w-[340px] h-[480px] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.05)] p-0 z-10 overflow-hidden border border-slate-100"
                        >
                            {/* Lines on the paper */}
                            <div className="absolute inset-x-0 bottom-0 top-20 flex flex-col pointer-events-none px-10">
                                {[...Array(14)].map((_, i) => (
                                    <div key={i} className="h-8 border-b border-slate-50 w-full" />
                                ))}
                            </div>

                            <div className="absolute top-0 left-0 right-0 h-10 bg-blue-50/30 border-b border-blue-50" />

                            <div className="relative z-20 p-10 pt-16">
                                <Feather className="w-8 h-8 text-blue-300 mb-6" />
                                <h3 className="font-serif text-3xl text-slate-800 mb-4 italic">Maîtrise de l'Art</h3>
                                <p className="font-handwriting text-xl text-slate-400 leading-snug">
                                    Apprendre n'est pas une course, c'est une collection de moments choisis...
                                </p>
                            </div>

                            {/* Pinned corners effect */}
                            <Pin className="absolute top-4 right-4 w-6 h-6 text-slate-300 -rotate-45" />
                        </motion.div>

                        {/* Secondary Floating Notes */}
                        <motion.div
                            style={{ y: y2 }}
                            animate={{ rotate: [-5, -8, -5] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute top-10 left-0 w-44 h-44 bg-[#FFF9C4]/40 backdrop-blur-sm border border-yellow-100 shadow-md p-6 z-20 -rotate-6"
                        >
                            <Pin className="absolute -top-3 left-1/2 -translate-x-1/2 w-5 h-5 text-red-400" />
                            <div className="font-handwriting text-xl text-slate-600 leading-tight">
                                Note : L'IA dessine les liens, tu les tisse.
                            </div>
                        </motion.div>

                        <motion.div
                            style={{ y: y1 }}
                            className="absolute bottom-10 right-0 w-52 h-36 bg-white border border-slate-100 shadow-lg p-6 z-20 rotate-12"
                        >
                            <Bookmark className="absolute -top-2 left-6 w-8 h-8 text-blue-200 fill-blue-200" />
                            <div className="font-serif text-sm text-slate-400 mt-4">
                                Section IV <br />
                                <span className="text-slate-800 font-bold">L'Architecture du Savoir</span>
                            </div>
                        </motion.div>

                        {/* Little Icons around */}
                        <motion.div
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 8, repeat: Infinity }}
                            className="absolute top-1/4 -right-8"
                        >
                            <Coffee className="w-10 h-10 text-slate-200" />
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="absolute bottom-1/4 -left-12"
                        >
                            <PenTool className="w-12 h-12 text-slate-200" />
                        </motion.div>

                        {/* Sketchy Pencil Lines Background */}
                        <div className="absolute inset-0 pointer-events-none opacity-5">
                            <svg viewBox="0 0 500 500" className="w-full h-full">
                                <path
                                    d="M 50 400 Q 150 450 450 350 M 100 100 L 400 150"
                                    fill="none"
                                    stroke="black"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            {/* Elegant Scrolling Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
            >
                <div className="w-px h-12 bg-slate-200" />
                <span className="font-serif text-xs italic text-slate-300 uppercase tracking-widest">Tourner la page</span>
            </motion.div>
        </section>
    );
};
