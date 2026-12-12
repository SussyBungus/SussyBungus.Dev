"use client";

const stackItems = [
    { name: "Next.js 16", category: "Framework" },
    { name: "React 19", category: "UI" },
    { name: "TypeScript", category: "Language" },
    { name: "Python", category: "Backend / AI" },
    { name: "FastAPI", category: "API" },
    { name: "Supabase", category: "Database" },
    { name: "Tailwind CSS v4", category: "Styling" },
    { name: "GSAP", category: "Motion" },
    { name: "Framer Motion", category: "Physics" },
    { name: "Canon EOS R50", category: "35mm Optics" },
];

export default function TechMarquee() {
    const items = [...stackItems, ...stackItems];

    return (
        <div className="relative w-full overflow-hidden border-y border-black/[0.05] bg-white/30 py-4 backdrop-blur-sm dark:border-white/[0.06] dark:bg-white/[0.02]">
            {/* Edge gradient fade */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--background)] to-transparent sm:w-28" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--background)] to-transparent sm:w-28" />

            <div className="animate-marquee flex items-center gap-3">
                {items.map((item, index) => (
                    <div
                        key={`${item.name}-${index}`}
                        className="glass-pill inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-neutral-700 dark:text-neutral-300"
                    >
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500/80" />
                        <span className="font-semibold text-neutral-900 dark:text-white">
                            {item.name}
                        </span>
                        <span className="font-mono text-[10px] text-neutral-400 dark:text-neutral-500">
                            {item.category}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
