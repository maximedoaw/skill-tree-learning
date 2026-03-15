"use client";

import { useAuth } from "@/hooks/useAuth";
import { useSkillTree } from "@/hooks/useSkillTree";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { Loader2, ChevronLeft, ChevronRight, BookOpen, Layers, CheckCircle2 } from "lucide-react";
import { MarkdownViewer } from "@/components/dashboard/markdown-viewer";
import { AnimatePresence, motion } from "framer-motion";
import { useState, useEffect, useMemo } from "react";
import { useProgress } from "@/hooks/useProgress";

export default function LessonDetailPage() {
    const { skillId } = useParams();
    const router = useRouter();
    const searchParams = useSearchParams();
    const { skillTree, loading } = useSkillTree();
    const { userProfile } = useAuth();
    const { completeLesson, getNextLessonId, updating } = useProgress();

    const [showIntro, setShowIntro] = useState(true);

    // Find the lesson
    const lesson = useMemo(() => {
        return skillTree?.skills
            ?.flatMap(s => s.lessons || [])
            ?.find(l => l.id === skillId);
    }, [skillTree, skillId]);

    const sections = lesson?.sections || [];
    const activeSectionId = searchParams.get("section") || sections[0]?.id || null;
    const activeSection = sections.find(s => s.id === activeSectionId) || sections[0];
    const activeSectionIndex = sections.findIndex(s => s.id === activeSectionId);

    // Subtle intro animation
    useEffect(() => {
        if (!loading && lesson) {
            const timer = setTimeout(() => setShowIntro(false), 1800);
            return () => clearTimeout(timer);
        }
    }, [loading, lesson]);

    const goToSection = (sectionId: string) => {
        router.replace(`/skills/${skillId}?section=${sectionId}`, { scroll: false });
    };

    if (loading) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center min-h-screen">
                <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
            </div>
        );
    }

    if (!lesson) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center min-h-screen p-8 text-center">
                <h1 className="text-2xl font-black text-gray-900 mb-6">Leçon introuvable.</h1>
                <button
                    onClick={() => router.push('/skills')}
                    className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 transition-all"
                >
                    Retour à l'Arbre
                </button>
            </div>
        );
    }

    // Subtle intro fade — Light Mode
    if (showIntro) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center min-h-screen bg-white">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center gap-6 text-center px-8"
                >
                    <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center">
                        <BookOpen className="w-8 h-8 text-blue-600" />
                    </div>
                    <h1 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight max-w-2xl">
                        {lesson.title}
                    </h1>
                    <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">
                        {sections.length} sections · Chargement
                    </p>
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        className="h-1 bg-blue-600 rounded-full max-w-xs"
                    />
                </motion.div>
            </div>
        );
    }

    // Fallback: if no sections, render raw content
    const currentContent = activeSection?.content || lesson.content || "*Aucun contenu disponible pour le moment.*";

    return (
        <div className="flex-1 flex min-h-screen bg-white">
            {/* Section Navigation Sidebar */}
            <aside className="hidden lg:flex flex-col w-72 border-r border-gray-100 bg-gray-50/50 sticky top-0 h-screen overflow-y-auto">
                <div className="p-6 border-b border-gray-100">
                    <button
                        onClick={() => router.push('/skills')}
                        className="flex items-center gap-2 text-gray-400 hover:text-blue-600 text-sm font-bold transition-colors"
                    >
                        <ChevronLeft className="w-4 h-4" />
                        Retour au parcours
                    </button>
                </div>

                <div className="p-6">
                    <div className="flex items-center gap-2 mb-6">
                        <Layers className="w-4 h-4 text-blue-600" />
                        <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em]">Sections</span>
                    </div>
                    <nav className="space-y-1">
                        {sections.map((section, idx) => (
                            <button
                                key={section.id}
                                onClick={() => goToSection(section.id)}
                                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-all flex items-start gap-3 ${section.id === activeSectionId
                                    ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                                    : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                                    }`}
                            >
                                <span className={`mt-0.5 w-5 h-5 rounded-lg flex items-center justify-center text-[10px] font-black flex-shrink-0 ${section.id === activeSectionId ? "bg-white/20 text-white" : "bg-gray-200/50 text-gray-400"
                                    }`}>
                                    {idx + 1}
                                </span>
                                <span className="leading-snug">{section.title}</span>
                            </button>
                        ))}
                    </nav>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-y-auto">
                {/* Mobile Compact Header */}
                <div className="lg:hidden sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-gray-100 px-4 py-3 flex items-center gap-3">
                    <button onClick={() => router.push('/skills')} className="p-2 hover:bg-gray-100 rounded-xl text-gray-400">
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    <div className="flex-1 min-w-0">
                        <p className="text-xs font-black text-blue-600 uppercase tracking-widest truncate">{lesson.title}</p>
                        <p className="text-[10px] text-gray-400 font-bold">Section {activeSectionIndex + 1}/{sections.length}</p>
                    </div>
                </div>

                {/* Mobile Section Nav */}
                <div className="lg:hidden flex gap-2 px-4 py-3 overflow-x-auto border-b border-gray-50 bg-gray-50/30">
                    {sections.map((section, idx) => (
                        <button
                            key={section.id}
                            onClick={() => goToSection(section.id)}
                            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${section.id === activeSectionId
                                ? "bg-blue-600 text-white"
                                : "bg-gray-100 text-gray-500"
                                }`}
                        >
                            {idx + 1}. {section.title}
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <main className="flex-1 max-w-4xl mx-auto w-full px-6 md:px-12 py-12">
                    {/* Section Title */}
                    {activeSection && (
                        <motion.div
                            key={`title-${activeSectionId}`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mb-10 pb-6 border-b border-gray-100"
                        >
                            <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em] mb-2">
                                Section {activeSectionIndex + 1} sur {sections.length}
                            </p>
                            <h1 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
                                {activeSection.title}
                            </h1>
                        </motion.div>
                    )}

                    {/* Markdown Content */}
                    <motion.div
                        key={`content-${activeSectionId}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                    >
                        <MarkdownViewer content={currentContent} />
                    </motion.div>

                    {/* Section Navigation Footer */}
                    {sections.length > 1 && (
                        <div className="flex items-center justify-between mt-16 pt-8 border-t border-gray-100">
                            {activeSectionIndex > 0 ? (
                                <button
                                    onClick={() => goToSection(sections[activeSectionIndex - 1].id)}
                                    className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gray-50 hover:bg-gray-100 text-gray-600 font-bold text-sm transition-all"
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                    {sections[activeSectionIndex - 1].title}
                                </button>
                            ) : <div />}

                            {activeSectionIndex < sections.length - 1 ? (
                                <button
                                    onClick={() => goToSection(sections[activeSectionIndex + 1].id)}
                                    className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-sm transition-all shadow-lg shadow-blue-200"
                                >
                                    {sections[activeSectionIndex + 1].title}
                                    <ChevronRight className="w-4 h-4" />
                                </button>
                            ) : (
                                <button
                                    disabled={updating}
                                    onClick={async () => {
                                        await completeLesson(skillId as string);
                                        const nextId = getNextLessonId(skillId as string);
                                        if (nextId) {
                                            router.push(`/skills/${nextId}`);
                                        } else {
                                            router.push('/skills');
                                        }
                                    }}
                                    className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-green-600 hover:bg-green-700 text-white font-black text-sm transition-all shadow-lg shadow-green-200 disabled:opacity-50"
                                >
                                    <CheckCircle2 className="w-4 h-4" />
                                    {updating ? "Validation..." : "Leçon Terminée"}
                                </button>
                            )}
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
