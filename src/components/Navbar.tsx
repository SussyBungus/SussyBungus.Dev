"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import ThemeToggle from "@/components/ThemeToggle";

const links = [
    { name: "About", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Writing", href: "/writing" },
    { name: "Photography", href: "/photography" },
    { name: "Setup", href: "/setup" },
    { name: "Contact", href: "/contact" },
];

export default function Navbar() {
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 sm:px-6">
            <nav className="mx-auto max-w-5xl">
                {/* Main glossy glass navbar */}
                <div className="flex items-center justify-between rounded-full border border-white/80 bg-white/70 px-4 py-2 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.06),inset_0_1px_1px_0_rgba(255,255,255,0.95)] backdrop-blur-2xl transition-all duration-300 sm:px-6 dark:border-white/10 dark:bg-neutral-900/80 dark:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.6)]">
                    {/* Logo */}
                    <Link
                        href="/"
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-center gap-2"
                    >
                        <motion.span
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            transition={{
                                type: "spring",
                                stiffness: 400,
                                damping: 25,
                            }}
                            className="inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-sm font-semibold tracking-tight text-neutral-900 dark:text-white"
                        >
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                            </span>
                            Sussy Bungus.Idk
                        </motion.span>
                    </Link>

                    {/* Desktop links with sliding glass pill, Cmd+K & Night Glass toggle */}
                    <div className="hidden items-center gap-1 sm:flex">
                        {links.map((link) => {
                            const active =
                                pathname === link.href ||
                                (link.href !== "/" && pathname.startsWith(link.href));

                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="relative px-3 py-1.5 text-xs font-medium tracking-tight transition-colors duration-200"
                                >
                                    {active && (
                                        <motion.div
                                            layoutId="active-pill"
                                            transition={{
                                                type: "spring",
                                                stiffness: 380,
                                                damping: 30,
                                            }}
                                            className="absolute inset-0 rounded-full border border-black/[0.08] bg-black/[0.05] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.8)] dark:border-white/15 dark:bg-white/10 dark:shadow-none"
                                        />
                                    )}
                                    <span
                                        className={`relative z-10 ${
                                            active
                                                ? "font-semibold text-neutral-950 dark:text-white"
                                                : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
                                        }`}
                                    >
                                        {link.name}
                                    </span>
                                </Link>
                            );
                        })}

                        {/* Quick Command Palette trigger */}
                        <button
                            type="button"
                            onClick={() => {
                                window.dispatchEvent(
                                    new KeyboardEvent("keydown", {
                                        key: "k",
                                        metaKey: true,
                                        bubbles: true,
                                    })
                                );
                            }}
                            title="Open Command Palette (Cmd + K)"
                            aria-label="Open Command Palette"
                            className="ml-2 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/5 bg-black/[0.04] px-2.5 py-1 text-[11px] font-mono font-medium text-neutral-500 transition-colors hover:bg-black/10 hover:text-neutral-900 dark:border-white/10 dark:bg-white/5 dark:text-neutral-400 dark:hover:bg-white/15 dark:hover:text-white"
                        >
                            <span>⌘K</span>
                        </button>

                        {/* Night Glass Theme Toggle */}
                        <div className="ml-1">
                            <ThemeToggle />
                        </div>
                    </div>

                    {/* Mobile menu right side with ThemeToggle & Hamburger */}
                    <div className="flex items-center gap-2 sm:hidden">
                        <ThemeToggle />
                        <motion.button
                            type="button"
                            aria-label={menuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={menuOpen}
                            onClick={() => setMenuOpen((open) => !open)}
                            whileTap={{ scale: 0.9 }}
                            className="rounded-full p-2 text-neutral-700 transition-colors hover:bg-black/5 dark:text-neutral-200 dark:hover:bg-white/10"
                        >
                            <motion.div
                                animate={menuOpen ? "open" : "closed"}
                                className="flex h-5 w-5 flex-col justify-center gap-1.5"
                            >
                                <motion.span
                                    variants={{
                                        closed: { rotate: 0, y: 0 },
                                        open: { rotate: 45, y: 4 },
                                    }}
                                    className="block h-px w-5 bg-current"
                                />
                                <motion.span
                                    variants={{
                                        closed: { opacity: 1 },
                                        open: { opacity: 0 },
                                    }}
                                    className="block h-px w-5 bg-current"
                                />
                                <motion.span
                                    variants={{
                                        closed: { rotate: 0, y: 0 },
                                        open: { rotate: -45, y: -4 },
                                    }}
                                    className="block h-px w-5 bg-current"
                                />
                            </motion.div>
                        </motion.button>
                    </div>
                </div>

                {/* Mobile glass menu dropdown */}
                <AnimatePresence>
                    {menuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -10, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.97 }}
                            transition={{
                                duration: 0.22,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="mt-2 overflow-hidden rounded-3xl border border-white/80 bg-white/90 p-3 shadow-2xl backdrop-blur-2xl sm:hidden dark:border-white/10 dark:bg-neutral-900/90"
                        >
                            {links.map((link, index) => {
                                const active =
                                    pathname === link.href ||
                                    (link.href !== "/" && pathname.startsWith(link.href));

                                return (
                                    <motion.div
                                        key={link.href}
                                        initial={{ opacity: 0, x: -8 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{
                                            delay: index * 0.03,
                                            duration: 0.2,
                                        }}
                                    >
                                        <Link
                                            href={link.href}
                                            onClick={() => setMenuOpen(false)}
                                        >
                                            <div
                                                className={`rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                                                    active
                                                        ? "bg-black/5 font-semibold text-neutral-950 dark:bg-white/10 dark:text-white"
                                                        : "text-neutral-500 hover:bg-black/5 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-white/5 dark:hover:text-white"
                                                }`}
                                            >
                                                {link.name}
                                            </div>
                                        </Link>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </header>
    );
}
