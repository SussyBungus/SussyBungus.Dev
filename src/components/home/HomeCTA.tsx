"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import SectionBadge from "@/components/SectionBadge";
import { FaCopy, FaCheck, FaFileAlt } from "react-icons/fa";

export default function HomeCTA() {
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = () => {
        navigator.clipboard.writeText("toronto4raymond2010@gmail.com");
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
    };

    return (
        <section id="connect" className="px-6 py-24">
            <div className="mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="glass-panel relative overflow-hidden rounded-[2.5rem] p-10 sm:p-14 md:p-20 dark:border-white/10"
                >
                    {/* Ambient glow */}
                    <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-500/[0.06] blur-3xl dark:bg-emerald-500/[0.08]" />
                    <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-sky-500/[0.05] blur-3xl dark:bg-sky-500/[0.08]" />

                    <div className="relative">
                        <SectionBadge number="05" label="Let's Connect" />

                        <div className="mt-8 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
                            <div>
                                <h2 className="max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-[-0.04em] text-neutral-950 sm:text-5xl lg:text-6xl dark:text-white">
                                    Have an idea?
                                    <br />
                                    Let&apos;s build something.
                                </h2>

                                <p className="mt-5 max-w-lg text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-300">
                                    Open to collaborating on web projects, hackathon teams, photography walks around Toronto, or just talking tech.
                                </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-3">
                                <Link
                                    href="/contact"
                                    className="group inline-flex items-center gap-2.5 rounded-full bg-neutral-950 px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:scale-105 hover:bg-neutral-800 hover:shadow-xl dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
                                >
                                    <span>Get In Touch</span>
                                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                                        &rarr;
                                    </span>
                                </Link>

                                <button
                                    type="button"
                                    onClick={handleCopyEmail}
                                    className="glass-pill inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-3.5 text-sm font-medium text-neutral-800 transition-all duration-300 hover:scale-105 hover:bg-white dark:text-neutral-200 dark:hover:bg-white/10"
                                    title="Copy email to clipboard"
                                >
                                    {copied ? (
                                        <>
                                            <FaCheck className="text-emerald-500" />
                                            <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                                                Email Copied!
                                            </span>
                                        </>
                                    ) : (
                                        <>
                                            <FaCopy className="text-neutral-400" />
                                            <span>Copy Email</span>
                                        </>
                                    )}
                                </button>

                                <button
                                    type="button"
                                    onClick={() => window.dispatchEvent(new Event("open-resume-modal"))}
                                    className="glass-pill inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-3.5 text-sm font-medium text-neutral-800 transition-all duration-300 hover:scale-105 hover:bg-white dark:text-neutral-200 dark:hover:bg-white/10"
                                    title="Open Resume Modal"
                                >
                                    <FaFileAlt className="text-neutral-400" />
                                    <span>Resume</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
