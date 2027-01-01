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
        description: "Toronto, Ontario • Grade 11",
    },
    {
        year: "2022 — 2024",
        title: "J B Tyrrell Senior Public School",
        description: "Toronto, Ontario",
    },
];

interface ExtracurricularItem {
    role: string;
    title: string;
    description: string;
    tags?: string[];
    link?: string;
}

const extracurriculars: ExtracurricularItem[] = [
    {
        role: "Co-Founder",
        title: "Monkey Devs",
        description:
            "Co-founder & developer crafting custom full-stack web applications, studio sites, and digital products.",
        tags: ["monkeydevs.com", "Web Studio"],
        link: "http://monkeydevs.com/",
    },
    {
        role: "Gr 9 Rep & Gr 11 Exec",
        title: "Student Activity Council (SAC)",
        description:
            "Represented student voice as Grade 9 Rep and now serve as Grade 11 SAC Executive organizing school-wide initiatives and events.",
        tags: ["SAC Executive", "Student Government"],
    },
    {
        role: "STEM Leadership",
        title: "Coding Club, MCF & Math Club",
        description:
            "Served as Coding Club Vice President (Grade 10), MCF Executive, and active Math Club member mentoring peers and prepping contests.",
        tags: ["Coding Club VP (Gr 10)", "MCF Exec", "Math Club"],
    },
    {
        role: "Ambassador & Business",
        title: "Mac Reps & DECA",
        description:
            "Member and former Executive of Mac Reps supporting school outreach, alongside competing in DECA business case competitions.",
        tags: ["Mac Reps (Former Exec)", "DECA"],
    },
];

interface AwardItem {
    year: string;
    title: string;
    description: string;
    scores?: { exam: string; score: number }[];
    tags?: string[];
}

const awards: AwardItem[] = [
    {
        year: "AP Scholar",
        title: "College Board AP Examinations (4 Exams)",
        description:
            "Completed four Advanced Placement exams across computing, mathematics, and social sciences.",
        scores: [
            { exam: "AP Computer Science Principles", score: 5 },
            { exam: "AP Calculus AB", score: 4 },
            { exam: "AP Psychology", score: 4 },
            { exam: "AP Statistics", score: 4 },
        ],
    },
    {
        year: "2023 — Present",
        title: "Hackathons — DIY4Youth (Bronze) & IgnitionHacks",
        description:
            "Won Bronze at DIY4Youth Hackathon with Study Smart AI and competed in IgnitionHacks building rapid AI & full-stack prototypes.",
        tags: ["DIY4Youth Bronze", "IgnitionHacks"],
    },
    {
        year: "Waterloo CEMC",
        title: "CEMC Math & Computing Contests",
        description:
            "Competed in University of Waterloo Center for Education in Mathematics and Computing contests.",
        tags: ["Pascal", "Cayley", "CCC"],
    },
    {
        year: "2024 — 2025",
        title: "Grade 9 & Grade 10 Honour Roll",
        description:
            "Awarded for achieving an 80%+ academic average across all subjects in both Grade 9 and Grade 10.",
    },
];

const languages = [
    { name: "English", note: "Primary" },
    { name: "Mandarin (中文)", note: "Spoken" },
];

export default function Background() {
    const sectionRef = useRef<HTMLElement>(null);
    const headingRef = useRef<HTMLDivElement>(null);
    const leftColRef = useRef<HTMLDivElement>(null);
    const rightColRef = useRef<HTMLDivElement>(null);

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

            gsap.from(leftColRef.current, {
                scrollTrigger: {
                    trigger: leftColRef.current,
                    start: "top 84%",
                    once: true,
                },
                opacity: 0,
                x: -24,
                duration: 0.7,
                ease: "power3.out",
            });

            gsap.from(rightColRef.current, {
                scrollTrigger: {
                    trigger: rightColRef.current,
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
                        Education, Leadership &amp; Awards.
                    </h2>
                    <p className="mt-2 max-w-2xl text-base text-neutral-500 dark:text-neutral-400">
                        Academic foundation, school leadership, STEM clubs, hackathons, and competitions.
                    </p>
                </div>

                {/* Balanced 2 Columns */}
                <div className="grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-16">
                    {/* Left Column: Education + Extracurriculars & Leadership */}
                    <div ref={leftColRef} className="space-y-12">
                        {/* 01 Education */}
                        <div>
                            <div className="mb-6 flex items-center gap-3">
                                <span className="glass-pill rounded-full px-2.5 py-0.5 text-xs font-medium tracking-[0.2em] text-black/50 dark:text-neutral-400">
                                    01
                                </span>

                                <h3 className="text-sm font-semibold uppercase tracking-[0.15em] dark:text-white">
                                    Education
                                </h3>
                            </div>

                            <div className="space-y-4">
                                {education.map((item) => (
                                    <div
                                        key={item.title}
                                        className="glass-panel group cursor-default rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-white/10"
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

                        {/* 02 Extracurriculars & Leadership */}
                        <div>
                            <div className="mb-6 flex items-center gap-3">
                                <span className="glass-pill rounded-full px-2.5 py-0.5 text-xs font-medium tracking-[0.2em] text-black/50 dark:text-neutral-400">
                                    02
                                </span>

                                <h3 className="text-sm font-semibold uppercase tracking-[0.15em] dark:text-white">
                                    Extracurriculars &amp; Leadership
                                </h3>
                            </div>

                            <div className="space-y-4">
                                {extracurriculars.map((item) => (
                                    <div
                                        key={item.title}
                                        className="glass-panel group rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-white/10"
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="inline-block rounded-full bg-black/[0.06] px-2.5 py-0.5 text-[10px] font-medium tracking-[0.12em] text-black/40 dark:bg-white/10 dark:text-neutral-400">
                                                {item.role}
                                            </span>
                                            {item.link && (
                                                <a
                                                    href={item.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="font-mono text-[10px] font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
                                                >
                                                    Visit ↗
                                                </a>
                                            )}
                                        </div>

                                        <h4 className="mt-3 text-base font-medium tracking-[-0.02em] dark:text-white">
                                            {item.title}
                                        </h4>

                                        <p className="mt-1 text-sm text-black/45 dark:text-neutral-400">
                                            {item.description}
                                        </p>

                                        {item.tags && (
                                            <div className="mt-3 flex flex-wrap gap-1.5">
                                                {item.tags.map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="glass-pill rounded-full px-2.5 py-0.5 text-[10px] font-medium text-neutral-700 dark:text-neutral-300"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Awards, Contests & Languages */}
                    <div ref={rightColRef} className="space-y-12">
                        {/* 03 Awards & Contests */}
                        <div>
                            <div className="mb-6 flex items-center gap-3">
                                <span className="glass-pill rounded-full px-2.5 py-0.5 text-xs font-medium tracking-[0.2em] text-black/50 dark:text-neutral-400">
                                    03
                                </span>

                                <h3 className="text-sm font-semibold uppercase tracking-[0.15em] dark:text-white">
                                    Awards &amp; Contests
                                </h3>
                            </div>

                            <div className="space-y-4">
                                {awards.map((item) => (
                                    <div
                                        key={item.title}
                                        className="glass-panel group cursor-default rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-white/10"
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

                                        {item.tags && (
                                            <div className="mt-3 flex flex-wrap gap-1.5">
                                                {item.tags.map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="glass-pill rounded-full px-2.5 py-0.5 text-[10px] font-medium text-neutral-700 dark:text-neutral-300"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* 04 Languages */}
                        <div>
                            <div className="mb-6 flex items-center gap-3">
                                <span className="glass-pill rounded-full px-2.5 py-0.5 text-xs font-medium tracking-[0.2em] text-black/50 dark:text-neutral-400">
                                    04
                                </span>

                                <h3 className="text-sm font-semibold uppercase tracking-[0.15em] dark:text-white">
                                    Languages
                                </h3>
                            </div>

                            <div className="glass-panel rounded-2xl p-5 dark:border-white/10">
                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    {languages.map((lang) => (
                                        <div
                                            key={lang.name}
                                            className="glass-pill flex items-center justify-between rounded-xl px-4 py-3 text-xs"
                                        >
                                            <span className="font-semibold text-neutral-900 dark:text-white">
                                                {lang.name}
                                            </span>
                                            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                                                {lang.note}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
