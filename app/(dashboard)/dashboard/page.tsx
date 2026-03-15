"use client"

import { useAuth } from "@/hooks/useAuth";
import { useSkillTree } from "@/hooks/useSkillTree";
import { Loader2, ChevronRight, CheckCircle2, Clock } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Banner } from "@/components/dashboard/banner";
import { StatsCards } from "@/components/dashboard/stats-cards";

export default function DashboardPage() {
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
    const firstIncompleteSkill = skillTree?.skills?.find(s => s.status === 'unlocked' || s.status === 'in-progress');

    return (
        <div className="flex-1 flex flex-col min-h-screen bg-white overflow-x-hidden relative w-full pb-20">
            {/* Professional Minimal Header */}
            <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 py-4 px-6 sticky top-0 z-50 flex items-center">
                <span className="text-sm font-black tracking-tighter text-blue-600 uppercase">Tableau de Bord</span>
            </header>

            <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 space-y-12">

                {/* Simplified & Beautiful Banner */}
                <Banner
                    userName={userProfile.name}
                    domain={skillTree?.goal || userProfile.preferences?.domain || 'votre domaine'}
                />

                {/* Redesigned Stats Overview */}
                <StatsCards
                    progress={progressPerc}
                    skillsCount={totalSkills}
                    completedCount={completedSkills}
                    currentLesson={firstIncompleteSkill?.title}
                />

                {/* Skills/Modules Progress Section */}
                <section className="space-y-6">
                    <div className="flex items-center justify-between px-2">
                        <div>
                            <h2 className="text-2xl font-black text-gray-900 tracking-tight">Vos Modules</h2>
                            <p className="text-gray-500 text-sm">Suivez votre évolution étape par étape.</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {skillTree?.skills?.map((skill, idx) => {
                            const isCompleted = skill.status === 'completed';
                            const isLocked = skill.status === 'locked';
                            const isCurrent = skill.status === 'unlocked' || skill.status === 'in-progress';

                            return (
                                <div
                                    key={skill.id}
                                    className={`p-6 rounded-[2rem] border transition-all duration-300 flex flex-col gap-4 group ${isCurrent
                                        ? 'border-blue-100 bg-blue-50/20 shadow-sm'
                                        : isCompleted
                                            ? 'border-gray-100 bg-white opacity-80'
                                            : 'border-gray-50 bg-gray-50/30 opacity-60'
                                        }`}
                                >
                                    <div className="flex justify-between items-start">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2">
                                                <span className={`text-[10px] font-black uppercase tracking-widest ${isCurrent ? 'text-blue-600' : 'text-gray-400'}`}>
                                                    Module {idx + 1}
                                                </span>
                                                {isCompleted && <CheckCircle2 className="w-3 h-3 text-green-500" />}
                                            </div>
                                            <h3 className={`text-lg font-bold ${isLocked ? 'text-gray-500' : 'text-gray-900'}`}>
                                                {skill.title}
                                            </h3>
                                        </div>
                                        <div className={`p-2 rounded-xl ${isCurrent ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                                            {isLocked ? <Clock className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full transition-all duration-1000 ${isCompleted ? 'bg-green-500 w-full' : isCurrent ? 'bg-blue-600 w-1/3 shadow-[0_0_10px_rgba(37,99,235,0.3)]' : 'w-0'}`}
                                            />
                                        </div>
                                        <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-gray-400">
                                            <span>{isCompleted ? 'Terminé' : isCurrent ? 'En cours' : 'À venir'}</span>
                                            <span>{isCompleted ? '100%' : isCurrent ? '33%' : '0%'}</span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>
            </main>
        </div>
    );
}
