"use client";

import { GraduationCap, BookOpen, Lightbulb, Trophy } from "lucide-react";

interface BannerProps {
    userName: string;
    domain: string;
}

export function Banner({ userName, domain }: BannerProps) {
    return (
        <div className="w-full mb-12 relative overflow-hidden bg-gradient-to-br from-primary/95 via-blue-700 to-indigo-900 rounded-[2.5rem] p-8 md:p-12 lg:p-14 shadow-2xl shadow-primary/30 text-white border border-white/10 min-h-[220px] flex items-center">
            {/* Decorative Icons in background */}
            <GraduationCap className="absolute -top-6 -left-6 w-32 h-32 text-white/5 -rotate-12 pointer-events-none" />
            <BookOpen className="absolute bottom-12 right-12 w-24 h-24 text-white/5 rotate-12 pointer-events-none" />
            <Lightbulb className="absolute top-1/2 right-1/4 w-16 h-16 text-white/10 animate-pulse pointer-events-none" />
            <Trophy className="absolute -bottom-8 left-1/3 w-28 h-28 text-white/5 pointer-events-none" />

            {/* Subtle organic background shapes */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

            <div className="relative z-10 flex flex-col text-center md:text-left w-full">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4 leading-tight selection:bg-white selection:text-primary">
                    Votre chemin vers <br className="hidden md:block" />
                    la maîtrise du <span className="underline underline-offset-[8px] decoration-blue-400/50 italic px-1">{domain}</span>
                </h2>
                <p className="text-lg md:text-xl lg:text-2xl text-blue-100 font-medium leading-relaxed max-w-4xl opacity-90">
                    Bienvenue, {userName}. <span className="text-white font-bold italic">Chaque leçon est une victoire.</span>
                </p>
            </div>
        </div>
    );
}
