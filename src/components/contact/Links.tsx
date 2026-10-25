"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import {
    FaGithub,
    FaLinkedinIn,
    FaInstagram,
    FaEnvelope,
    FaCopy,
    FaCheck,
    FaDiscord,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

interface Contact {
    number: string;
    category: string;
    name: string;
    handle: string;
    description: string;
    href: string;
    action: string;
    icon: React.ComponentType<{ size?: number; className?: string }>;
    copyValue?: string;
    copyLabel?: string;
}

const contacts: Contact[] = [
    {
        number: "01",
        category: "Code & Projects",
        name: "GitHub",
        handle: "@sussybungus",
        description: "Explore open-source repositories, experiments, and codebases.",
        href: "https://github.com/sussybungus",
        action: "View profile",
        icon: FaGithub,
    },
    {
        number: "02",
        category: "Professional",
        name: "LinkedIn",
        handle: "Raymond Lin",
        description: "Connect professionally and follow academic & career updates.",
        href: "https://www.linkedin.com/in/raymondjiaruilin/",
        action: "Connect",
        icon: FaLinkedinIn,
    },
    {
        number: "03",
        category: "Photography",
        name: "Instagram",
        handle: "@sussy_bungus",
        description: "Visual stories, Toronto street snapshots, and 35mm frames.",
        href: "https://www.instagram.com/sussy_bungus/",
        action: "Follow",
        icon: FaInstagram,
    },
    {
        number: "04",
        category: "Community Chat",
        name: "Discord",
        handle: "sussybungus",
        description: "Chat in real-time about software, photography, or hackathons.",
        href: "https://discord.com",
        action: "Open Discord",
        icon: FaDiscord,
        copyValue: "sussybungus",
        copyLabel: "Copy Username",
    },
    {
        number: "05",
        category: "Direct Inquiries",
        name: "Email",
        handle: "toronto4raymond2010@gmail.com",
        description: "Reach out for collaborations, project inquiries, or questions.",
        href: "mailto:toronto4raymond2010@gmail.com",
        action: "Send email",
        icon: FaEnvelope,
        copyValue: "toronto4raymond2010@gmail.com",
        copyLabel: "Copy Email",
    },
    {
        number: "06",
        category: "Developer Thoughts",
        name: "X (Twitter)",
        handle: "@sussybungus",
        description: "Quick tech notes, build logs, and thoughts on creative dev.",
        href: "https://x.com",
        action: "Follow on X",
        icon: FaXTwitter,
    },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function ContactLinks() {
    const [copiedMap, setCopiedMap] = useState<Record<string, boolean>>({});

    const handleCopy = (e: React.MouseEvent, key: string, value: string) => {
        e.preventDefault();
        e.stopPropagation();
        navigator.clipboard.writeText(value);
        setCopiedMap((prev) => ({ ...prev, [key]: true }));
        setTimeout(() => {
            setCopiedMap((prev) => ({ ...prev, [key]: false }));
        }, 2200);
    };

    return (
        <section className="px-6 pb-24">
            <div className="mx-auto max-w-6xl">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {contacts.map((contact, index) => {
                        const Icon = contact.icon;
                        const isCopied = !!copiedMap[contact.number];

                        return (
                            <motion.div
                                key={contact.number}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{
                                    duration: 0.65,
                                    delay: index * 0.06,
                                    ease,
                                }}
                            >
                                <Link
                                    href={contact.href}
                                    target={contact.copyValue && contact.name === "Email" ? undefined : "_blank"}
                                    rel={contact.copyValue && contact.name === "Email" ? undefined : "noopener noreferrer"}
                                    className="group block h-full"
                                >
                                    <motion.div
                                        whileHover={{ y: -5 }}
                                        transition={{ duration: 0.25, ease: "easeOut" }}
                                        className="glass-panel flex min-h-[250px] flex-col justify-between rounded-[2.2rem] p-7 shadow-sm transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 sm:p-8 dark:border-white/10"
                                    >
                                        {/* Top */}
                                        <div className="flex items-center justify-between">
                                            <span className="font-mono text-xs font-semibold text-neutral-400 dark:text-neutral-500">
                                                {contact.number}
                                            </span>

                                            <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-neutral-500 dark:text-neutral-400">
                                                {contact.category}
                                            </span>
                                        </div>

                                        {/* Middle */}
                                        <div className="mt-6">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-black/5 bg-white text-neutral-700 shadow-xs transition-colors duration-300 group-hover:text-black dark:border-white/10 dark:bg-neutral-800 dark:text-neutral-300 dark:group-hover:text-white">
                                                    <Icon size={18} aria-hidden="true" />
                                                </div>

                                                <h2 className="text-2xl font-bold tracking-tight text-neutral-900 group-hover:text-black dark:text-white sm:text-3xl">
                                                    {contact.name}
                                                </h2>
                                            </div>

                                            <p className="mt-3 font-mono text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                                                {contact.handle}
                                            </p>

                                            <p className="mt-2 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
                                                {contact.description}
                                            </p>
                                        </div>

                                        {/* Bottom Actions */}
                                        <div className="mt-6 flex items-center justify-between border-t border-black/[0.05] pt-4 dark:border-white/[0.08]">
                                            <div className="flex items-center gap-1.5">
                                                <span className="text-xs font-semibold text-neutral-700 group-hover:text-neutral-950 dark:text-neutral-300 dark:group-hover:text-white">
                                                    {contact.action}
                                                </span>
                                                <span className="text-xs text-neutral-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5 group-hover:text-black dark:group-hover:text-white">
                                                    ↗
                                                </span>
                                            </div>

                                            {contact.copyValue && (
                                                <button
                                                    type="button"
                                                    onClick={(e) => handleCopy(e, contact.number, contact.copyValue!)}
                                                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/10 bg-white/80 px-3 py-1.5 text-xs font-medium text-neutral-700 shadow-2xs backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-white hover:text-black dark:border-white/10 dark:bg-white/10 dark:text-neutral-200 dark:hover:bg-white/20"
                                                    title={`Copy ${contact.name}`}
                                                >
                                                    {isCopied ? (
                                                        <>
                                                            <FaCheck className="text-emerald-500" />
                                                            <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                                                                Copied!
                                                            </span>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <FaCopy className="text-neutral-400" />
                                                            <span>{contact.copyLabel || "Copy"}</span>
                                                        </>
                                                    )}
                                                </button>
                                            )}
                                        </div>
                                    </motion.div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
