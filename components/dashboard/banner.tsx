"use client";

interface BannerProps {
    userName: string;
    domain: string;
}

export function Banner({ userName, domain }: BannerProps) {
    return (
        <div className="w-full mb-12 relative overflow-hidden bg-gradient-to-r from-blue-700 to-indigo-800 rounded-[2.5rem] p-8 md:p-14 shadow-2xl shadow-blue-900/20 text-white border border-white/5 min-h-[200px] flex flex-col justify-center">
            {/* Soft Ambient Glow */}
            <div className="absolute top-0 right-0 w-[40%] h-full bg-blue-400/10 blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[40%] h-full bg-indigo-400/10 blur-[100px] pointer-events-none" />

            <div className="relative z-10 max-w-4xl">
                <p className="text-blue-200 font-semibold mb-4 text-sm md:text-base tracking-[0.2em] uppercase">
                    Bonjour, {userName}
                </p>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                    Prendre le contrôle <br /> de <span className="text-blue-300 italic">{domain}</span>
                </h2>
                <div className="mt-8 flex items-center gap-2">
                    <div className="h-1 w-12 bg-blue-400 rounded-full" />
                    <p className="text-blue-100 text-sm md:text-lg font-medium opacity-80">
                        Votre parcours sur-mesure est prêt.
                    </p>
                </div>
            </div>
        </div>
    );
}
