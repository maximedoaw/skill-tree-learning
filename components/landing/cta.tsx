"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import Link from "next/link";

export const Cta = () => {
    return (
        <section className="py-32 relative overflow-hidden bg-white">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
            <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-gray-50 border border-gray-100 rounded-[2.5rem] p-12 md:p-24 shadow-2xl shadow-primary/5 relative overflow-hidden"
                >
                    {/* Subtle background glow */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-[500px] max-h-[500px] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />

                    <div className="absolute top-8 right-8 text-primary/10">
                        <Sparkles className="w-24 h-24" />
                    </div>

                    <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-gray-900 tracking-tight relative z-10">
                        Prêt à accélérer ton apprentissage ?
                    </h2>
                    <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto relative z-10">
                        Rejoins les milliers d'apprenants qui maîtrisent de nouvelles compétences jusqu'à 3x plus vite avec des parcours générés par l'IA.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                        <Link href="/onboarding">
                            <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-10 rounded-full bg-primary hover:bg-dark-blue text-white shadow-lg shadow-primary/30 font-bold transition-all hover:scale-105 active:scale-95">
                                Commencer gratuitement
                            </Button>
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
