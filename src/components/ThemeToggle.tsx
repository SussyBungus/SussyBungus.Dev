"use client";

import { useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { FaMoon, FaSun } from "react-icons/fa";

function subscribe(callback: () => void) {
    window.addEventListener("theme-change", callback);
    return () => window.removeEventListener("theme-change", callback);
}

function getSnapshot() {
    return document.documentElement.classList.contains("dark");
}

function getServerSnapshot() {
    return false;
}

export default function ThemeToggle() {
    const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

    const toggleTheme = () => {
        const nextDark = !document.documentElement.classList.contains("dark");
        if (nextDark) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
        window.dispatchEvent(new Event("theme-change"));
    };

    return (
        <motion.button
            type="button"
            onClick={toggleTheme}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            title={isDark ? "Switch to daylight mode" : "Switch to night glass mode"}
            aria-label={isDark ? "Switch to daylight mode" : "Switch to night glass mode"}
            className="relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-black/5 bg-black/[0.04] text-neutral-600 transition-colors hover:bg-black/10 hover:text-neutral-950 dark:border-white/10 dark:bg-white/5 dark:text-neutral-300 dark:hover:bg-white/15 dark:hover:text-white"
        >
            <motion.div
                initial={false}
                animate={{ rotate: isDark ? 180 : 0, scale: isDark ? 0.9 : 1 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center justify-center"
            >
                {isDark ? (
                    <FaMoon className="h-3.5 w-3.5 text-amber-300" />
                ) : (
                    <FaSun className="h-3.5 w-3.5 text-amber-500" />
                )}
            </motion.div>
        </motion.button>
    );
}
