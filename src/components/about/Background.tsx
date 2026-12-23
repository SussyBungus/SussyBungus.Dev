"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SectionBadge from "@/components/SectionBadge";

gsap.registerPlugin(ScrollTrigger);

const education = [
    {
        year: "2024 — Present",
        title: "Sir John A. Macdonald Collegiate Institute",
        description: "Toronto, Ontario",
    },
    {
        year: "2022 — 2024",
        title: "J B Tyrrell Senior Public School",
        description: "Toronto, Ontario",
    },
];

interface AwardItem {
    year: string;
    title: string;
    description: string;
    scores?: { exam: string; score: number }[];
}

const awards: AwardItem[] = [
    {
        year: "AP Scholar",
        title: "College Board AP Examinations (4 Exams)",
        description: "Completed four Advanced Placement exams across mathematics, computing, and social sciences.",
        scores: [
            { exam: "AP Computer Science Principles", score: 5 },
            { exam: "AP Calculus AB", score: 4 },
            { exam: "AP Psychology", score: 4 },
            { exam: "AP Statistics", score: 4 },
        ],
    },
    {
        year: "2023",
        title: "DIY4Youth Hackathon — Bronze",
        description: "Study Smart — AI study planner assistant",
    },
    {
        year: "2024",
        title: "Grade 9 - Honour Roll",
        description: "Awarded for achieving an average of 80% or higher in all subjects.",
    },
    {
        year: "2025",
        title: "Grade 10 - Honour Roll",
        description: "Awarded for achieving an average of 80% or higher in all subjects.",
    },
];

export default function Background() {
    const sectionRef = useRef<HTMLElement>(null);
    const headingRef = useRef<HTMLDivElement>(null);
    const eduRef = useRef<HTMLDivElement>(null);
    const awardsRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const prefersReducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;
            if (prefersReducedMotion) return;

            gsap.from(headingRef.current!.children, {
                scrollTrigger: {
                    trigger: headingRef.current,
                    start: "top 82%",
                    once: true,
                },
                opacity: 0,
                y: 20,
                stagger: 0.1,
                duration: 0.6,
                ease: "power3.out",
            });

            gsap.from(eduRef.current, {
                scrollTrigger: {
                    trigger: eduRef.current,
                    start: "top 84%",
                    once: true,
                },
                opacity: 0,
                x: -24,
                duration: 0.7,
                ease: "power3.out",
            });

            gsap.from(awardsRef.current, {
                scrollTrigger: {
                    trigger: awardsRef.current,
                    start: "top 84%",
                    once: true,
                },
                opacity: 0,
                x: 24,
                duration: 0.7,
                delay: 0.08,
                ease: "power3.out",
            });
        },
        { scope: sectionRef }
    );

    return (
        <section ref={sectionRef} className="px-6 py-24">
            <div className="mx-auto max-w-6xl">

                {/* Section heading */}
                <div ref={headingRef} className="mb-14">
                    <SectionBadge number="06" label="Background" />

                    <h2 className="mt-4 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-white">
                        A little more about my background.
                    </h2>
                </div>

                {/* Columns */}
                <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-20">

                    {/* Education */}
                    <div ref={eduRef}>
                        <div className="mb-8 flex items-center gap-3">
                            <span className="glass-pill rounded-full px-2.5 py-0.5 text-xs font-medium tracking-[0.2em] text-black/50 dark:text-neutral-400">
                                01
                            </span>

                            <h3 className="text-sm font-semibold uppercase tracking-[0.15em] dark:text-white">
                                Education
                            </h3>
                        </div>

                        <div className="space-y-4">
                            {education.map((item, index) => (
                                <div
                                    key={item.title}
                                    className="glass-panel group cursor-default rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-white/10"
                                    style={{ animationDelay: `${index * 80}ms` }}
                                >
                                    <span className="inline-block rounded-full bg-black/[0.06] px-2.5 py-0.5 text-[10px] font-medium tracking-[0.12em] text-black/40 dark:bg-white/10 dark:text-neutral-400">
                                        {item.year}
                                    </span>

                                    <h4 className="mt-3 text-base font-medium tracking-[-0.02em] transition-opacity duration-300 group-hover:opacity-70 dark:text-white">
                                        {item.title}
                                    </h4>

                                    <p className="mt-1 text-sm text-black/45 dark:text-neutral-400">
                                        {item.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Awards */}
                    <div ref={awardsRef}>
                        <div className="mb-8 flex items-center gap-3">
                            <span className="glass-pill rounded-full px-2.5 py-0.5 text-xs font-medium tracking-[0.2em] text-black/50 dark:text-neutral-400">
                                02
                            </span>

                            <h3 className="text-sm font-semibold uppercase tracking-[0.15em] dark:text-white">
                                Awards
                            </h3>
                        </div>

                        <div className="space-y-4">
                            {awards.map((item, index) => (
                                <div
                                    key={item.title}
                                    className="glass-panel group cursor-default rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-white/10"
                                    style={{ animationDelay: `${index * 80}ms` }}
                                >
                                    <span className="inline-block rounded-full bg-black/[0.06] px-2.5 py-0.5 text-[10px] font-medium tracking-[0.12em] text-black/40 dark:bg-white/10 dark:text-neutral-400">
                                        {item.year}
                                    </span>

                                    <h4 className="mt-3 text-base font-medium tracking-[-0.02em] dark:text-white">
                                        {item.title}
                                    </h4>

                                    <p className="mt-1 text-sm text-black/45 dark:text-neutral-400">
                                        {item.description}
                                    </p>

                                    {item.scores && (
                                        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                                            {item.scores.map((ap) => (
                                                <div
                                                    key={ap.exam}
                                                    className="glass-pill flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs"
                                                >
                                                    <span className="font-medium text-neutral-700 dark:text-neutral-200">
                                                        {ap.exam}
                                                    </span>
                                                    <span
                                                        className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[11px] font-bold ${
                                                            ap.score === 5
                                                                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                                                                : "bg-sky-500/15 text-sky-700 dark:text-sky-300"
                                                        }`}
                                                    >
                                                        {ap.score}/5
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}