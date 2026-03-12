"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Code, Palette, ChartBar, Globe, Cpu } from "lucide-react";
import Link from "next/link";

export const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-white min-h-screen flex items-center">
            {/* Background with a very subtle radial gradient indicating light */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.03),transparent_50%)]"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Left Column - Text & CTA */}
                    <div className="text-left relative z-20">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="text-5xl md:text-6xl lg:text-[72px] font-extrabold tracking-tight mb-8 leading-[1.1] text-gray-900"
                        >
                            Apprends <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">
                                L'Univers
                            </span> de<br />
                            tes compétences
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="text-lg md:text-xl text-gray-600 mb-10 max-w-lg leading-relaxed"
                        >
                            Plus besoin de chercher par où commencer. Notre IA cartographie le savoir sous forme de constellations interactives. Explore, apprends et maîtrise chaque sujet à ton propre rythme.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="flex flex-col sm:flex-row items-center gap-4 mb-12"
                        >
                            <Link href="/onboarding" className="w-full sm:w-auto">
                                <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8 rounded-full bg-primary hover:bg-dark-blue text-white shadow-lg shadow-primary/20 transition-all hover:scale-105">
                                    Générer mon univers <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                            </Link>
                            <a href="#features" className="w-full sm:w-auto text-center font-medium text-gray-600 hover:text-primary transition-colors px-6 py-4">
                                Découvrir le concept
                            </a>
                        </motion.div>
                    </div>

                    {/* Right Column - Solar System / Planets Visual */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="relative h-[600px] hidden lg:block"
                    >
                        <div className="absolute inset-0 flex items-center justify-center">
                            {/* Orbits */}
                            <div className="absolute w-[300px] h-[300px] border border-gray-100 rounded-full animate-[spin_40s_linear_infinite]" />
                            <div className="absolute w-[450px] h-[450px] border border-gray-100 rounded-full animate-[spin_60s_linear_infinite_reverse]" />
                            <div className="absolute w-[600px] h-[600px] border border-gray-50 rounded-full animate-[spin_80s_linear_infinite]" />

                            {/* Central Sun (Core Goal) */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
                                <div className="w-32 h-32 bg-white rounded-full shadow-2xl flex items-center justify-center relative">
                                    <div className="absolute inset-0 bg-primary/10 rounded-full animate-ping opacity-75"></div>
                                    <Sparkles className="w-12 h-12 text-primary" />
                                </div>
                            </div>

                            {/* Planets (Skills) on Orbits */}
                            {/* Inner Orbit Planet 1 */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] animate-[spin_40s_linear_infinite]">
                                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-white rounded-full shadow-lg border border-gray-100 flex items-center justify-center -rotate-45">
                                    <Code className="w-5 h-5 text-blue-500" />
                                </div>
                            </div>

                            {/* Middle Orbit Planet 2 & 3 */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] animate-[spin_60s_linear_infinite_reverse]">
                                <div className="absolute top-[15%] left-[10%] w-16 h-16 bg-white rounded-full shadow-lg border border-gray-100 flex items-center justify-center rotate-45">
                                    <Palette className="w-6 h-6 text-purple-500" />
                                </div>
                                <div className="absolute bottom-[10%] right-[15%] w-14 h-14 bg-white rounded-full shadow-lg border border-gray-100 flex items-center justify-center rotate-90">
                                    <ChartBar className="w-6 h-6 text-emerald-500" />
                                </div>
                            </div>

                            {/* Outer Orbit Planet 4 & 5 */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] animate-[spin_80s_linear_infinite]">
                                <div className="absolute top-[30%] -right-8 w-20 h-20 bg-gradient-to-tr from-primary to-blue-400 rounded-full shadow-xl flex items-center justify-center -rotate-12 text-white">
                                    <Globe className="w-8 h-8" />
                                </div>
                                <div className="absolute bottom-[20%] left-[5%] w-12 h-12 bg-white rounded-full shadow-md border border-gray-100 flex items-center justify-center">
                                    <Cpu className="w-5 h-5 text-orange-500" />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
