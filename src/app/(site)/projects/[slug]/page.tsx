import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { projectsData } from "@/data/projectsData";
import SectionBadge from "@/components/SectionBadge";
import {
    FaArrowLeft,
    FaExternalLinkAlt,
    FaGithub,
    FaCheckCircle,
    FaExclamationTriangle,
    FaCogs,
    FaLightbulb,
} from "react-icons/fa";

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return Object.keys(projectsData).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const project = projectsData[slug];
    if (!project) return { title: "Project Not Found" };

    return {
        title: `${project.title} — Case Study | Sussy Bungus.Dev`,
        description: project.overview,
    };
}

export default async function ProjectCaseStudyPage({ params }: Props) {
    const { slug } = await params;
    const project = projectsData[slug];

    if (!project) {
        notFound();
    }

    const allSlugs = Object.keys(projectsData);
    const currentIndex = allSlugs.indexOf(slug);
    const nextSlug = allSlugs[(currentIndex + 1) % allSlugs.length];
    const nextProject = projectsData[nextSlug];

    return (
        <main className="px-4 pb-24 pt-28 sm:px-6 sm:pt-32">
            <article className="mx-auto max-w-5xl">
                {/* Back button & Breadcrumb */}
                <div className="mb-8 flex items-center justify-between">
                    <Link
                        href="/projects"
                        className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-neutral-700 transition-all hover:scale-105 hover:bg-white hover:text-black dark:text-neutral-300 dark:hover:bg-white/10 dark:hover:text-white"
                    >
                        <FaArrowLeft className="text-[10px]" />
                        <span>All Projects</span>
                    </Link>

                    <span className="font-mono text-xs font-semibold uppercase tracking-widest text-neutral-400">
                        Case Study &bull; {project.number}
                    </span>
                </div>

                {/* Hero Header */}
                <div className="glass-panel overflow-hidden rounded-[2.5rem] p-8 shadow-xl sm:p-12 dark:border-white/10">
                    <div className="flex flex-wrap items-center gap-3">
                        <SectionBadge number={project.number} label={project.category} />
                        <span className="rounded-full border border-black/5 bg-black/[0.04] px-3 py-1 font-mono text-[11px] font-semibold text-neutral-500 dark:border-white/10 dark:bg-white/5 dark:text-neutral-400">
                            {project.year}
                        </span>
                        <span className="rounded-full bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                            {project.status}
                        </span>
                    </div>

                    <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-neutral-950 sm:text-5xl md:text-6xl dark:text-white">
                        {project.title}
                    </h1>

                    <p className="mt-4 max-w-3xl text-lg font-medium leading-relaxed text-neutral-600 sm:text-xl dark:text-neutral-300">
                        {project.tagline}
                    </p>

                    {/* Action buttons */}
                    <div className="mt-8 flex flex-wrap items-center gap-3.5">
                        {project.demoUrl && (
                            <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:scale-105 hover:bg-neutral-900 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
                            >
                                <span>Launch Live Project</span>
                                <FaExternalLinkAlt className="text-xs" />
                            </a>
                        )}

                        {project.githubUrl && (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-neutral-800 transition-all hover:scale-105 hover:bg-white dark:text-neutral-200 dark:hover:bg-white/10"
                            >
                                <FaGithub className="text-sm" />
                                <span>Source Code</span>
                            </a>
                        )}
                    </div>

                    {/* Key Metrics row */}
                    {project.metrics && project.metrics.length > 0 && (
                        <div className="mt-10 grid grid-cols-1 gap-4 border-t border-black/10 pt-8 sm:grid-cols-3 dark:border-white/10">
                            {project.metrics.map((m) => (
                                <div
                                    key={m.label}
                                    className="glass-pill rounded-2xl p-4 transition-all hover:-translate-y-0.5"
                                >
                                    <span className="text-2xl font-black tracking-tight text-neutral-950 dark:text-white sm:text-3xl">
                                        {m.value}
                                    </span>
                                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                                        {m.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Main Project Visual Frame */}
                <div className="glass-panel relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-[2.5rem] border border-white/80 p-2 shadow-2xl dark:border-white/10">
                    <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-neutral-950">
                        <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 1024px"
                            className="object-cover"
                        />
                        <div className="glass-lens-glare pointer-events-none absolute inset-0 opacity-40" />
                    </div>
                </div>

                {/* Section: Overview */}
                <div className="glass-panel mt-12 rounded-[2.5rem] p-8 sm:p-12 dark:border-white/10">
                    <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                        Project Overview &bull; Motivation
                    </span>
                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl dark:text-white">
                        Executive Summary
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-300">
                        {project.overview}
                    </p>
                </div>

                {/* Section: Problem vs Solution */}
                <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
                    {/* Problem */}
                    <div className="glass-panel rounded-[2.2rem] p-8 shadow-sm dark:border-white/10">
                        <div className="flex items-center gap-2.5 text-rose-500">
                            <FaExclamationTriangle className="text-lg" />
                            <span className="font-mono text-xs font-bold uppercase tracking-wider">
                                The Challenge
                            </span>
                        </div>
                        <h3 className="mt-3 text-xl font-bold tracking-tight text-neutral-900 dark:text-white">
                            {project.problem.headline}
                        </h3>
                        <ul className="mt-5 space-y-3">
                            {project.problem.details.map((point) => (
                                <li key={point} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Solution */}
                    <div className="glass-panel rounded-[2.2rem] p-8 shadow-sm dark:border-white/10">
                        <div className="flex items-center gap-2.5 text-emerald-500">
                            <FaCheckCircle className="text-lg" />
                            <span className="font-mono text-xs font-bold uppercase tracking-wider">
                                The Solution
                            </span>
                        </div>
                        <h3 className="mt-3 text-xl font-bold tracking-tight text-neutral-900 dark:text-white">
                            {project.solution.headline}
                        </h3>
                        <ul className="mt-5 space-y-3">
                            {project.solution.details.map((point) => (
                                <li key={point} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Section: System Architecture Diagram */}
                <div className="glass-panel mt-12 rounded-[2.5rem] p-8 sm:p-12 dark:border-white/10">
                    <div className="flex items-center gap-2 text-sky-500">
                        <FaCogs className="text-lg" />
                        <span className="font-mono text-xs font-bold uppercase tracking-wider">
                            Engineering Blueprint
                        </span>
                    </div>
                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl dark:text-white">
                        {project.architecture.headline}
                    </h2>
                    <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                        {project.architecture.description}
                    </p>

                    {/* Visual Architecture Flowchart Nodes */}
                    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {project.architecture.flow.map((node, i) => (
                            <div
                                key={node.step}
                                className="glass-panel relative flex flex-col justify-between rounded-2xl p-5 shadow-xs transition-all hover:-translate-y-1 dark:border-white/5"
                            >
                                <div>
                                    <div className="flex items-center justify-between">
                                        <span className="font-mono text-xs font-bold text-sky-500 dark:text-sky-400">
                                            Stage {node.step}
                                        </span>
                                        {i < project.architecture.flow.length - 1 && (
                                            <span className="hidden text-xs text-neutral-400 lg:inline">
                                                &rarr;
                                            </span>
                                        )}
                                    </div>
                                    <h4 className="mt-3 text-sm font-bold tracking-tight text-neutral-900 dark:text-white">
                                        {node.title}
                                    </h4>
                                    <p className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                                        {node.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Section: Tech Stack Breakdown */}
                <div className="glass-panel mt-10 rounded-[2.5rem] p-8 sm:p-12 dark:border-white/10">
                    <span className="font-mono text-xs font-semibold uppercase tracking-widest text-neutral-400">
                        Stack Breakdown &bull; Architectural Roles
                    </span>
                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl dark:text-white">
                        Technologies Leveraged
                    </h2>

                    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {project.technologies.map((t) => (
                            <div
                                key={t.name}
                                className="glass-pill rounded-2xl p-4 transition-all hover:bg-white dark:hover:bg-white/10"
                            >
                                <span className="font-mono text-xs font-bold text-neutral-900 dark:text-white">
                                    {t.name}
                                </span>
                                <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
                                    {t.role}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Section: Technical Challenges & Resolutions */}
                <div className="glass-panel mt-10 rounded-[2.5rem] p-8 sm:p-12 dark:border-white/10">
                    <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-500">
                        Behind the Scenes &bull; Problem Solving
                    </span>
                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl dark:text-white">
                        Technical Challenges Overcome
                    </h2>

                    <div className="mt-6 space-y-5">
                        {project.challenges.map((c, i) => (
                            <div
                                key={c.title}
                                className="rounded-2xl border border-black/5 bg-black/[0.02] p-6 dark:border-white/5 dark:bg-white/[0.02]"
                            >
                                <div className="flex items-center gap-2">
                                    <span className="font-mono text-xs font-bold text-amber-500">
                                        0{i + 1}
                                    </span>
                                    <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                                        {c.title}
                                    </h3>
                                </div>
                                <p className="mt-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                                    <strong className="text-neutral-800 dark:text-neutral-200">The Problem: </strong>
                                    {c.description}
                                </p>
                                <p className="mt-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                                    <strong className="text-emerald-600 dark:text-emerald-400">The Solution: </strong>
                                    {c.resolution}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Section: Key Learnings & Takeaways */}
                <div className="glass-panel mt-10 rounded-[2.5rem] p-8 sm:p-12 dark:border-white/10">
                    <div className="flex items-center gap-2 text-amber-500">
                        <FaLightbulb className="text-lg" />
                        <span className="font-mono text-xs font-bold uppercase tracking-wider">
                            Key Takeaways
                        </span>
                    </div>
                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl dark:text-white">
                        What This Project Taught Me
                    </h2>

                    <div className="mt-6 space-y-3">
                        {project.learnings.map((l, i) => (
                            <div
                                key={l}
                                className="glass-pill flex items-start gap-3 rounded-2xl p-4 dark:border-white/5"
                            >
                                <span className="font-mono text-xs font-bold text-emerald-500">
                                    0{i + 1}
                                </span>
                                <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
                                    {l}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Footer Navigation: Next Project CTA */}
                <div className="glass-panel mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 rounded-[2.5rem] p-8 sm:p-10 dark:border-white/10">
                    <div>
                        <span className="font-mono text-xs uppercase tracking-widest text-neutral-400">
                            Up Next &bull; Case Study {nextProject.number}
                        </span>
                        <h3 className="mt-1 text-2xl font-bold tracking-tight text-neutral-950 dark:text-white">
                            {nextProject.title}
                        </h3>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">
                            {nextProject.category}
                        </p>
                    </div>

                    <Link
                        href={`/projects/${nextProject.slug}`}
                        className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:scale-105 hover:bg-neutral-900 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
                    >
                        <span>Read Next Case Study</span>
                        <span>&rarr;</span>
                    </Link>
                </div>
            </article>
        </main>
    );
}
