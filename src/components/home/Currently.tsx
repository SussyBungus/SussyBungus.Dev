"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SectionBadge from "@/components/SectionBadge";
import TorontoClock from "@/components/home/TorontoClock";
import { FaGithub, FaHeadphones, FaPlay, FaPause } from "react-icons/fa";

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

interface GitHubSummary {
    repo: string;
    message: string;
    when: string;
}

const fallbackGithub: GitHubSummary = {
    repo: "SussyBungus/SussyBungus.Dev",
    message: "Refining glassmorphic portfolio, case studies & Night Glass theme",
    when: "Recent",
};

export default function Currently() {
    const sectionRef = useRef<HTMLElement>(null);
    const headingRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLDivElement>(null);
    const audioCtxRef = useRef<AudioContext | null>(null);

    const [githubActivity, setGithubActivity] = useState<GitHubSummary>(fallbackGithub);
    const [isAmbientPlaying, setIsAmbientPlaying] = useState(false);

    useEffect(() => {
        let cancelled = false;

        fetch("https://api.github.com/users/SussyBungus/events/public?per_page=10")
            .then((res) => (res.ok ? res.json() : null))
            .then((events) => {
                if (cancelled || !Array.isArray(events)) return;
                const pushEvent = events.find(
                    (ev: { type?: string; payload?: { commits?: { message?: string }[] }; repo?: { name?: string }; created_at?: string }) =>
                        ev.type === "PushEvent" && ev.payload?.commits?.length
                );
                if (pushEvent) {
                    const msg = pushEvent.payload.commits[0]?.message?.split("\n")[0] || fallbackGithub.message;
                    const repoName = pushEvent.repo?.name || fallbackGithub.repo;
                    const dateStr = pushEvent.created_at
                        ? new Date(pushEvent.created_at).toLocaleDateString("en-CA", {
                              month: "short",
                              day: "numeric",
                          })
                        : "Recent";
                    setGithubActivity({
                        repo: repoName,
                        message: msg,
                        when: dateStr,
                    });
                }
            })
            .catch(() => {
                // Keep graceful fallback
            });

        return () => {
            cancelled = true;
            if (audioCtxRef.current) {
                audioCtxRef.current.close().catch(() => {});
                audioCtxRef.current = null;
            }
        };
    }, []);

    const toggleAmbient = () => {
        if (isAmbientPlaying) {
            if (audioCtxRef.current) {
                audioCtxRef.current.close().catch(() => {});
                audioCtxRef.current = null;
            }
            setIsAmbientPlaying(false);
            return;
        }

        try {
            const AudioContextClass =
                window.AudioContext ||
                (window as unknown as { webkitAudioContext: typeof AudioContext })
                    .webkitAudioContext;
            if (!AudioContextClass) return;
            const ctx = new AudioContextClass();
            audioCtxRef.current = ctx;

            // Soft lo-fi major-9th warm pad chord (C4, E4, G4, B4, D5 very low volume)
            const freqs = [130.81, 196.0, 246.94, 293.66];
            const masterGain = ctx.createGain();
            masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
            masterGain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 0.8);
            masterGain.connect(ctx.destination);

            freqs.forEach((f) => {
                const osc = ctx.createOscillator();
                osc.type = "sine";
                osc.frequency.setValueAtTime(f, ctx.currentTime);
                osc.connect(masterGain);
                osc.start();
            });

            setIsAmbientPlaying(true);
        } catch {
            setIsAmbientPlaying(false);
        }
    };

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
            id="currently"
            ref={sectionRef}
            className="relative w-full overflow-hidden px-6 py-24 sm:py-28"
        >
            <div className="mx-auto max-w-6xl">
                {/* Heading */}
                <div ref={headingRef} className="mb-14">
                    <SectionBadge number="03" label="Current Pursuits" />

                    <h2 className="mt-4 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-white">
                        What I&apos;m Currently Focused On
                    </h2>
                    <p className="mt-2 text-base text-neutral-500 dark:text-neutral-400">
                        A live snapshot of the software projects, creative crafts, and habits I&apos;m actively cultivating.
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
                    <div className="relative mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] pb-5 dark:border-white/10">
                        <div className="flex items-center gap-2.5">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                            </span>
                            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                Live Focus &bull; Active Sprints
                            </span>
                        </div>
                        <div className="flex items-center gap-2.5 font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                            <span>Toronto (YYZ)</span>
                            <span>&bull;</span>
                            <TorontoClock />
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

                    {/* Telemetry Bottom Row: Live GitHub Pulse + Focus Synth Vibe */}
                    <div className="relative mt-6 grid grid-cols-1 gap-5 lg:grid-cols-[1.35fr_0.65fr]">
                        {/* Live GitHub Pulse */}
                        <a
                            href="https://github.com/SussyBungus"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="glass-pill group flex flex-col justify-between gap-3 rounded-3xl p-5 transition-all hover:-translate-y-0.5 sm:flex-row sm:items-center"
                        >
                            <div className="flex items-center gap-4 min-w-0">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950">
                                    <FaGithub className="h-5 w-5" />
                                </div>
                                <div className="min-w-0">
                                    <div className="flex items-center gap-2">
                                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                                            GitHub Activity
                                        </span>
                                        <span className="font-mono text-[10px] text-neutral-400">
                                            &bull; {githubActivity.when}
                                        </span>
                                    </div>
                                    <p className="truncate text-sm font-bold text-neutral-900 dark:text-white">
                                        {githubActivity.repo}
                                    </p>
                                    <p className="truncate text-xs text-neutral-500 dark:text-neutral-400">
                                        {githubActivity.message}
                                    </p>
                                </div>
                            </div>

                            <span className="shrink-0 font-mono text-xs font-semibold text-neutral-500 transition-transform group-hover:translate-x-1 group-hover:text-neutral-900 dark:group-hover:text-white">
                                @SussyBungus &rarr;
                            </span>
                        </a>

                        {/* Focus Synth Audio Widget */}
                        <div className="glass-pill flex items-center justify-between gap-4 rounded-3xl p-5">
                            <div className="flex items-center gap-3.5 min-w-0">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-black/5 bg-black/[0.04] text-neutral-800 dark:border-white/10 dark:bg-white/10 dark:text-white">
                                    <FaHeadphones className="h-4 w-4" />
                                </div>
                                <div className="min-w-0">
                                    <div className="flex items-center gap-2">
                                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                                            Focus Audio
                                        </span>
                                        {/* Animated equalizer bars */}
                                        <div className="flex items-end gap-0.5 h-3">
                                            {[0.6, 1, 0.45, 0.85].map((h, i) => (
                                                <motion.span
                                                    key={i}
                                                    animate={
                                                        isAmbientPlaying
                                                            ? { height: ["30%", "100%", "40%"] }
                                                            : { height: `${h * 45}%` }
                                                    }
                                                    transition={
                                                        isAmbientPlaying
                                                            ? {
                                                                  duration: 0.65 + i * 0.12,
                                                                  repeat: Infinity,
                                                                  repeatType: "reverse",
                                                              }
                                                            : { duration: 0.2 }
                                                    }
                                                    className="w-0.5 rounded-full bg-sky-500 dark:bg-sky-400"
                                                />
                                            ))}
                                        </div>
                                    </div>
                                    <p className="truncate text-sm font-bold text-neutral-900 dark:text-white">
                                        Night Glass Pad
                                    </p>
                                    <p className="truncate text-[11px] text-neutral-500 dark:text-neutral-400">
                                        {isAmbientPlaying ? "Synthesizing Cmaj9 drone" : "Web Audio deep-work hum"}
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={toggleAmbient}
                                aria-label={isAmbientPlaying ? "Pause focus audio" : "Play focus audio"}
                                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-neutral-950 text-white shadow-sm transition-transform hover:scale-105 active:scale-95 dark:bg-white dark:text-neutral-950"
                                title={isAmbientPlaying ? "Mute ambient synth" : "Play ambient coding chord"}
                            >
                                {isAmbientPlaying ? (
                                    <FaPause className="h-3 w-3" />
                                ) : (
                                    <FaPlay className="ml-0.5 h-3 w-3" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
