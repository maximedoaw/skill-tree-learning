"use client"

import { useAuth } from "@/hooks/useAuth";
import { useSkillTree } from "@/hooks/useSkillTree";
import { Loader2 } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Banner } from "@/components/dashboard/banner";
import { SkillTree } from "@/components/dashboard/skill-tree";

export default function DashboardPage() {
    const { user, userProfile, loading: authLoading } = useAuth();
    const { skillTree, loading: treeLoading, generating } = useSkillTree();

    if (authLoading || treeLoading || generating) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center min-h-screen bg-gray-50/50">
                <div className="relative">
                    <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
                    <div className="w-20 h-20 bg-white border-4 border-primary/20 text-primary rounded-full flex items-center justify-center mb-6 relative z-10 shadow-lg">
                        <Loader2 className="w-10 h-10 animate-spin" />
                    </div>
                </div>
                <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">
                    {generating ? "Génération de votre Univers IA..." : "Chargement en cours..."}
                </h2>
                {generating && (
                    <p className="text-gray-500 mt-2 text-sm max-w-sm text-center">
                        Notre IA analyse vos préférences pour concevoir un arbre de compétences parfaitement adapté.
                    </p>
                )}
            </div>
        );
    }

    if (!user || (!userProfile)) {
        return null;
    }

    const firstIncompleteSkill = skillTree?.skills?.find(s => s.status === 'unlocked' || s.status === 'in-progress');
    const totalSkills = skillTree?.skills?.length || 1;
    const completedSkills = skillTree?.skills?.filter(s => s.status === 'completed').length || 0;
    const progressPerc = skillTree?.skills ? Math.round((completedSkills / totalSkills) * 100) : 0;

    return (
        <div className="flex-1 flex flex-col min-h-screen bg-gray-50/30 overflow-x-hidden relative w-full pb-12">
            {/* Dashboard Header with Sidebar Toggle (Always visible) */}
            <div className="bg-white/80 backdrop-blur-md border-b border-gray-100 py-4 px-4 sticky top-0 z-50">
                <div className="flex items-center gap-4 max-w-7xl mx-auto">
                    <SidebarTrigger />
                    <div className="h-6 w-px bg-gray-200 hidden md:block" />
                    <h1 className="text-xl font-bold text-gray-900 tracking-tight">skilltree</h1>
                </div>
            </div>

            <main className="max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col items-center">

                {/* Elegant Minimal Banner */}
                <Banner
                    userName={userProfile.name}
                    domain={skillTree?.goal || userProfile.preferences?.domain || 'votre domaine'}
                />

                {/* The Skill Tree Component */}
                <div className="w-full flex justify-center mt-8">
                    <SkillTree
                        skills={skillTree?.skills || []}
                        progress={progressPerc}
                    />
                </div>
            </main>
        </div>
    );
}
