"use client";

import { useAuth } from "@/hooks/useAuth";
import { Loader2, TreePine, Map, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
    const { user, userProfile, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50/50">
                <Loader2 className="h-8 w-8 text-primary animate-spin" />
            </div>
        );
    }

    // Double check, though useAuth handles redirects
    if (!user || (!userProfile && !loading)) {
        return null;
    }

    return (
        <div className="min-h-screen bg-gray-50/30 pb-12">
            {/* Dashboard Header */}
            <div className="bg-white border-b border-gray-100 py-8 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Bonjour, {userProfile?.name || 'Explorateur'} 👋</h1>
                        <p className="text-gray-500 mt-1">Prêt à reprendre l'expansion de votre arbre de compétences ?</p>
                    </div>
                    <div className="flex gap-3">
                        <Button variant="outline" className="rounded-xl font-bold bg-white h-11 border-gray-200 text-gray-700 hover:bg-gray-50">
                            Explorer
                        </Button>
                        <Button className="rounded-xl font-bold bg-primary hover:bg-dark-blue text-white h-11 shadow-md shadow-primary/20 transition-all hover:-translate-y-0.5">
                            <span className="flex items-center gap-2">Continuer <ArrowRight className="w-4 h-4" /></span>
                        </Button>
                    </div>
                </div>
            </div>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

                {/* Placeholder for Active Skill Tree */}
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2"><Map className="w-5 h-5 text-primary" /> Mon Parcours Actuel</h2>
                        <Link href="#" className="text-sm font-semibold text-primary hover:text-dark-blue transition-colors">
                            Voir l'arbre complet &rarr;
                        </Link>
                    </div>

                    <div className="bg-white border border-gray-100 rounded-[2rem] p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.03)] relative overflow-hidden group hover:border-primary/20 transition-all">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors pointer-events-none" />

                        <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start md:items-center">
                            <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                                <TreePine className="w-8 h-8" />
                            </div>

                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-1">
                                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase tracking-wide">En cours</span>
                                    <span className="flex items-center gap-1 text-xs font-semibold text-gray-500"><Clock className="w-3 h-3" /> Modifié hier</span>
                                </div>
                                <h3 className="text-2xl font-extrabold text-gray-900 mb-2">Maîtrise de {userProfile?.preferences?.domain || 'Votre Domaine'}</h3>
                                <p className="text-gray-500 text-sm max-w-xl">
                                    Vous avez complété 3 compétences fondamentales. Le prochain nœud à débloquer vous attend.
                                </p>
                            </div>

                            <div className="w-full md:w-auto mt-4 md:mt-0">
                                <div className="flex flex-col items-center md:items-end gap-2">
                                    <span className="text-sm font-bold text-gray-700">Progression</span>
                                    <div className="flex items-center gap-3">
                                        <span className="text-2xl font-black text-primary">15%</span>
                                        <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-primary rounded-full" style={{ width: '15%' }} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

            </main>
        </div>
    );
}
