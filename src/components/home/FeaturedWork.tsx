"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import SectionBadge from "@/components/SectionBadge";
import { projectsData } from "@/data/projectsData";

const ease = [0.22, 1, 0.36, 1] as const;

export default function FeaturedWork() {
    const flagship = [projectsData["monkey-devs"], projectsData["study-smart"]];
    const compact = [projectsData.focusai, projectsData["life-os"]];

    return (
        <section id="work" className="relative w-full px-6 py-24 sm:py-28">
            <div className="mx-auto max-w-6xl">
                {/* Header */}
                <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <SectionBadge number="02" label="Selected Work" />
                        <h2 className="mt-4 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-white">
                            Things I&apos;ve Shipped
                        </h2>
                        <p className="mt-2 max-w-xl text-base text-neutral-500 dark:text-neutral-400">
                            Flagship software builds, hackathon medalists, and engineering case studies.
                        </p>
                    </div>

                    <Link
                        href="/projects"
                        className="glass-pill inline-flex items-center gap-2 self-start rounded-full px-5 py-2.5 text-xs font-semibold text-neutral-800 transition-all hover:scale-105 hover:bg-white sm:self-auto dark:text-neutral-200 dark:hover:bg-white/10"
                    >
                        <span>View All Projects</span>
                        <span>&rarr;</span>
                    </Link>
                </div>

                {/* Flagship 2-column grid */}
                <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
                    {flagship.map((project, index) => (
                        <motion.article
                            key={project.slug}
                            initial={{ opacity: 0, y: 28 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.65, delay: index * 0.1, ease }}
                            className="glass-panel group flex flex-col justify-between overflow-hidden rounded-[2.2rem] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl dark:border-white/10"
                        >
                            <div>
                                {/* Thumbnail */}
                                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.5rem] border border-black/5 bg-neutral-950 shadow-inner dark:border-white/10">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 50vw"
                                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                    />
                                    <div className="glass-lens-glare pointer-events-none absolute inset-0 opacity-35 transition-opacity duration-300 group-hover:opacity-65" />

                                    <div className="absolute left-4 top-4 flex items-center gap-2">
                                        <span className="rounded-full border border-white/25 bg-black/60 px-3 py-1 font-mono text-[10px] font-semibold text-white backdrop-blur-md">
                                            {project.number} &bull; {project.category}
                                        </span>
                                    </div>

                                    <div className="absolute bottom-4 right-4 rounded-full border border-emerald-400/30 bg-black/65 px-3 py-1 font-mono text-[10px] font-semibold text-emerald-300 backdrop-blur-md">
                                        {project.status}
                                    </div>
                                </div>

                                {/* Copy */}
                                <div className="mt-6 px-1">
                                    <div className="flex items-center justify-between gap-2">
                                        <h3 className="text-2xl font-bold tracking-tight text-neutral-950 dark:text-white">
                                            {project.title}
                                        </h3>
                                        <span className="font-mono text-xs text-neutral-400 dark:text-neutral-500">
                                            {project.year}
                                        </span>
                                    </div>

                                    <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                                        {project.tagline}
                                    </p>

                                    {/* Metrics highlight */}
                                    <div className="mt-4 flex flex-wrap gap-2">
                                        {project.technologies.slice(0, 4).map((tech) => (
                                            <span
                                                key={tech.name}
                                                className="glass-pill rounded-full px-3 py-1 text-[11px] font-medium text-neutral-700 dark:text-neutral-300"
                                            >
                                                {tech.name}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06] px-1 pt-4 dark:border-white/10">
                                <Link
                                    href={`/projects/${project.slug}`}
                                    className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:scale-105 hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
                                >
                                    <span>Read Case Study</span>
                                    <span>&rarr;</span>
                                </Link>

                                {project.demoUrl && (
                                    <a
                                        href={project.demoUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white"
                                    >
                                        <span>Live / Repo</span>
                                        <span>↗</span>
                                    </a>
                                )}
                            </div>
                        </motion.article>
                    ))}
                </div>

                {/* Compact secondary case studies row */}
                <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                    {compact.map((project, index) => (
                        <motion.div
                            key={project.slug}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.55, delay: 0.1 + index * 0.08, ease }}
                        >
                            <Link
                                href={`/projects/${project.slug}`}
                                className="glass-panel group flex items-center justify-between gap-4 rounded-3xl p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10"
                            >
                                <div className="flex items-center gap-4 min-w-0">
                                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-black/5 bg-neutral-900 dark:border-white/10">
                                        <Image
                                            src={project.image}
                                            alt={project.title}
                                            fill
                                            sizes="56px"
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className="min-w-0">
                                        <div className="flex items-center gap-2">
                                            <span className="font-mono text-[10px] font-semibold text-neutral-400">
                                                {project.number}
                                            </span>
                                            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                                                {project.category}
                                            </span>
                                        </div>
                                        <h3 className="truncate text-base font-bold text-neutral-950 transition-colors group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
                                            {project.title}
                                        </h3>
                                        <p className="truncate text-xs text-neutral-500 dark:text-neutral-400">
                                            {project.tagline}
                                        </p>
                                    </div>
                                </div>

                                <span className="shrink-0 font-mono text-xs font-semibold text-neutral-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-neutral-900 dark:group-hover:text-white">
                                    &rarr;
                                </span>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
