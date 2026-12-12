"use client";

import { useEffect, useState } from "react";

const sections = [
    { id: "hero", label: "00 Hero" },
    { id: "about", label: "01 About" },
    { id: "work", label: "02 Work" },
    { id: "currently", label: "03 Focus" },
    { id: "journal", label: "04 Journal" },
    { id: "connect", label: "05 Connect" },
];

export default function SectionRail() {
    const [activeId, setActiveId] = useState("hero");

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id);
                    }
                }
            },
            {
                rootMargin: "-40% 0px -45% 0px",
                threshold: 0.01,
            }
        );

        for (const section of sections) {
            const el = document.getElementById(section.id);
            if (el) observer.observe(el);
        }

        return () => observer.disconnect();
    }, []);

    const scrollTo = (id: string) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <aside
            aria-label="Section navigation"
            className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2 2xl:flex"
        >
            <div className="glass-panel flex flex-col gap-2 rounded-full px-2.5 py-3 shadow-lg dark:border-white/10">
                {sections.map((section) => {
                    const isActive = activeId === section.id;
                    return (
                        <button
                            key={section.id}
                            type="button"
                            onClick={() => scrollTo(section.id)}
                            title={section.label}
                            aria-label={`Scroll to ${section.label}`}
                            className="group relative flex h-5 w-5 cursor-pointer items-center justify-center"
                        >
                            {/* Tooltip */}
                            <span className="glass-pill pointer-events-none absolute right-8 whitespace-nowrap rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                                {section.label}
                            </span>

                            <span
                                className={`block rounded-full transition-all duration-300 ${
                                    isActive
                                        ? "h-2.5 w-2.5 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"
                                        : "h-1.5 w-1.5 bg-neutral-400/60 group-hover:scale-125 group-hover:bg-neutral-700 dark:bg-neutral-500/60 dark:group-hover:bg-white"
                                }`}
                            />
                        </button>
                    );
                })}
            </div>
        </aside>
    );
}
