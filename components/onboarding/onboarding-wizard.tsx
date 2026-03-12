"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Code, Briefcase, Palette, Languages, Sparkles, ChevronRight, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const domains = [
    { id: "tech", icon: <Code className="w-8 h-8" />, label: "Tech & Dev", desc: "Programmation, IA, Data" },
    { id: "business", icon: <Briefcase className="w-8 h-8" />, label: "Business", desc: "Management, Vente, Marketing" },
    { id: "design", icon: <Palette className="w-8 h-8" />, label: "Design", desc: "UX/UI, Graphisme, Vidéo" },
    { id: "languages", icon: <Languages className="w-8 h-8" />, label: "Langues", desc: "Anglais, Espagnol, etc." },
];

const levels = [
    { id: "beginner", label: "Débutant total", description: "Je n'y connais absolument rien." },
    { id: "intermediate", label: "Intermédiaire", description: "J'ai déjà quelques bases solides." },
    { id: "advanced", label: "Avancé", description: "Je cherche à maîtriser des concepts complexes." },
];

const timeCommitments = [
    { id: "casual", label: "Détendu", description: "1 à 2 heures par semaine" },
    { id: "steady", label: "Régulier", description: "3 à 5 heures par semaine" },
    { id: "intensive", label: "Intensif", description: "Plus de 5 heures par semaine" },
];

export const OnboardingWizard = () => {
    const [step, setStep] = useState(1);
    const [selections, setSelections] = useState({
        domain: "",
        level: "",
        time: "",
    });
    const router = useRouter();

    const nextStep = () => setStep((s) => Math.min(s + 1, 5));
    const prevStep = () => setStep((s) => Math.max(s - 1, 1));

    const toggleSelect = (key: string, value: string) => {
        setSelections((prev) => ({
            ...prev,
            [key]: prev[key as keyof typeof prev] === value ? "" : value,
        }));
    };

    const isCurrentStepValid = () => {
        if (step === 1) return selections.domain !== "";
        if (step === 2) return selections.level !== "";
        if (step === 3) return selections.time !== "";
        return true;
    };

    return (
        <div className="w-full max-w-3xl mx-auto p-4 md:p-8 bg-white/60 backdrop-blur-xl border border-gray-100 rounded-[2.5rem] shadow-[0_8px_40px_rgb(0,0,0,0.04)] relative overflow-hidden">
            {/* Subtle Background Elements */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-[80px] pointer-events-none" />

            {/* Header & Progress */}
            <div className="mb-10 relative z-10">
                <div className="flex justify-between items-center mb-6">
                    <button
                        onClick={prevStep}
                        disabled={step === 1}
                        className={`flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 text-gray-400 hover:text-gray-900 hover:bg-gray-50 transition-all ${step === 1 ? "opacity-0 pointer-events-none" : ""}`}
                        aria-label="Retour"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <span className="text-sm font-bold text-gray-400 tracking-widest uppercase">
                        Étape {Math.min(step, 4)} sur 4
                    </span>
                    <div className="w-10 h-10" /> {/* Spacer */}
                </div>

                <div className="h-1.5 flex gap-2 w-full">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="h-full flex-1 rounded-full bg-gray-100 overflow-hidden">
                            <motion.div
                                className="h-full bg-primary"
                                initial={{ width: "0%" }}
                                animate={{ width: step >= i ? "100%" : "0%" }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Steps Container */}
            <div className="relative min-h-[420px] z-10">
                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="absolute inset-x-0 top-0"
                        >
                            <div className="text-center mb-6">
                                <h2 className="text-2xl md:text-3xl font-extrabold mb-2 text-gray-900 tracking-tight">Que voulez-vous explorer ?</h2>
                                <p className="text-gray-500 text-sm md:text-base">Choisissez un domaine pour commencer à cartographier votre savoir.</p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                                {domains.map((domain) => (
                                    <button
                                        key={domain.id}
                                        onClick={() => toggleSelect("domain", domain.id)}
                                        className={`relative p-4 px-6 flex flex-row items-center gap-4 border-2 rounded-2xl transition-all duration-300 text-left ${selections.domain === domain.id
                                            ? "border-primary bg-primary/5 shadow-md shadow-primary/10"
                                            : "border-gray-100 bg-white hover:border-gray-300 hover:shadow-sm"
                                            }`}
                                    >
                                        <div className={`p-3 rounded-xl flex-shrink-0 ${selections.domain === domain.id ? "bg-primary text-white" : "bg-gray-50 text-gray-600"}`}>
                                            {domain.icon}
                                        </div>
                                        <div>
                                            <h3 className={`font-bold text-sm md:text-base mb-0.5 ${selections.domain === domain.id ? "text-primary" : "text-gray-900"}`}>{domain.label}</h3>
                                            <p className="text-xs text-gray-500">{domain.desc}</p>
                                        </div>
                                        {selections.domain === domain.id && (
                                            <motion.div layoutId="outline" className="absolute inset-0 border-2 border-primary rounded-2xl" />
                                        )}
                                    </button>
                                ))}
                            </div>

                            <div className="flex justify-end">
                                <Button
                                    onClick={nextStep}
                                    disabled={!isCurrentStepValid()}
                                    className="rounded-xl px-8"
                                >
                                    Suivant
                                </Button>
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="absolute inset-x-0 top-0"
                        >
                            <div className="text-center mb-6">
                                <h2 className="text-2xl md:text-3xl font-extrabold mb-2 text-gray-900 tracking-tight">Quel est votre niveau actuel ?</h2>
                                <p className="text-gray-500 text-sm md:text-base">Cela nous aide à calibrer le point de départ de votre arbre.</p>
                            </div>
                            <div className="flex flex-col gap-3 max-w-xl mx-auto mb-6">
                                {levels.map((level) => (
                                    <button
                                        key={level.id}
                                        onClick={() => toggleSelect("level", level.id)}
                                        className={`p-4 px-6 text-left border-2 rounded-2xl transition-all flex items-center justify-between group relative overflow-hidden ${selections.level === level.id
                                            ? "border-primary bg-primary/5 shadow-md shadow-primary/10"
                                            : "border-gray-100 bg-white hover:border-gray-300 hover:shadow-sm"
                                            }`}
                                    >
                                        <div className="relative z-10">
                                            <h3 className={`font-bold text-sm md:text-base mb-0.5 ${selections.level === level.id ? "text-primary" : "text-gray-900"}`}>
                                                {level.label}
                                            </h3>
                                            <p className="text-xs text-gray-500">{level.description}</p>
                                        </div>
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors relative z-10 flex-shrink-0 ${selections.level === level.id ? "bg-primary text-white" : "bg-gray-50 text-gray-400 group-hover:bg-gray-100"}`}>
                                            <ChevronRight className="w-4 h-4" />
                                        </div>
                                        {selections.level === level.id && (
                                            <motion.div layoutId="outlineLevel" className="absolute inset-0 border-2 border-primary rounded-2xl pointer-events-none" />
                                        )}
                                    </button>
                                ))}
                            </div>

                            <div className="flex justify-end max-w-xl mx-auto">
                                <Button
                                    onClick={nextStep}
                                    disabled={!isCurrentStepValid()}
                                    className="rounded-xl px-8"
                                >
                                    Suivant
                                </Button>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="absolute inset-x-0 top-0"
                        >
                            <div className="text-center mb-6">
                                <h2 className="text-2xl md:text-3xl font-extrabold mb-2 text-gray-900 tracking-tight">Combien de temps avez-vous ?</h2>
                                <p className="text-gray-500 text-sm md:text-base">L'IA générera des chapitres adaptés à votre rythme.</p>
                            </div>
                            <div className="flex flex-col gap-3 max-w-xl mx-auto mb-6">
                                {timeCommitments.map((time) => (
                                    <button
                                        key={time.id}
                                        onClick={() => toggleSelect("time", time.id)}
                                        className={`p-4 px-6 text-left border-2 rounded-2xl transition-all flex items-center justify-between group relative overflow-hidden ${selections.time === time.id
                                            ? "border-primary bg-primary/5 shadow-md shadow-primary/10"
                                            : "border-gray-100 bg-white hover:border-gray-300 hover:shadow-sm"
                                            }`}
                                    >
                                        <div className="relative z-10">
                                            <h3 className={`font-bold text-sm md:text-base mb-0.5 ${selections.time === time.id ? "text-primary" : "text-gray-900"}`}>
                                                {time.label}
                                            </h3>
                                            <p className="text-xs text-gray-500">{time.description}</p>
                                        </div>
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors relative z-10 flex-shrink-0 ${selections.time === time.id ? "bg-primary text-white" : "bg-gray-50 text-gray-400 group-hover:bg-gray-100"}`}>
                                            <ChevronRight className="w-4 h-4" />
                                        </div>
                                        {selections.time === time.id && (
                                            <motion.div layoutId="outlineTime" className="absolute inset-0 border-2 border-primary rounded-2xl pointer-events-none" />
                                        )}
                                    </button>
                                ))}
                            </div>

                            <div className="flex justify-end max-w-xl mx-auto">
                                <Button
                                    onClick={nextStep}
                                    disabled={!isCurrentStepValid()}
                                    className="rounded-xl px-8"
                                >
                                    Générer le parcours
                                </Button>
                            </div>
                        </motion.div>
                    )}

                    {step === 4 && (
                        <motion.div
                            key="step4"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="absolute inset-x-0 top-0 flex flex-col items-center justify-center text-center mt-10"
                        >
                            <div className="relative">
                                <div className="absolute inset-0 bg-primary opacity-20 blur-xl rounded-full" />
                                <div className="w-24 h-24 bg-white border-4 border-primary/20 text-primary rounded-full flex items-center justify-center mb-8 relative z-10 shadow-lg">
                                    <Sparkles className="w-10 h-10 animate-pulse" />
                                </div>
                            </div>

                            <h2 className="text-2xl md:text-3xl font-extrabold mb-3 text-gray-900 tracking-tight">Génération de votre Univers...</h2>
                            <p className="text-gray-500 text-sm md:text-base mb-8 max-w-md mx-auto">
                                Notre IA synthétise vos préférences pour concevoir un arbre de compétences sur-mesure.
                            </p>

                            <div className="w-full max-w-sm mx-auto space-y-3 mb-8">
                                <Link href="/signup" className="block w-full">
                                    <Button className="w-full text-base h-12 rounded-xl bg-primary hover:bg-dark-blue shadow-md shadow-primary/30 font-bold transition-all hover:-translate-y-0.5">
                                        Découvrir mon parcours
                                    </Button>
                                </Link>
                                <Link href="/signin" className="block w-full">
                                    <Button variant="ghost" className="w-full text-gray-500 hover:text-gray-900 font-medium">
                                        J'ai déjà un compte
                                    </Button>
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

