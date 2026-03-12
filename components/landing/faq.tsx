"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";

const faqs = [
    {
        question: "Comment l'IA personnalise-t-elle mon parcours d'apprentissage ?",
        answer: "Notre IA analyse vos objectifs, votre niveau actuel et le temps que vous avez à disposition. Elle génère ensuite un arbre de compétences sur-mesure, découpé en chapitres logiques, pour vous amener de votre niveau actuel à l'expertise souhaitée le plus rapidement possible.",
    },
    {
        question: "Est-ce vraiment adapté aux débutants ?",
        answer: "Absolument. Si vous indiquez que vous êtes débutant lors de l'onboarding, l'IA commencera par les concepts fondamentaux avant d'introduire progressivement de la complexité. Le parcours s'adapte à votre rythme.",
    },
    {
        question: "Puis-je apprendre n'importe quel sujet ?",
        answer: "Oui ! Qu'il s'agisse de programmation (comme React ou Python), de design (UX/UI), de business (négociation, marketing) ou même d'une langue étrangère, l'IA est capable de concevoir un syllabus structuré pour quasiment n'importe quelle discipline.",
    },
    {
        question: "Que se passe-t-il si je bloque sur un exercice ?",
        answer: "Notre plateforme génère non seulement des exercices, mais fournit également un feedback intelligent. Si vous êtes bloqué, l'IA vous donnera des indices constructifs ou réexpliquera le concept sous un angle différent sans vous donner immédiatement la solution.",
    },
];

export const Faq = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleOpen = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-24 bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900">Questions Fréquentes</h2>
                    <p className="text-lg text-gray-600">Tout ce que vous devez savoir pour démarrer avec SkillTree AI.</p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="bg-white border border-gray-200 rounded-2xl overflow-hidden transition-all duration-200 hover:border-primary/50"
                        >
                            <button
                                onClick={() => toggleOpen(index)}
                                className="w-full px-6 py-6 text-left flex justify-between items-center focus:outline-none"
                            >
                                <span className="font-semibold text-gray-900 pr-8 text-lg">{faq.question}</span>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${openIndex === index ? 'bg-primary text-white' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'}`}>
                                    {openIndex === index ? (
                                        <X className="w-5 h-5 transition-transform duration-300 rotate-90" />
                                    ) : (
                                        <Plus className="w-5 h-5 transition-transform duration-300" />
                                    )}
                                </div>
                            </button>

                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
