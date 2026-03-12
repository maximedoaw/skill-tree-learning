"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Home, Compass } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-gray-50/50 flex flex-col items-center justify-center font-sans relative overflow-hidden px-4">
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] bg-blue-400/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="bg-white/70 backdrop-blur-xl border border-gray-100 rounded-[2.5rem] p-8 md:p-12 shadow-[0_8px_40px_rgb(0,0,0,0.04)] w-full max-w-lg mx-auto text-center relative z-10">
                <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                    <Compass className="w-10 h-10" />
                </div>

                <h1 className="text-6xl font-extrabold text-gray-900 mb-4 tracking-tight">404</h1>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Chemin introuvable</h2>
                <p className="text-gray-500 mb-8 max-w-sm mx-auto">
                    Il semblerait que vous vous soyez aventuré hors de votre arbre de compétences. Explorons de nouvelles voies !
                </p>

                <Link href="/">
                    <Button className="h-12 w-full sm:w-auto px-8 rounded-xl font-bold bg-primary hover:bg-dark-blue shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5">
                        <span className="flex items-center justify-center gap-2">
                            <Home className="w-4 h-4" />
                            Retour à l'accueil
                        </span>
                    </Button>
                </Link>
            </div>
        </div>
    );
}
