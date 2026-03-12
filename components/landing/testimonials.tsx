"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import Image from "next/image";

const testimonials = [
    {
        content: "L'approche de SkillTree a complètement changé ma façon d'apprendre. J'ai pu maîtriser React en quelques semaines, avec un parcours généré spécifiquement pour mon niveau de base en JavaScript. Je recommande vivement !",
        author: "Amadou Njoya",
        role: "Développeur Frontend Junior",
        avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    },
    {
        content: "En tant que designer cherchant à se lancer dans l'UX, je me sentais perdue. Cette plateforme a structuré mon apprentissage de façon si logique que chaque étape semblait naturelle. Le gain de temps est incroyable.",
        author: "Nadia Ewande",
        role: "Product Designer UX/UI",
        avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
    },
    {
        content: "La représentation visuelle des compétences en arbre est géniale. On sait exactement où on va, ce qu'on a accompli, et ce qu'il reste à découvrir. C'est l'outil parfait pour se reconvertir rapidement.",
        author: "Christian Mbia",
        role: "Data Analyst",
        avatar: "https://i.pravatar.cc/150?u=a04258114e29026702d",
    }
];

export const Testimonials = () => {
    return (
        <section id="testimonials" className="py-24 bg-gray-50/50 relative overflow-hidden">
            {/* Subtle background decoration */}
            <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-96 h-96 bg-primary/5 rounded-full blur-[80px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[500px] h-[500px] bg-blue-400/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16 max-w-2xl mx-auto">
                    <span className="text-primary font-semibold tracking-wider uppercase text-sm mb-4 block">Communauté SkillTree</span>
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900 tracking-tight">Ce qu'ils en pensent.</h2>
                    <p className="text-xl text-gray-600">Rejoignez des apprenants passionnés qui transforment leur potentiel en maîtrise absolue.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ delay: idx * 0.15, duration: 0.6 }}
                            className="bg-white p-8 md:p-10 rounded-3xl border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 flex flex-col justify-between"
                        >
                            <div>
                                <Quote className="w-10 h-10 text-primary/20 mb-6" />
                                <p className="text-gray-700 leading-relaxed mb-8 italic">
                                    "{testimonial.content}"
                                </p>
                            </div>
                            <div className="flex items-center gap-4 border-t border-gray-50 pt-6">
                                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm">
                                    <Image
                                        src={testimonial.avatar}
                                        alt={testimonial.author}
                                        fill
                                        className="object-cover"
                                        sizes="48px"
                                    />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">{testimonial.author}</h4>
                                    <p className="text-sm text-gray-500 font-medium">{testimonial.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
