"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SectionBadge from "@/components/SectionBadge";
import {
    FaVolleyballBall,
    FaHockeyPuck,
    FaRunning,
} from "react-icons/fa";
import { GiShuttlecock, GiTennisRacket } from "react-icons/gi";

gsap.registerPlugin(ScrollTrigger);

interface Sport {
    id: string;
    name: string;
    category: string;
    season: string;
    icon: React.ComponentType<{ className?: string }>;
    accentColor: string;
    headline: string;
    description: string;
    highlights: string[];
    stats: { label: string; value: string }[];
}

const sports: Sport[] = [
    {
        id: "badminton",
        name: "Badminton",
        category: "Racquet Sports",
        season: "Winter Season",
        icon: GiShuttlecock,
        accentColor: "from-sky-500/20 to-blue-600/10",
        headline: "Singles & Doubles Tournament Circuit",
        description:
            "Fast-paced agility and explosive reflex timing. Practicing precision deception drops, quick wrist-snap smashes, and fluid court coverage across high-intensity rally exchanges.",
        highlights: ["Singles & Doubles", "Deception Net Play", "Smash Acceleration"],
        stats: [
            { label: "Discipline", value: "Singles / Doubles" },
            { label: "Focus", value: "Agility & Reflexes" },
        ],
    },
    {
        id: "volleyball",
        name: "Volleyball",
        category: "Team Athletics",
        season: "Fall Season",
        icon: FaVolleyballBall,
        accentColor: "from-amber-500/20 to-orange-600/10",
        headline: "Varsity Team Play & Offensive Rotation",
        description:
            "High-energy team collaboration and court communication. Timing explosive approach jumps for outside hits, aggressive serving, and transitioning quickly between floor defense and offensive spikes.",
        highlights: ["Team Offense", "Approach Spikes", "Rotational Defense"],
        stats: [
            { label: "Position", value: "Outside / Spiker" },
            { label: "Core Metric", value: "Team Chemistry" },
        ],
    },
    {
        id: "hockey",
        name: "Ice Hockey",
        category: "Canadian Heritage",
        season: "Winter / Year-Round",
        icon: FaHockeyPuck,
        accentColor: "from-cyan-500/20 to-indigo-600/10",
        headline: "High-Speed Puck Control & Forecheck",
        description:
            "High-tempo rink hockey across Toronto arenas. Building precise edge work, rapid transitional breakouts, two-way hockey awareness, and relentless physical effort along the boards.",
        highlights: ["Winger / Forward", "Edge Work & Speed", "Forechecking Grit"],
        stats: [
            { label: "Role", value: "Winger / Forward" },
            { label: "Environment", value: "Toronto Rinks" },
        ],
    },
    {
        id: "track",
        name: "Track & Field",
        category: "Speed & Sprint Mechanics",
        season: "Spring Track",
        icon: FaRunning,
        accentColor: "from-emerald-500/20 to-teal-600/10",
        headline: "Explosive Sprint Acceleration & Relays",
        description:
            "Honing block start power, acceleration angles, top-end sprint velocity, and smooth high-speed baton passes in competitive 4x100m relay heats.",
        highlights: ["Sprint Acceleration", "Baton Hand-offs", "Max Velocity Phase"],
        stats: [
            { label: "Events", value: "Sprints & Relays" },
            { label: "Key Focus", value: "Drive Mechanics" },
        ],
    },
    {
        id: "cross-country",
        name: "Cross Country (XC)",
        category: "Endurance & Trail",
        season: "Early Autumn",
        icon: FaRunning,
        accentColor: "from-rose-500/20 to-red-600/10",
        headline: "5K / 6K Rugged Trail Races",
        description:
            "Tackling steep hill climbs, muddy autumn trails, and adverse weather. Building aerobic capacity, split pacing discipline, and the deep mental grit to never quit when legs are burning.",
        highlights: ["5K Trail Navigation", "Pacing Discipline", "Aerobic Threshold"],
        stats: [
            { label: "Distance", value: "5K & 6K Circuits" },
            { label: "Attribute", value: "Mental Resilience" },
        ],
    },
    {
        id: "tennis",
        name: "Tennis",
        category: "Court Strategy",
        season: "Spring / Summer",
        icon: GiTennisRacket,
        accentColor: "from-lime-500/20 to-emerald-600/10",
        headline: "Baseline Topspin & Match Strategy",
        description:
            "Tactical point construction and high-pressure shot execution. Driving heavy topspin forehands from deep baseline positions, placing slice serves, and staying composed through deciding deuces.",
        highlights: ["Topspin Baseline", "Serve Placement", "Clutch Points"],
        stats: [
            { label: "Style", value: "Aggressive Baseliner" },
            { label: "Focus", value: "Mental Composure" },
        ],
    },
];

export default function Sports() {
    const sectionRef = useRef<HTMLElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const prefersReducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;
            if (prefersReducedMotion) return;

            const cards = gridRef.current?.querySelectorAll(".sport-card");
            if (!cards || cards.length === 0) return;

            gsap.from(cards, {
                scrollTrigger: {
                    trigger: gridRef.current,
                    start: "top 82%",
                    toggleActions: "play none none reverse",
                },
                opacity: 0,
                y: 35,
                duration: 0.65,
                stagger: 0.1,
                ease: "power2.out",
            });
        },
        { scope: sectionRef }
    );

    return (
        <section ref={sectionRef} className="px-6 py-24">
            <div className="mx-auto max-w-6xl">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                    <div>
                        <SectionBadge number="05" label="Athletics & Sports" />
                        <h2 className="mt-4 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-white">
                            High School Athletic Career
                        </h2>
                        <p className="mt-2 max-w-2xl text-base text-neutral-600 dark:text-neutral-400">
                            Balancing competitive athletics, team leadership, and physical stamina alongside engineering and creative work.
                        </p>
                    </div>

                    {/* Quick Stats Pill */}
                    <div className="glass-pill flex items-center gap-4 rounded-full px-5 py-2.5 text-xs font-semibold self-start md:self-auto">
                        <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span>6 Disciplines</span>
                        </div>
                        <div className="h-3 w-px bg-black/10 dark:bg-white/10" />
                        <span className="text-neutral-600 dark:text-neutral-300">
                            Sir John A. Macdonald C.I.
                        </span>
                    </div>
                </div>

                {/* Sports Bento Grid */}
                <div
                    ref={gridRef}
                    className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
                >
                    {sports.map((sport) => {
                        const Icon = sport.icon;
                        return (
                            <motion.div
                                key={sport.id}
                                whileHover={{ y: -6 }}
                                transition={{ duration: 0.25, ease: "easeOut" }}
                                className="sport-card glass-panel group relative flex flex-col justify-between overflow-hidden rounded-[2.2rem] p-7 shadow-sm transition-all duration-300 hover:shadow-2xl dark:border-white/10"
                            >
                                {/* Ambient Background Gradient Shimmer */}
                                <div
                                    className={`pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-to-br ${sport.accentColor} blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-50`}
                                />

                                <div>
                                    {/* Top Metadata */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-black/5 bg-white text-neutral-800 shadow-xs transition-colors duration-300 group-hover:scale-105 group-hover:bg-neutral-950 group-hover:text-white dark:border-white/10 dark:bg-neutral-800 dark:text-neutral-200 dark:group-hover:bg-white dark:group-hover:text-neutral-950">
                                            <Icon className="h-6 w-6" />
                                        </div>

                                        <span className="rounded-full border border-black/5 bg-black/[0.03] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-500 dark:border-white/10 dark:bg-white/5 dark:text-neutral-400">
                                            {sport.season}
                                        </span>
                                    </div>

                                    {/* Titles */}
                                    <div className="mt-6">
                                        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400 dark:text-neutral-500">
                                            {sport.category}
                                        </span>
                                        <h3 className="mt-1 text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                                            {sport.name}
                                        </h3>
                                        <p className="mt-1 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                                            {sport.headline}
                                        </p>
                                        <p className="mt-3 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                                            {sport.description}
                                        </p>
                                    </div>
                                </div>

                                {/* Bottom Highlights & Stats */}
                                <div className="mt-6 border-t border-black/[0.06] pt-4 dark:border-white/[0.08]">
                                    <div className="flex flex-wrap gap-1.5">
                                        {sport.highlights.map((h) => (
                                            <span
                                                key={h}
                                                className="glass-pill rounded-full px-2.5 py-0.5 text-[10px] font-medium text-neutral-700 dark:text-neutral-300"
                                            >
                                                {h}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="mt-4 grid grid-cols-2 gap-2 border-t border-black/[0.04] pt-3 text-[11px] dark:border-white/[0.04]">
                                        {sport.stats.map((s) => (
                                            <div key={s.label}>
                                                <span className="text-[9px] font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                                                    {s.label}
                                                </span>
                                                <p className="font-semibold text-neutral-800 dark:text-neutral-200">
                                                    {s.value}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Synthesis Philosophy Card */}
                <div className="glass-panel mt-8 rounded-[2rem] p-6 sm:p-8 shadow-sm dark:border-white/10">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="max-w-2xl">
                            <span className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                                Athletic Philosophy &bull; Code &amp; Court
                            </span>
                            <h4 className="mt-1 text-lg font-bold tracking-tight text-neutral-900 dark:text-white">
                                How Sports Elevate My Software Engineering
                            </h4>
                            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                                The grit forged in wet cross-country 5Ks, the lightning-quick reaction speed required in badminton rallies, and the unselfish team communication from volleyball and ice hockey directly mirror high-level software development: staying calm under pressure, iterating fast, and finishing strong.
                            </p>
                        </div>
                        <div className="glass-pill flex items-center justify-center rounded-2xl px-5 py-3 text-center sm:min-w-[170px]">
                            <div>
                                <span className="text-2xl font-black tracking-tight text-neutral-950 dark:text-white">
                                    100%
                                </span>
                                <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                                    Dedication &amp; Focus
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
