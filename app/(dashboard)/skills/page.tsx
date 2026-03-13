"use client";

import { useAuth } from "@/hooks/useAuth";
import { Loader2 } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";

export default function SkillsPage() {
    const { user, userProfile, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50/50">
                <Loader2 className="h-8 w-8 text-primary animate-spin" />
            </div>
        );
    }

    if (!user || (!userProfile && !loading)) {
        return null;
    }

    return (
        <div className="flex-1 flex flex-col min-h-screen bg-gray-50/30 overflow-x-hidden relative w-full pb-12">
            <div className="bg-white border-b border-gray-100 py-6 px-4 md:py-8 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <SidebarTrigger className="flex md:hidden" />
                        <div>
                            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">Mon Arbre - {userProfile?.preferences?.domain || 'Global'} 🌳</h1>
                            <p className="text-gray-500 mt-1 text-sm md:text-base">Visualisez votre progression et vos prochaines étapes.</p>
                        </div>
                    </div>
                </div>
            </div>

            <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-8">
                <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm mt-10">
                    <h2 className="text-xl font-bold text-gray-700">Votre arbre interactif apparaîtra ici.</h2>
                </div>
            </main>
        </div>
    );
}
