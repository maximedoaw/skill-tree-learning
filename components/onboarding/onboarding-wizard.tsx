"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
    Code, Briefcase, Palette, Languages, Sparkles, ChevronRight, ArrowLeft,
    BookOpen, Calculator, FlaskConical, PenTool, Loader2
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { doc, updateDoc, setDoc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

const domains = [
    { id: "tech", icon: <Code className="w-6 h-6" />, label: "Tech & Dev", desc: "Programmation, IA, Data" },
    { id: "business", icon: <Briefcase className="w-6 h-6" />, label: "Business", desc: "Management, Vente" },
    { id: "design", icon: <Palette className="w-6 h-6" />, label: "Design", desc: "UX/UI, Graphisme" },
    { id: "languages", icon: <Languages className="w-6 h-6" />, label: "Langues", desc: "Anglais, Espagnol" },
    { id: "arts", icon: <PenTool className="w-6 h-6" />, label: "Arts & Lettres", desc: "Écriture, Histoire" },
    { id: "science", icon: <FlaskConical className="w-6 h-6" />, label: "Sciences", desc: "Physique, Biologie" },
    { id: "math", icon: <Calculator className="w-6 h-6" />, label: "Mathématiques", desc: "Algèbre, Logique" },
    { id: "other", icon: <BookOpen className="w-6 h-6" />, label: "Autre", desc: "Sujet libre" },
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

const domainSpecificSteps: Record<string, { title: string; desc: string; options: { id: string; label: string; description: string }[] }> = {
    tech: {
        title: "Quelle technologie vous attire ?",
        desc: "Nous adapterons les exercices à votre choix.",
        options: [
            { id: "web", label: "Développement Web", description: "React, Next.js, Node.js" },
            { id: "ai", label: "Intelligence Artificielle", description: "Python, ML, Prompt Engineering" },
            { id: "mobile", label: "Mobile", description: "React Native, Swift, Kotlin" },
        ]
    },
    business: {
        title: "Quel est votre objectif Business ?",
        desc: "Le management ou la vente ?",
        options: [
            { id: "management", label: "Management", description: "Leadership, Stratégie" },
            { id: "sales", label: "Vente & Marketing", description: "Growth, Négociation" },
            { id: "entrepreneurship", label: "Entrepreneuriat", description: "Créer sa startup" },
        ]
    },
    design: {
        title: "Quel type de design ?",
        desc: "Graphisme ou Expérience Utilisateur ?",
        options: [
            { id: "ux", label: "UX/UI Design", description: "Figma, Prototypage" },
            { id: "graphic", label: "Design Graphique", description: "Branding, Illustration" },
            { id: "motion", label: "Motion Design", description: "Animation, After Effects" },
        ]
    },
    languages: {
        title: "Quelle langue voulez-vous maîtriser ?",
        desc: "Un monde de possibilités.",
        options: [
            { id: "english", label: "Anglais", description: "International & Pro" },
            { id: "spanish", label: "Espagnol", description: "Culture & Business" },
            { id: "french", label: "Français", description: "Grammaire & Style" },
        ]
    },
    arts: {
        title: "Quel univers artistique ?",
        desc: "L'art est un reflet de l'âme.",
        options: [
            { id: "writing", label: "Écriture créative", description: "Roman, Poésie, Scénario" },
            { id: "history", label: "Histoire de l'Art", description: "Époques, Courants, Maîtres" },
            { id: "drawing", label: "Dessin & Peinture", description: "Techniques, Anatomie, Couleur" },
        ]
    },
    science: {
        title: "Quel domaine scientifique ?",
        desc: "Comprendre les lois de l'univers.",
        options: [
            { id: "physics", label: "Physique", description: "Mécanique, Quantique" },
            { id: "biology", label: "Biologie", description: "Génétique, Écologie" },
            { id: "astronomy", label: "Astronomie", description: "Cosmos, Observation" },
        ]
    },
    math: {
        title: "Quelle branche des mathématiques ?",
        desc: "Le langage de la logique.",
        options: [
            { id: "algebra", label: "Algèbre & Analyse", description: "Équations, Fonctions" },
            { id: "statistics", label: "Statistiques", description: "Probabilités, Data Science" },
            { id: "logic", label: "Logique & Arithmétique", description: "Théorie des nombres" },
        ]
    },
    other: {
        title: "Précisez votre passion",
        desc: "Tout s'apprend étape par étape.",
        options: [
            { id: "cooking", label: "Cuisine & Gastronomie", description: "Techniques, Recettes" },
            { id: "music", label: "Musique", description: "Théorie, Instrument" },
            { id: "philosophy", label: "Philosophie", description: "Pensée, Éthique" },
        ]
    }
};

export const OnboardingWizard = () => {
    const { user, userProfile } = useAuth();
    const [step, setStep] = useState(1);
    const [isSaving, setIsSaving] = useState(false);
    const [selections, setSelections] = useState({
        domain: "",
        subDomain: "",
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
        if (step === 2 && domainSpecificSteps[selections.domain]) return selections.subDomain !== "";
        if (step === 3) return selections.level !== "";
        if (step === 4) return selections.time !== "";
        return true;
    };

    const handleCompleteOnboarding = async () => {
        if (!user) {
            // Unauthenticated user -> Proceed to step 4 (prompt signup)
            nextStep();
            return;
        }

        setIsSaving(true);
        try {
            const userRef = doc(db, "users", user.uid);

            // Note: Since useAuth redirects us here if userProfile exists but onboarding is false,
            // we should be safe to just update the doc. We'll use setDoc with merge just in case.
            await setDoc(userRef, {
                onboardingCompleted: true,
                preferences: { ...selections }
            }, { merge: true });

            // Successfully onboarded -> Go to dashboard
            router.push('/dashboard');

        } catch (error) {
            console.error("Failed to complete onboarding", error);
        } finally {
            setIsSaving(false);
        }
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
                        Étape {Math.min(step, 5)} sur 5
                    </span>
                    <div className="w-10 h-10" /> {/* Spacer */}
                </div>

                <div className="h-1.5 flex gap-2 w-full">
                    {[1, 2, 3, 4, 5].map((i) => (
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
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="w-full"
                        >
                            <div className="text-center mb-6">
                                <h2 className="text-2xl md:text-3xl font-extrabold mb-2 text-gray-900 tracking-tight">Que voulez-vous explorer ?</h2>
                                <p className="text-gray-500 text-sm md:text-base">Choisissez un domaine pour commencer à cartographier votre savoir.</p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
                                {domains.map((domain) => (
                                    <button
                                        key={domain.id}
                                        onClick={() => toggleSelect("domain", domain.id)}
                                        className={`relative p-3 flex flex-col items-center justify-center text-center gap-2 border rounded-xl transition-all duration-300 ${selections.domain === domain.id
                                            ? "border-primary/50 bg-primary/5 shadow-sm shadow-primary/10"
                                            : "border-gray-100/80 bg-white hover:border-gray-200 hover:shadow-sm"
                                            }`}
                                    >
                                        <div className={`p-2.5 rounded-lg flex-shrink-0 transition-colors ${selections.domain === domain.id ? "bg-primary text-white" : "bg-gray-50 text-gray-400 group-hover:text-primary"}`}>
                                            {domain.icon}
                                        </div>
                                        <div>
                                            <h3 className={`font-semibold text-sm ${selections.domain === domain.id ? "text-primary dark-blue" : "text-gray-800"}`}>{domain.label}</h3>
                                            <p className="text-[10px] text-gray-500 mt-0.5">{domain.desc}</p>
                                        </div>
                                        {selections.domain === domain.id && (
                                            <motion.div layoutId="outlineDomain" className="absolute inset-0 border border-primary/40 rounded-xl" />
                                        )}
                                    </button>
                                ))}
                            </div>

                            <div className="flex justify-end">
                                <Button
                                    onClick={() => {
                                        if (domainSpecificSteps[selections.domain]) {
                                            nextStep();
                                        } else {
                                            setStep(3); // Skip sub-domain if not available
                                        }
                                    }}
                                    disabled={!isCurrentStepValid()}
                                    className="rounded-xl px-8"
                                >
                                    Suivant
                                </Button>
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && domainSpecificSteps[selections.domain] && (
                        <motion.div
                            key="step2-domain"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="w-full"
                        >
                            <div className="text-center mb-6">
                                <h2 className="text-2xl md:text-3xl font-extrabold mb-2 text-gray-900 tracking-tight">
                                    {domainSpecificSteps[selections.domain].title}
                                </h2>
                                <p className="text-gray-500 text-sm md:text-base">
                                    {domainSpecificSteps[selections.domain].desc}
                                </p>
                            </div>
                            <div className="flex flex-col gap-2 max-w-xl mx-auto mb-6">
                                {domainSpecificSteps[selections.domain].options.map((option) => (
                                    <button
                                        key={option.id}
                                        onClick={() => toggleSelect("subDomain", option.id)}
                                        className={`p-4 px-5 text-left border rounded-xl transition-all flex items-center justify-between group relative overflow-hidden ${selections.subDomain === option.id
                                            ? "border-primary/50 bg-primary/5 shadow-sm shadow-primary/10"
                                            : "border-gray-100/80 bg-white hover:border-gray-200 hover:shadow-sm"
                                            }`}
                                    >
                                        <div className="relative z-10">
                                            <h3 className={`font-semibold text-sm mb-0.5 ${selections.subDomain === option.id ? "text-primary" : "text-gray-800"}`}>
                                                {option.label}
                                            </h3>
                                            <p className="text-xs text-gray-500">{option.description}</p>
                                        </div>
                                        <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors relative z-10 flex-shrink-0 ${selections.subDomain === option.id ? "bg-primary text-white" : "bg-gray-100 text-gray-400 group-hover:bg-gray-200"}`}>
                                            <ChevronRight className="w-3 h-3" />
                                        </div>
                                        {selections.subDomain === option.id && (
                                            <motion.div layoutId="outlineSubDomain" className="absolute inset-0 border border-primary/40 rounded-xl pointer-events-none" />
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

                    {step === 3 && ( // Step 3: Level Selection
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="w-full"
                        >
                            <div className="text-center mb-6">
                                <h2 className="text-2xl md:text-3xl font-extrabold mb-2 text-gray-900 tracking-tight">Quel est votre niveau actuel ?</h2>
                                <p className="text-gray-500 text-sm md:text-base">Cela nous aide à calibrer le point de départ de votre arbre.</p>
                            </div>
                            <div className="flex flex-col gap-2 max-w-xl mx-auto mb-6">
                                {levels.map((level) => (
                                    <button
                                        key={level.id}
                                        onClick={() => toggleSelect("level", level.id)}
                                        className={`p-4 px-5 text-left border rounded-xl transition-all flex items-center justify-between group relative overflow-hidden ${selections.level === level.id
                                            ? "border-primary/50 bg-primary/5 shadow-sm shadow-primary/10"
                                            : "border-gray-100/80 bg-white hover:border-gray-200 hover:shadow-sm"
                                            }`}
                                    >
                                        <div className="relative z-10">
                                            <h3 className={`font-semibold text-sm mb-0.5 ${selections.level === level.id ? "text-primary" : "text-gray-800"}`}>
                                                {level.label}
                                            </h3>
                                            <p className="text-xs text-gray-500">{level.description}</p>
                                        </div>
                                        <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors relative z-10 flex-shrink-0 ${selections.level === level.id ? "bg-primary text-white" : "bg-gray-100 text-gray-400 group-hover:bg-gray-200"}`}>
                                            <ChevronRight className="w-3 h-3" />
                                        </div>
                                        {selections.level === level.id && (
                                            <motion.div layoutId="outlineLevel" className="absolute inset-0 border border-primary/40 rounded-xl pointer-events-none" />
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

                    {step === 4 && ( // Step 4: Time Commitment
                        <motion.div
                            key="step4"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="w-full"
                        >
                            <div className="text-center mb-6">
                                <h2 className="text-2xl md:text-3xl font-extrabold mb-2 text-gray-900 tracking-tight">Combien de temps avez-vous ?</h2>
                                <p className="text-gray-500 text-sm md:text-base">L'IA générera des chapitres adaptés à votre rythme.</p>
                            </div>
                            <div className="flex flex-col gap-2 max-w-xl mx-auto mb-6">
                                {timeCommitments.map((time) => (
                                    <button
                                        key={time.id}
                                        onClick={() => toggleSelect("time", time.id)}
                                        className={`p-4 px-5 text-left border rounded-xl transition-all flex items-center justify-between group relative overflow-hidden ${selections.time === time.id
                                            ? "border-primary/50 bg-primary/5 shadow-sm shadow-primary/10"
                                            : "border-gray-100/80 bg-white hover:border-gray-200 hover:shadow-sm"
                                            }`}
                                    >
                                        <div className="relative z-10">
                                            <h3 className={`font-semibold text-sm mb-0.5 ${selections.time === time.id ? "text-primary" : "text-gray-800"}`}>
                                                {time.label}
                                            </h3>
                                            <p className="text-xs text-gray-500">{time.description}</p>
                                        </div>
                                        <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors relative z-10 flex-shrink-0 ${selections.time === time.id ? "bg-primary text-white" : "bg-gray-100 text-gray-400 group-hover:bg-gray-200"}`}>
                                            <ChevronRight className="w-3 h-3" />
                                        </div>
                                        {selections.time === time.id && (
                                            <motion.div layoutId="outlineTime" className="absolute inset-0 border border-primary/40 rounded-xl pointer-events-none" />
                                        )}
                                    </button>
                                ))}
                            </div>

                            <div className="flex justify-end max-w-xl mx-auto">
                                <Button
                                    onClick={handleCompleteOnboarding}
                                    disabled={!isCurrentStepValid() || isSaving}
                                    className="rounded-xl px-8 shadow-sm"
                                >
                                    {isSaving ? <Loader2 className="w-4 h-4 mr-2 text-white animate-spin" /> : null}
                                    {isSaving ? "Finalisation..." : (user ? "Terminer & Aller au Dashboard" : "Suivant")}
                                </Button>
                            </div>
                        </motion.div>
                    )}

                    {step === 5 && ( // Step 5: Generation/Signup Screen
                        <motion.div
                            key="step5"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="w-full flex flex-col items-center justify-center text-center py-10"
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

