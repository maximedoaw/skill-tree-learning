"use client";

import { motion } from "framer-motion";
import { Target, Zap, Clock, Trophy, ChevronRight } from "lucide-react";

interface StatsCardsProps {
    progress: number;
    currentLesson?: string;
    skillsCount: number;
    completedCount: number;
}

export function StatsCards({ progress, currentLesson, skillsCount, completedCount }: StatsCardsProps) {
    const stats = [
        {
            label: "Progression",
            value: `${progress}%`,
            subline: `${completedCount}/${skillsCount} acquis`,
            icon: Target,
            color: "text-blue-600",
            bg: "bg-blue-50/50",
            borderColor: "group-hover:border-blue-200"
        },
        {
            label: "En cours",
            value: currentLesson || "Débuter",
            subline: "Votre prochaine étape",
            icon: Zap,
            color: "text-blue-500",
            bg: "bg-gray-50/80",
            borderColor: "group-hover:border-blue-100"
        },
        {
            label: "Objectif",
            value: "Maîtrise",
            subline: "Prévu en 12h",
            icon: Clock,
            color: "text-blue-400",
            bg: "bg-gray-50/80",
            borderColor: "group-hover:border-blue-100"
        },
        {
            label: "Victoires",
            value: completedCount.toString(),
            subline: "Modules finis",
            icon: Trophy,
            color: "text-blue-700",
            bg: "bg-blue-50/30",
            borderColor: "group-hover:border-blue-200"
        }
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-7xl">
            {stats.map((stat, index) => (
                <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`group p-6 rounded-[2rem] bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-100 transition-all duration-300 flex flex-col justify-between min-h-[160px]`}
                >
                    <div className="flex justify-between items-start mb-4">
                        <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color} transition-colors duration-300`}>
                            <stat.icon className="w-5 h-5" />
                        </div>
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                            <ChevronRight className="w-4 h-4 text-gray-300" />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.15em]">
                            {stat.label}
                        </p>
                        <h3 className="text-xl font-extrabold text-gray-900 leading-tight line-clamp-2 min-h-[1.5em]">
                            {stat.value}
                        </h3>
                        <p className="text-xs text-gray-500 font-medium">
                            {stat.subline}
                        </p>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
