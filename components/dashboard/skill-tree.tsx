"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Lock, Flame, BookOpen } from "lucide-react";
import { CircleFlag } from 'react-circle-flags';
import { Skill, Lesson } from "@/types";

interface SkillTreeProps {
    skills: Skill[];
    progress: number;
}

export function SkillTree({ skills, progress }: SkillTreeProps) {
    // Flatten all lessons into a single sequence for the path
    const allItems = skills.flatMap(skill => {
        return skill.lessons?.map((lesson, lIndex) => ({
            ...lesson,
            skillTitle: skill.title,
            isFirstInSkill: lIndex === 0,
            skillIndex: skills.indexOf(skill),
            status: skill.status // For now simplify status logic
        })) || [];
    });

    // Snaking offsets logic
    const getOffsets = (index: number) => {
        // 0, 110, 180, 110, 0, -110, -180, -110 ...
        const pattern = [0, 110, 180, 110, 0, -110, -180, -110];
        return pattern[index % pattern.length];
    };

    const nodeInterval = 220;
    const nodeCenterOffset = 64;

    return (
        <div className="relative w-full max-w-[800px] flex flex-col items-center py-10 min-h-[800px]">

            {/* Winding SVG Background Line */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-visible flex justify-center">
                <svg className="w-full h-full overflow-visible">
                    <defs>
                        <filter id="zigzagShadow" x="-20%" y="-20%" width="140%" height="140%">
                            <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
                            <feOffset dx="0" dy="4" result="offsetblur" />
                            <feComponentTransfer>
                                <feFuncA type="linear" slope="0.08" />
                            </feComponentTransfer>
                            <feMerge>
                                <feMergeNode />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                    </defs>

                    <g filter="url(#zigzagShadow)">
                        {allItems.map((_, index) => {
                            if (index === allItems.length - 1) return null;

                            const startX = getOffsets(index) + 400; // Center is 400 of 800
                            const endX = getOffsets(index + 1) + 400;

                            const startY = index * nodeInterval + nodeCenterOffset;
                            const endY = (index + 1) * nodeInterval + nodeCenterOffset;

                            return (
                                <path
                                    key={`path-${index}`}
                                    d={`M ${startX} ${startY} C ${startX} ${startY + 140}, ${endX} ${endY - 140}, ${endX} ${endY}`}
                                    fill="none"
                                    stroke="#E2E8F0"
                                    strokeWidth="20"
                                    strokeLinecap="round"
                                />
                            );
                        })}
                    </g>
                </svg>
            </div>

            {/* Nodes representing Lessons */}
            {allItems.map((item, index) => {
                const offset = getOffsets(index);
                const isCompleted = item.isCompleted;
                const isCurrent = !isCompleted && (index === 0 || allItems[index - 1].isCompleted);

                // Flag logic or icon logic
                const flagCodes = ["us", "gb", "fr", "jp", "de", "es", "ca", "it", "kr", "br", "nl", "se"];
                const countryCode = flagCodes[item.skillIndex % flagCodes.length];

                return (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                        className="relative z-10 flex flex-col items-center mb-28 last:mb-0 w-full"
                        style={{ transform: `translateX(${offset}px)` }}
                    >
                        {/* Skill Title Badge (only for first lesson of a skill) */}
                        {item.isFirstInSkill && (
                            <div className="absolute -top-12 flex flex-col items-center">
                                <span className="bg-gray-100 text-gray-400 text-[10px] font-black uppercase tracking-[0.3em] px-3 py-1 rounded-full mb-2 border border-gray-200/50">
                                    Unité {item.skillIndex + 1}
                                </span>
                                <h3 className="text-sm font-bold text-gray-500 whitespace-nowrap opacity-60">
                                    {item.skillTitle}
                                </h3>
                            </div>
                        )}

                        {/* The Node Circle */}
                        <div className={`relative group w-20 h-20 md:w-24 md:h-24 rounded-full border-[8px] flex items-center justify-center transition-all duration-300 transform
                          ${isCurrent
                                ? 'border-primary bg-white cursor-pointer shadow-[0_15px_30px_-5px_rgba(37,99,235,0.3)] ring-4 ring-primary/10 hover:scale-110 active:scale-95'
                                : isCompleted
                                    ? 'border-green-400 bg-white'
                                    : 'border-gray-200 bg-gray-50 opacity-60 grayscale'
                            }`}
                        >
                            <div className="w-[80%] h-[80%] rounded-full overflow-hidden flex items-center justify-center bg-gray-50 border border-gray-100 shadow-inner">
                                {item.isFirstInSkill ? (
                                    <CircleFlag countryCode={countryCode} className="w-[130%] h-[130%] object-cover opacity-90" />
                                ) : (
                                    <BookOpen className={`w-8 h-8 ${isCurrent ? 'text-primary' : 'text-gray-300'}`} />
                                )}
                            </div>

                            {/* Status Badge */}
                            <div className={`absolute -bottom-1 -right-1 w-9 h-9 rounded-full border-4 border-white flex items-center justify-center shadow-lg transform transition-all duration-300
                ${isCurrent ? 'bg-orange-500 text-white scale-110 animate-pulse' : isCompleted ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-500'}`}
                            >
                                {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : isCurrent ? <Flame className="w-5 h-5 fill-white" /> : <Lock className="w-4 h-4" />}
                            </div>
                        </div>

                        {/* Label below Node */}
                        <div className="absolute top-[108%] flex flex-col items-center pointer-events-none w-[300px]">
                            <motion.div
                                className={`px-4 py-1.5 rounded-xl bg-white border shadow-md text-center
                                  ${isCurrent ? 'border-primary/20 text-primary bg-primary/5' : isCompleted ? 'border-green-50 text-gray-900 font-semibold' : 'border-gray-50 text-gray-400 font-medium'}`}
                            >
                                <h4 className="text-xs md:text-sm font-bold tracking-tight leading-tight">
                                    {item.title}
                                </h4>
                            </motion.div>
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
}
