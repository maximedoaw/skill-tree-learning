"use client";

import { motion } from "framer-motion";
import { useRef, useState, useLayoutEffect } from "react";
import { CheckCircle2, Lock, Flame } from "lucide-react";
import { SkillCircle } from "./skill-circle";
import { Skill, Lesson } from "@/types";
import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";

interface SkillTreeProps {
    skills: Skill[];
    progress: number;
}

// ─── SHARED PATH MATH ────────────────────────────────────────────────────────
// SVG_WIDTH is the logical coordinate space the path is drawn in.
// DOM nodes must be placed at (svgCoord * scale) to match exactly.
const PATTERN = [0, 110, 180, 110, 0, -110, -180, -110] as const;
const NODE_INTERVAL = 220;
const NODE_RADIUS = 48;
const SVG_WIDTH = 800;
const CENTER_X = SVG_WIDTH / 2;

function getOffsetX(index: number): number {
    return PATTERN[index % PATTERN.length];
}

// SVG-space coordinates of a node centre
function nodeCenterSVG(index: number) {
    return {
        cx: CENTER_X + getOffsetX(index),
        cy: index * NODE_INTERVAL + NODE_RADIUS,
    };
}
// ─────────────────────────────────────────────────────────────────────────────

export function SkillTree({ skills, progress }: SkillTreeProps) {
    const { userProfile } = useAuth();
    const domain = userProfile?.preferences?.domain || "other";

    // Measure the real rendered width of the container so we can compute
    // exactly how much the SVG viewBox is scaled down.
    const containerRef = useRef<HTMLDivElement>(null);
    const [scale, setScale] = useState(1);

    useLayoutEffect(() => {
        const update = () => {
            if (containerRef.current) {
                const realWidth = containerRef.current.getBoundingClientRect().width;
                setScale(realWidth / SVG_WIDTH);
            }
        };
        update();
        const ro = new ResizeObserver(update);
        if (containerRef.current) ro.observe(containerRef.current);
        return () => ro.disconnect();
    }, []);

    const allItems = skills.flatMap(skill =>
        (skill.lessons ?? []).map((lesson, lIndex) => ({
            ...lesson,
            skillTitle: skill.title,
            isFirstInSkill: lIndex === 0,
            skillIndex: skills.indexOf(skill),
        }))
    );

    const totalHeightSVG = allItems.length * NODE_INTERVAL + 160;
    const totalHeightDOM = totalHeightSVG * scale;

    return (
        <div
            ref={containerRef}
            className="relative w-full max-w-[800px] mx-auto flex flex-col items-center py-10 overflow-visible"
            style={{ minHeight: `${totalHeightDOM}px` }}
        >
            {/* ── Winding road SVG — fills the container width, scales height proportionally ── */}
            <svg
                className="absolute inset-0 w-full overflow-visible pointer-events-none"
                style={{ height: totalHeightDOM }}
                viewBox={`0 0 ${SVG_WIDTH} ${totalHeightSVG}`}
                preserveAspectRatio="xMidYMin meet"
            >
                <defs>
                    {/* Outer glow / shadow on the road */}
                    <filter id="roadShadow" x="-20%" y="-5%" width="140%" height="110%">
                        <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="blur" />
                        <feOffset dx="0" dy="6" result="offsetBlur" />
                        <feFlood floodColor="#94a3b8" floodOpacity="0.18" result="color" />
                        <feComposite in="color" in2="offsetBlur" operator="in" result="shadow" />
                        <feMerge>
                            <feMergeNode in="shadow" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                <g filter="url(#roadShadow)">
                    {allItems.map((_, i) => {
                        if (i === allItems.length - 1) return null;
                        const { cx: x0, cy: y0 } = nodeCenterSVG(i);
                        const { cx: x1, cy: y1 } = nodeCenterSVG(i + 1);

                        return (
                            <path
                                key={`road-${i}`}
                                d={`M ${x0} ${y0} C ${x0} ${y0 + 140}, ${x1} ${y1 - 140}, ${x1} ${y1}`}
                                fill="none"
                                stroke="#E2E8F0"
                                strokeWidth="22"
                                strokeLinecap="round"
                            />
                        );
                    })}

                    {/* Dashed centre line — makes it look like a real road */}
                    {allItems.map((_, i) => {
                        if (i === allItems.length - 1) return null;
                        const { cx: x0, cy: y0 } = nodeCenterSVG(i);
                        const { cx: x1, cy: y1 } = nodeCenterSVG(i + 1);

                        return (
                            <path
                                key={`dash-${i}`}
                                d={`M ${x0} ${y0} C ${x0} ${y0 + 140}, ${x1} ${y1 - 140}, ${x1} ${y1}`}
                                fill="none"
                                stroke="#CBD5E1"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeDasharray="8 14"
                            />
                        );
                    })}
                </g>
            </svg>

            {/* ── Nodes ── */}
            {allItems.map((item, index) => {
                // SVG-space centre → multiply by scale → real DOM pixels
                const { cx: cxSVG, cy: cySVG } = nodeCenterSVG(index);
                const domX = cxSVG * scale;
                const domY = cySVG * scale;

                const isCompleted = item.isCompleted;
                const isCurrent = !isCompleted && (index === 0 || allItems[index - 1].isCompleted);
                const isLocked = !isCompleted && !isCurrent;

                const labelSide: "right" | "left" =
                    getOffsetX(index) >= 0 ? "right" : "left";

                const NodeWrapper = isLocked ? "div" : Link;

                return (
                    <motion.div
                        key={`${item.id}-${index}`}
                        initial={{ opacity: 0, scale: 0.6 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.04, type: "spring", stiffness: 200, damping: 18 }}
                        className="absolute z-10 flex flex-col items-center pointer-events-none"
                        style={{
                            // Exact pixel match with the SVG path point
                            left: domX,
                            top: domY,
                            transform: "translate(-50%, -50%)",
                        }}
                    >
                        <div className="pointer-events-auto flex flex-col items-center relative">

                            {/* ── Unit badge ── */}
                            {item.isFirstInSkill && (
                                <div className="absolute flex flex-col items-center"
                                    style={{ bottom: "calc(100% + 24px)", whiteSpace: "nowrap" }}
                                >
                                    <span className="bg-slate-100 text-slate-400 text-[9px] font-black uppercase tracking-[0.25em] px-2.5 py-1 rounded-full mb-1">
                                        Unit {item.skillIndex + 1}
                                    </span>
                                    <h3 className="text-[11px] font-black text-slate-400 opacity-50 uppercase tracking-wider">
                                        {item.skillTitle}
                                    </h3>
                                </div>
                            )}

                            {/* ── The Node Circle ── */}
                            <NodeWrapper
                                href={isLocked ? "#" : `/skills/${item.id}`}
                                className={`
                                    relative group w-20 h-20 md:w-24 md:h-24 rounded-full border-[8px]
                                    flex items-center justify-center transition-all duration-500 transform
                                    ${isCurrent
                                        ? "border-blue-600 bg-white shadow-2xl shadow-blue-200 ring-8 ring-blue-50 hover:scale-110 active:scale-95"
                                        : isCompleted
                                            ? "border-green-400 bg-white shadow-lg shadow-green-100 hover:scale-105"
                                            : "border-slate-100 bg-slate-50 opacity-40 grayscale"
                                    }
                                `}
                            >
                                <SkillCircle
                                    domain={domain}
                                    subDomain={item.skillTitle}
                                    isFirstInSkill={item.isFirstInSkill}
                                    lessonTitle={item.title}
                                    status={item.isCompleted ? "completed" : isCurrent ? "in-progress" : "locked"} skillIndex={0}                                />

                                {/* Status badge */}
                                <div
                                    className={`
                                        absolute -bottom-1 -right-1 w-9 h-9 rounded-full border-4 border-white
                                        flex items-center justify-center shadow-lg transform transition-all duration-500
                                        ${isCurrent
                                            ? "bg-orange-500 text-white scale-110"
                                            : isCompleted
                                                ? "bg-green-500 text-white"
                                                : "bg-slate-300 text-white"
                                        }
                                    `}
                                >
                                    {isCompleted
                                        ? <CheckCircle2 className="w-5 h-5" />
                                        : isCurrent
                                            ? <Flame className="w-5 h-5 fill-white" />
                                            : <Lock className="w-3.5 h-3.5" />
                                    }
                                </div>
                            </NodeWrapper>

                            {/* ── Lesson label — Optimized for Mobile ── */}
                            <motion.div
                                className="absolute pointer-events-none"
                                style={{
                                    top: "50%",
                                    [labelSide]: "calc(100% + 18px)",
                                    transform: "translateY(-50%)",
                                    width: "max-content",
                                    maxWidth: "140px"
                                }}
                            >
                                <div
                                    className={`
                                        px-3 py-1.5 rounded-xl bg-white/90 backdrop-blur-sm border shadow-sm
                                        ${isCurrent
                                            ? "border-blue-100 shadow-blue-100/20"
                                            : isCompleted
                                                ? "border-green-50"
                                                : "border-gray-50 opacity-60"
                                        }
                                    `}
                                >
                                    <h4 className={`text-[11px] md:text-xs font-black tracking-tight leading-none ${isCurrent ? 'text-blue-600' : isCompleted ? 'text-gray-900' : 'text-gray-400'}`}>
                                        {item.title}
                                    </h4>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
}