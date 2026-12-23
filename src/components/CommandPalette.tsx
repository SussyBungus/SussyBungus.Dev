"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
    FaHome,
    FaUser,
    FaLaptopCode,
    FaCamera,
    FaSlidersH,
    FaEnvelope,
    FaGithub,
    FaCopy,
    FaCheck,
    FaSearch,
    FaPenNib,
    FaFileAlt,
    FaMoon,
    FaSnowflake,
    FaMagic,
} from "react-icons/fa";
import { FESTIVE_THEMES, FestiveMode, setFestiveMode } from "@/lib/festiveTheme";

interface CommandItem {
    id: string;
    title: string;
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
    action: () => void;
    category: "Navigation" | "Actions" | "Seasonal" | "External";
}

export default function CommandPalette() {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [copied, setCopied] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "k") {
                e.preventDefault();
                setIsOpen((open) => !open);
            }
            if (e.key === "Escape") {
                setIsOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    const copyEmail = () => {
        navigator.clipboard.writeText("toronto4raymond2010@gmail.com");
        setCopied(true);
        setTimeout(() => {
            setCopied(false);
            setIsOpen(false);
        }, 1200);
    };

    const toggleTheme = () => {
        const isDark = document.documentElement.classList.contains("dark");
        if (isDark) {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        } else {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        }
        window.dispatchEvent(new Event("theme-change"));
        setIsOpen(false);
    };

    const openResume = () => {
        setIsOpen(false);
        window.dispatchEvent(new Event("open-resume-modal"));
    };

    const applyFestive = (mode: FestiveMode) => {
        setFestiveMode(mode);
        setIsOpen(false);
    };

    const commands: CommandItem[] = [
        {
            id: "home",
            title: "Home",
            subtitle: "Return to the main page",
            icon: FaHome,
            action: () => {
                router.push("/");
                setIsOpen(false);
            },
            category: "Navigation",
        },
        {
            id: "about",
            title: "About",
            subtitle: "Bio, journey, high school sports, and background",
            icon: FaUser,
            action: () => {
                router.push("/about");
                setIsOpen(false);
            },
            category: "Navigation",
        },
        {
            id: "projects",
            title: "Projects",
            subtitle: "View software tools and case studies",
            icon: FaLaptopCode,
            action: () => {
                router.push("/projects");
                setIsOpen(false);
            },
            category: "Navigation",
        },
        {
            id: "writing",
            title: "Writing & DevLog",
            subtitle: "Articles on Next.js, Toronto photography, and hackathons",
            icon: FaPenNib,
            action: () => {
                router.push("/writing");
                setIsOpen(false);
            },
            category: "Navigation",
        },
        {
            id: "photography",
            title: "Photography",
            subtitle: "Camera frames, gear, and visual story",
            icon: FaCamera,
            action: () => {
                router.push("/photography");
                setIsOpen(false);
            },
            category: "Navigation",
        },
        {
            id: "setup",
            title: "Setup & Gear",
            subtitle: "Developer workspace and camera kit",
            icon: FaSlidersH,
            action: () => {
                router.push("/setup");
                setIsOpen(false);
            },
            category: "Navigation",
        },
        {
            id: "contact",
            title: "Contact",
            subtitle: "Send a message or connect online",
            icon: FaEnvelope,
            action: () => {
                router.push("/contact");
                setIsOpen(false);
            },
            category: "Navigation",
        },
        {
            id: "resume",
            title: "View Resume / CV",
            subtitle: "Preview high school credentials, honors, and PDF download",
            icon: FaFileAlt,
            action: openResume,
            category: "Actions",
        },
        {
            id: "toggle-dark",
            title: "Toggle Night Glass Mode",
            subtitle: "Switch between daylight glass and dark obsidian theme",
            icon: FaMoon,
            action: toggleTheme,
            category: "Actions",
        },
        {
            id: "copy-email",
            title: copied ? "Copied to Clipboard!" : "Copy Email",
            subtitle: "toronto4raymond2010@gmail.com",
            icon: copied ? FaCheck : FaCopy,
            action: copyEmail,
            category: "Actions",
        },
        {
            id: "festive-auto",
            title: "Seasonal Theme: Auto-Detect",
            subtitle: "Automatically matches Holidays, CNY, Mid-Autumn, Sakura & Autumn",
            icon: FaMagic,
            action: () => applyFestive("auto"),
            category: "Seasonal",
        },
        {
            id: "festive-cny",
            title: `Theme: ${FESTIVE_THEMES.cny.name}`,
            subtitle: "Crimson & gold lantern embers with 农历新年 greeting",
            icon: FaSnowflake,
            action: () => applyFestive("cny"),
            category: "Seasonal",
        },
        {
            id: "festive-mid-autumn",
            title: `Theme: ${FESTIVE_THEMES["mid-autumn"].name}`,
            subtitle: "Golden moonlight glow & floating lanterns (中秋节)",
            icon: FaSnowflake,
            action: () => applyFestive("mid-autumn"),
            category: "Seasonal",
        },
        {
            id: "festive-holiday",
            title: `Theme: ${FESTIVE_THEMES.holiday.name}`,
            subtitle: "Gentle winter snowfall & icy aurora glow",
            icon: FaSnowflake,
            action: () => applyFestive("holiday"),
            category: "Seasonal",
        },
        {
            id: "festive-sakura",
            title: `Theme: ${FESTIVE_THEMES.sakura.name}`,
            subtitle: "Soft High Park cherry blossom petals & sakura glow",
            icon: FaSnowflake,
            action: () => applyFestive("sakura"),
            category: "Seasonal",
        },
        {
            id: "festive-autumn",
            title: `Theme: ${FESTIVE_THEMES.autumn.name}`,
            subtitle: "Crisp October maple glow & falling leaves",
            icon: FaSnowflake,
            action: () => applyFestive("autumn"),
            category: "Seasonal",
        },
        {
            id: "festive-off",
            title: "Disable Festive Effects",
            subtitle: "Pure minimal glass without seasonal particles",
            icon: FaSnowflake,
            action: () => applyFestive("none"),
            category: "Seasonal",
        },
        {
            id: "github",
            title: "GitHub Profile",
            subtitle: "@SussyBungus on GitHub",
            icon: FaGithub,
            action: () => {
                window.open("https://github.com/SussyBungus", "_blank");
                setIsOpen(false);
            },
            category: "External",
        },
    ];

    const filtered = commands.filter(
        (cmd) =>
            cmd.title.toLowerCase().includes(search.toLowerCase()) ||
            cmd.subtitle.toLowerCase().includes(search.toLowerCase()) ||
            cmd.category.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsOpen(false)}
                    className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4 pt-20 backdrop-blur-md sm:pt-28"
                >
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0, y: -15 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.95, opacity: 0, y: -15 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        onClick={(e) => e.stopPropagation()}
                        className="glass-panel w-full max-w-xl overflow-hidden rounded-[2rem] border border-white/80 p-4 shadow-2xl backdrop-blur-3xl dark:border-white/10 dark:bg-neutral-900/90"
                    >
                        {/* Input bar */}
                        <div className="flex items-center gap-3 border-b border-black/5 px-3 pb-3 dark:border-white/10">
                            <FaSearch className="text-neutral-400" />
                            <input
                                type="text"
                                autoFocus
                                placeholder="Search pages, projects, or actions... (Esc to close)"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full bg-transparent text-sm font-medium text-neutral-900 outline-none placeholder:text-neutral-400 dark:text-white"
                            />
                            <span className="rounded-md border border-black/10 bg-black/5 px-2 py-0.5 font-mono text-[10px] text-neutral-400 dark:border-white/10 dark:bg-white/5">
                                ESC
                            </span>
                        </div>

                        {/* Commands list */}
                        <div className="mt-2 max-h-[340px] space-y-1 overflow-y-auto py-1">
                            {filtered.length === 0 ? (
                                <p className="px-4 py-8 text-center text-xs text-neutral-400">
                                    No matching commands found.
                                </p>
                            ) : (
                                filtered.map((cmd) => {
                                    const Icon = cmd.icon;
                                    return (
                                        <button
                                            key={cmd.id}
                                            type="button"
                                            onClick={cmd.action}
                                            className="group flex w-full cursor-pointer items-center justify-between rounded-2xl px-3.5 py-2.5 text-left transition-colors hover:bg-black/5 dark:hover:bg-white/5"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-black/5 bg-white/60 text-neutral-700 shadow-2xs group-hover:scale-105 transition-transform dark:border-white/10 dark:bg-white/5 dark:text-neutral-300">
                                                    <Icon className="h-3.5 w-3.5" />
                                                </div>
                                                <div>
                                                    <p className="text-xs font-semibold text-neutral-900 dark:text-white">
                                                        {cmd.title}
                                                    </p>
                                                    <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
                                                        {cmd.subtitle}
                                                    </p>
                                                </div>
                                            </div>
                                            <span className="font-mono text-[10px] uppercase text-neutral-400 dark:text-neutral-500">
                                                {cmd.category}
                                            </span>
                                        </button>
                                    );
                                })
                            )}
                        </div>

                        {/* Footer hint */}
                        <div className="mt-2 flex items-center justify-between border-t border-black/5 px-3 pt-2 text-[10px] text-neutral-400 dark:border-white/10 dark:text-neutral-500">
                            <span>Press Cmd+K anytime</span>
                            <span>Sussy Bungus Dev</span>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
