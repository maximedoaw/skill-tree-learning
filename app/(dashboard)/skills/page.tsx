"use client"

import { useAuth } from "@/hooks/useAuth";
import { useSkillTree } from "@/hooks/useSkillTree";
import { Loader2, Trees } from "lucide-react";
import { Banner } from "@/components/dashboard/banner";
import { SkillTree } from "@/components/dashboard/skill-tree";
import { StatsCards } from "@/components/dashboard/stats-cards";

export default function SkillsPage() {
    const { user, userProfile, loading: authLoading } = useAuth();
    const { skillTree, loading: treeLoading, generating } = useSkillTree();

    if (authLoading || treeLoading || generating) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center min-h-screen bg-white">
                <div className="relative">
                    <div className="absolute inset-0 bg-blue-100/50 blur-2xl rounded-full" />
                    <Loader2 className="w-12 h-12 text-blue-600 animate-spin relative z-10" />
                </div>
                <h2 className="mt-6 text-xl font-bold text-gray-900 tracking-tight">
                    {generating ? "Nous sculptons votre parcours..." : "Chargement..."}
                </h2>
            </div>
        );
    }

    if (!user || (!userProfile)) {
        return null;
    }

    const totalSkills = skillTree?.skills?.length || 1;
    const completedSkills = skillTree?.skills?.filter(s => s.status === 'completed').length || 0;
    const progressPerc = skillTree?.skills ? Math.round((completedSkills / totalSkills) * 100) : 0;

    return (
        <div className="flex-1 flex flex-col min-h-screen bg-white">
            <main className="max-w-7xl mx-auto w-full px-6 py-12 space-y-12">
                <Banner
                    userName={userProfile?.name || "Apprenti"}
                    domain={skillTree?.goal || "Prêt à apprendre ?"}
                />
                <StatsCards progress={0} skillsCount={0} completedCount={0} />

                <section className="space-y-6">
                    <div className="flex items-center justify-between px-2">
                        <div className="space-y-1">
                            <h2 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                                <Trees className="w-6 h-6 text-blue-600" />
                                Votre Arbre de Compétences
                            </h2>
                            <p className="text-sm font-black text-blue-600 uppercase tracking-widest opacity-60">Visualisation Interactive</p>
                        </div>
                    </div>

                    <div className="relative p-8 md:p-12 bg-linear-to-b from-gray-50/50 to-white rounded-[3rem] border border-gray-100 shadow-xl shadow-gray-200/20 overflow-visible">
                        <SkillTree
                            skills={skillTree?.skills || []}
                            progress={0}
                        />
                    </div>
                </section>
            </main>
        </div>
    );
}
