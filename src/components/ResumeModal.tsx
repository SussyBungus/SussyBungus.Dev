"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
    FaFilePdf,
    FaCopy,
    FaCheck,
    FaTimes,
    FaGraduationCap,
    FaCode,
    FaTrophy,
    FaRunning,
} from "react-icons/fa";

export default function ResumeModal() {
    const [isOpen, setIsOpen] = useState(false);
    const [copied, setCopied] = useState(false);

    const closeModal = useCallback(() => setIsOpen(false), []);

    useEffect(() => {
        const handleOpen = () => setIsOpen(true);
        window.addEventListener("open-resume-modal", handleOpen);

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape" && isOpen) {
                closeModal();
            }
        };
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("open-resume-modal", handleOpen);
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, closeModal]);

    const handleCopyResumeText = () => {
        const resumeText = `RAYMOND LIN
Toronto, Ontario • toronto4raymond2010@gmail.com
GitHub: https://github.com/SussyBungus • Portfolio: https://sussybungusdev.vercel.app

SUMMARY
High school software developer and creative builder specializing in Next.js, TypeScript, Python, and AI applications. Proven track record building functional web tools, hackathon award-winning platforms, and high-performance digital experiences.

EDUCATION & AP EXAMINATIONS
Sir John A. Macdonald Collegiate Institute — Toronto, ON | Grade 11 | 2024 – Present
• Grade 9 & Grade 10 Honour Roll (80%+ academic average)
• AP Computer Science Principles: 5/5 | AP Calculus AB: 4/5 | AP Psychology: 4/5 | AP Statistics: 4/5
• Languages: English, Mandarin

LEADERSHIP & EXTRACURRICULARS
• Monkey Devs (http://monkeydevs.com/): Co-Founder & Full-Stack Web Developer
• Student Activity Council (SAC): Grade 11 Executive & Grade 9 Representative
• Coding Club: Vice President (Grade 10) | MCF: Executive | Math Club: Member
• Mac Reps (Member & Former Executive) | DECA Competitor

CONTESTS & HACKATHONS
• DIY4Youth Hackathon: Bronze Medal (Study Smart AI)
• IgnitionHacks: Hackathon Competitor
• Waterloo CEMC Contests: Pascal, Cayley & Canadian Computing Competition (CCC)

TECHNICAL SKILLS
• Languages: TypeScript, JavaScript, Python, HTML5, CSS3, SQL
• Frameworks & Tools: Next.js 16, React 19, Tailwind CSS v4, FastAPI, GSAP, Framer Motion, Supabase
• Creative & Productivity: Git, GitHub, Adobe Lightroom, Canon EOS R50 Photography, Figma

ATHLETICS
• High School Varsity Sports: Badminton (Singles & Doubles), Volleyball (Libero & Left Side), Ice Hockey (Winger / Forward), Track & Field (Sprinter & Mid-Distance), Cross Country (5K), Tennis (Singles & Doubles).`;

        navigator.clipboard.writeText(resumeText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
    };

    const handlePrintOrDownload = () => {
        window.print();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeModal}
                        className="fixed inset-0 bg-neutral-950/60 backdrop-blur-md"
                    />

                    {/* Modal Window */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 15 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 15 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="glass-panel relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[2.5rem] border border-white/80 bg-white/90 p-6 shadow-2xl backdrop-blur-3xl sm:p-8 dark:border-white/15 dark:bg-neutral-900/95"
                    >
                        {/* Header bar */}
                        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-5 dark:border-white/10">
                            <div>
                                <div className="flex items-center gap-2.5">
                                    <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                                    <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
                                        Curriculum Vitae &bull; YYZ
                                    </span>
                                </div>
                                <h2 className="mt-1 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl dark:text-white">
                                    Raymond Lin
                                </h2>
                                <p className="text-xs text-neutral-500 sm:text-sm dark:text-neutral-400">
                                    High School Student &bull; Software Builder &bull; Athlete
                                </p>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={handlePrintOrDownload}
                                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-neutral-950 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:scale-105 hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
                                    title="Download or Print PDF"
                                >
                                    <FaFilePdf className="text-sm" />
                                    <span>Download PDF</span>
                                </button>

                                <button
                                    type="button"
                                    onClick={handleCopyResumeText}
                                    className="glass-pill inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-neutral-700 transition-all hover:scale-105 hover:bg-white dark:text-neutral-200 dark:hover:bg-white/10"
                                    title="Copy formatted text resume"
                                >
                                    {copied ? (
                                        <>
                                            <FaCheck className="text-emerald-500" />
                                            <span className="text-emerald-600 dark:text-emerald-400">Copied!</span>
                                        </>
                                    ) : (
                                        <>
                                            <FaCopy className="text-neutral-400" />
                                            <span>Copy Text</span>
                                        </>
                                    )}
                                </button>

                                <button
                                    type="button"
                                    onClick={closeModal}
                                    aria-label="Close resume modal"
                                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-black/5 bg-black/[0.04] text-neutral-500 transition-colors hover:bg-black/10 hover:text-black dark:border-white/10 dark:bg-white/5 dark:text-neutral-400 dark:hover:bg-white/15 dark:hover:text-white"
                                >
                                    <FaTimes className="text-sm" />
                                </button>
                            </div>
                        </div>

                        {/* Scrollable Body */}
                        <div className="mt-6 flex-1 space-y-6 overflow-y-auto pr-1 text-sm text-neutral-700 dark:text-neutral-300">
                            {/* Summary */}
                            <div className="rounded-2xl border border-black/5 bg-black/[0.02] p-4.5 dark:border-white/5 dark:bg-white/[0.02]">
                                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                                    Candidate Profile
                                </h3>
                                <p className="mt-1.5 leading-relaxed">
                                    High school software developer and digital creator based in Toronto. Experienced in building full-stack applications with Next.js, React, TypeScript, and Python. Driven by hands-on engineering, hackathon problem-solving, competitive athletics, and aesthetic visual design.
                                </p>
                            </div>

                            {/* Two-column layout for Education & Awards */}
                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                {/* Education */}
                                <div className="space-y-3">
                                    <div className="flex items-center gap-2 text-neutral-900 dark:text-white">
                                        <FaGraduationCap className="text-emerald-500" />
                                        <h3 className="font-bold tracking-tight">Education</h3>
                                    </div>
                                    <div className="rounded-2xl border border-black/5 bg-white/50 p-4 shadow-2xs dark:border-white/5 dark:bg-white/[0.03]">
                                        <div className="flex items-center justify-between text-xs">
                                            <span className="font-semibold text-neutral-900 dark:text-white">
                                                Sir John A. Macdonald C.I.
                                            </span>
                                            <span className="font-mono text-neutral-400">2024 — Present</span>
                                        </div>
                                        <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                                            Toronto, ON &bull; Grade 11 &bull; English &amp; Mandarin
                                        </p>
                                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                                            <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                                                Grade 10 Honour Roll (80%+)
                                            </span>
                                            <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                                                Grade 9 Honour Roll (80%+)
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Awards, APs & Contests */}
                                <div className="space-y-3">
                                    <div className="flex items-center gap-2 text-neutral-900 dark:text-white">
                                        <FaTrophy className="text-amber-500" />
                                        <h3 className="font-bold tracking-tight">Honors, APs &amp; Contests</h3>
                                    </div>
                                    <div className="space-y-2.5 rounded-2xl border border-black/5 bg-white/50 p-4 shadow-2xs dark:border-white/5 dark:bg-white/[0.03]">
                                        <div>
                                            <div className="flex items-center justify-between text-xs">
                                                <span className="font-semibold text-neutral-900 dark:text-white">
                                                    AP Examinations (4 Exams)
                                                </span>
                                                <span className="font-mono text-emerald-600 dark:text-emerald-400">
                                                    College Board
                                                </span>
                                            </div>
                                            <div className="mt-2 flex flex-wrap gap-1.5">
                                                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                                                    CS Principles: 5
                                                </span>
                                                <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                                                    Calc AB: 4
                                                </span>
                                                <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                                                    Psychology: 4
                                                </span>
                                                <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                                                    Statistics: 4
                                                </span>
                                            </div>
                                        </div>
                                        <div className="border-t border-black/5 pt-2.5 dark:border-white/5">
                                            <div className="flex items-center justify-between text-xs">
                                                <span className="font-semibold text-neutral-900 dark:text-white">
                                                    Hackathons &amp; Waterloo CEMC
                                                </span>
                                                <span className="font-mono text-neutral-400">2023–Present</span>
                                            </div>
                                            <p className="mt-0.5 text-[11px] text-neutral-500 dark:text-neutral-400">
                                                DIY4Youth Bronze, IgnitionHacks &bull; CEMC Pascal, Cayley &amp; CCC.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Leadership & Extracurriculars */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 text-neutral-900 dark:text-white">
                                    <FaGraduationCap className="text-indigo-500" />
                                    <h3 className="font-bold tracking-tight">Leadership &amp; Extracurriculars</h3>
                                </div>
                                <div className="flex flex-wrap gap-2 rounded-2xl border border-black/5 bg-white/50 p-4 dark:border-white/5 dark:bg-white/[0.03]">
                                    {[
                                        "🐒 Monkey Devs (Co-Founder)",
                                        "🏛️ SAC (Gr 11 Exec & Gr 9 Rep)",
                                        "💻 Coding Club VP (Gr 10)",
                                        "🧮 MCF Exec & Math Club",
                                        "📣 Mac Reps (Former Exec)",
                                        "💼 DECA Competitor",
                                    ].map((role) => (
                                        <span
                                            key={role}
                                            className="glass-pill rounded-full px-3 py-1 text-xs font-medium text-neutral-800 dark:text-neutral-200"
                                        >
                                            {role}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Technical Skills */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 text-neutral-900 dark:text-white">
                                    <FaCode className="text-sky-500" />
                                    <h3 className="font-bold tracking-tight">Technical Stack & Tools</h3>
                                </div>
                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                                    <div className="rounded-2xl border border-black/5 bg-white/50 p-3.5 dark:border-white/5 dark:bg-white/[0.03]">
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                                            Languages
                                        </span>
                                        <p className="mt-1 text-xs font-medium text-neutral-800 dark:text-neutral-200">
                                            TypeScript, JavaScript, Python, HTML5, CSS3, SQL
                                        </p>
                                    </div>
                                    <div className="rounded-2xl border border-black/5 bg-white/50 p-3.5 dark:border-white/5 dark:bg-white/[0.03]">
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                                            Frameworks
                                        </span>
                                        <p className="mt-1 text-xs font-medium text-neutral-800 dark:text-neutral-200">
                                            Next.js 16, React 19, Tailwind CSS v4, FastAPI, GSAP, Framer Motion
                                        </p>
                                    </div>
                                    <div className="rounded-2xl border border-black/5 bg-white/50 p-3.5 dark:border-white/5 dark:bg-white/[0.03]">
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                                            Developer Tools
                                        </span>
                                        <p className="mt-1 text-xs font-medium text-neutral-800 dark:text-neutral-200">
                                            Git, GitHub, Supabase, Vercel, Adobe Lightroom, Figma
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* High School Sports & Extracurriculars */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 text-neutral-900 dark:text-white">
                                    <FaRunning className="text-rose-500" />
                                    <h3 className="font-bold tracking-tight">Athletics Career & Sports</h3>
                                </div>
                                <div className="flex flex-wrap gap-2 rounded-2xl border border-black/5 bg-white/50 p-4 dark:border-white/5 dark:bg-white/[0.03]">
                                    {[
                                        "🏸 Badminton (Singles & Doubles)",
                                        "🏐 Volleyball (Libero & Left Side)",
                                        "🏒 Ice Hockey (Winger / Forward)",
                                        "🏃 Track & Field (Sprinter & Mid-Distance)",
                                        "🌲 Cross Country (5K Endurance)",
                                        "🎾 Tennis (Singles & Doubles)",
                                    ].map((sport) => (
                                        <span
                                            key={sport}
                                            className="glass-pill rounded-full px-3 py-1 text-xs font-medium text-neutral-800 dark:text-neutral-200"
                                        >
                                            {sport}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Footer prompt */}
                        <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-4 text-xs text-neutral-400 dark:border-white/10 dark:text-neutral-500">
                            <span>Press Esc or click backdrop to close</span>
                            <span>sussybungusdev.vercel.app</span>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
