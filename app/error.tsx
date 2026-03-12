"use client";

import { useEffect } from "react";
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Home, AlertTriangle, RefreshCcw } from 'lucide-react';

export default function ErrorPage({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    useEffect(() => {
        // Optionally log the error to an error reporting service
        console.error("Global Error Caught:", error);
    }, [error]);

    return (
        <div className="min-h-screen bg-gray-50/50 flex flex-col items-center justify-center font-sans relative overflow-hidden px-4">
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[800px] h-[800px] bg-red-400/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] bg-orange-400/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="bg-white/70 backdrop-blur-xl border border-gray-100 rounded-[2.5rem] p-8 md:p-12 shadow-[0_8px_40px_rgb(0,0,0,0.04)] w-full max-w-lg mx-auto text-center relative z-10">
                <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                    <AlertTriangle className="w-10 h-10" />
                </div>

                <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Oups !</h1>
                <h2 className="text-xl font-bold text-gray-800 mb-4">Quelque chose s'est mal passé.</h2>
                <p className="text-gray-500 mb-8 max-w-sm mx-auto text-sm">
                    Une erreur inattendue a perturbé votre apprentissage. Ne vous inquiétez pas, notre équipe est probablement déjà sur le coup.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Button
                        onClick={reset}
                        className="h-12 w-full sm:w-auto px-6 rounded-xl font-bold bg-primary hover:bg-dark-blue shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5"
                    >
                        <span className="flex items-center justify-center gap-2">
                            <RefreshCcw className="w-4 h-4" />
                            Réessayer
                        </span>
                    </Button>

                    <Link href="/" className="w-full sm:w-auto">
                        <Button variant="outline" className="h-12 w-full px-6 rounded-xl font-bold text-gray-700 hover:bg-gray-50 transition-all">
                            <span className="flex items-center justify-center gap-2">
                                <Home className="w-4 h-4" />
                                Accueil
                            </span>
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
