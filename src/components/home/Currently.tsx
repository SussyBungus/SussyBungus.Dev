"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SectionBadge from "@/components/SectionBadge";

gsap.registerPlugin(ScrollTrigger);

const ease = [0.22, 1, 0.36, 1] as const;

const cards = [
    {
        icon: "📷",
        category: "Visuals",
        title: "Street & Travel Photography",
        description:
            "Taking photos with my Canon R50 and training my eye to notice light, geometry, and candid street composition.",
        tag: "In Progress",
        accent: "bg-blue-500/10 text-blue-700 border-blue-500/20 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-500/30",
    },
    {
        icon: "</>",
        category: "Engineering",
        title: "Next.js Web Applications",
        description:
            "Experimenting with App Router, Turbopack, and clean UI engineering for interactive tools and client apps.",
        tag: "Active",
        accent: "bg-emerald-500/10 text-emerald-700 border-emerald-500/20 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30",
    },
    {
        icon: "🏃",
        category: "Fitness",
        title: "Endurance & 5K Training",
        description:
            "Consistent weekly mileage, cardio endurance, and training for sub-22 min 5K pace and track sprints.",
        tag: "Routine",
        accent: "bg-amber-500/10 text-amber-700 border-amber-500/20 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30",
    },
    {
        icon: "💡",
        category: "Academics",
        title: "Computer Science Foundations",
        description:
            "Data structures, software design patterns, systems programming, and exploring AI agent architectures.",
        tag: "Lifelong",
        accent: "bg-purple-500/10 text-purple-700 border-purple-500/20 dark:bg-purple-500/15 dark:text-purple-300 dark:border-purple-500/30",
    },
];

export default function Currently() {
    const sectionRef = useRef<HTMLElement>(null);
    const headingRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const prefersReducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;
            if (prefersReducedMotion) return;

            gsap.from(headingRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                },
                opacity: 0,
                y: 30,
                duration: 0.7,
                ease: "power2.out",
            });

            gsap.from(canvasRef.current, {
                scrollTrigger: {
                    trigger: canvasRef.current,
                    start: "top 85%",
                    toggleActions: "play none none reverse",
                },
                opacity: 0,
                y: 40,
                duration: 0.8,
                ease: "power2.out",
            });
        },
        { scope: sectionRef }
    );

    return (
        <section
            ref={sectionRef}
            className="relative w-full overflow-hidden px-6 py-24 sm:py-32"
        >
            <div className="mx-auto max-w-6xl">
                {/* Heading */}
                <div ref={headingRef} className="mb-14">
                    <SectionBadge number="02" label="Current Pursuits" />

                    <h2 className="mt-4 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-white">
                        What I&apos;m Currently Focused On
                    </h2>
                    <p className="mt-2 text-base text-neutral-500 dark:text-neutral-400">
                        A real-time snapshot of the software projects, creative crafts, and habits I&apos;m actively cultivating.
                    </p>
                </div>

                {/* Main Bento Canvas */}
                <div
                    ref={canvasRef}
                    className="glass-panel relative overflow-hidden rounded-[2.5rem] p-6 sm:p-8 md:p-10 shadow-xl dark:border-white/10"
                >
                    {/* Background Dot Matrix */}
                    <div className="pointer-events-none absolute inset-0 opacity-[0.035] dark:opacity-[0.08]">
                        <div
                            className="absolute inset-0 text-black dark:text-white"
                            style={{
                                backgroundImage:
                                    "radial-gradient(circle, currentColor 1.5px, transparent 1.5px)",
                                backgroundSize: "28px 28px",
                            }}
                        />
                    </div>

                    {/* Live Telemetry Bar */}
                    <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] pb-5 mb-8 dark:border-white/10">
                        <div className="flex items-center gap-2.5">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                            </span>
                            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                Live Focus &bull; Active Sprints
                            </span>
                        </div>
                        <div className="flex items-center gap-2 font-mono text-[11px] text-neutral-400 dark:text-neutral-500">
                            <span>Toronto (YYZ)</span>
                            <span>&bull;</span>
                            <span>Spring 2026</span>
                        </div>
                    </div>

                    {/* Grid of Interactive Glass Cards */}
                    <div className="relative grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {cards.map((card, index) => (
                            <motion.div
                                key={card.title}
                                initial={{
                                    opacity: 0,
                                    y: 25,
                                    scale: 0.96,
                                }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0,
                                    scale: 1,
                                }}
                                viewport={{
                                    once: true,
                                    amount: 0.2,
                                }}
                                transition={{
                                    duration: 0.55,
                                    delay: index * 0.08,
                                    ease,
                                }}
                                whileHover={{
                                    y: -6,
                                    scale: 1.02,
                                    transition: { duration: 0.2 },
                                }}
                                className="group flex h-full"
                            >
                                <div className="glass-panel flex w-full flex-col justify-between rounded-3xl p-6 shadow-sm transition-all duration-300 hover:border-black/15 hover:shadow-xl dark:border-white/10 dark:hover:border-white/20">
                                    <div>
                                        {/* Card Header: Icon + Status Pill */}
                                        <div className="flex items-center justify-between">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-black/5 bg-black/[0.03] text-2xl shadow-xs transition-transform duration-300 group-hover:scale-110 dark:border-white/10 dark:bg-white/5">
                                                {card.icon}
                                            </div>
                                            <span
                                                className={`rounded-full border px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-wider shadow-2xs ${card.accent}`}
                                            >
                                                {card.tag}
                                            </span>
                                        </div>

                                        {/* Category */}
                                        <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500">
                                            {card.category}
                                        </p>

                                        {/* Title */}
                                        <h3 className="mt-1 text-base font-bold tracking-tight text-neutral-900 group-hover:text-black dark:text-white dark:group-hover:text-white">
                                            {card.title}
                                        </h3>

                                        {/* Description */}
                                        <p className="mt-2.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                                            {card.description}
                                        </p>
                                    </div>

                                    {/* Bottom Indicator */}
                                    <div className="mt-6 flex items-center justify-between border-t border-black/[0.05] pt-3 text-[10px] font-mono text-neutral-400 dark:border-white/10 dark:text-neutral-500">
                                        <span>0{index + 1}</span>
                                        <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                                            &rarr;
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
