"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import {
    FESTIVE_THEMES,
    FestiveMode,
    FestiveThemeConfig,
    getStoredFestiveMode,
    resolveActiveFestiveTheme,
} from "@/lib/festiveTheme";

function subscribe(callback: () => void) {
    window.addEventListener("festive-change", callback);
    window.addEventListener("storage", callback);
    return () => {
        window.removeEventListener("festive-change", callback);
        window.removeEventListener("storage", callback);
    };
}

function getModeSnapshot(): FestiveMode {
    return getStoredFestiveMode();
}

function getModeServerSnapshot(): FestiveMode {
    return "none";
}

export function useFestiveTheme(): {
    mode: FestiveMode;
    theme: FestiveThemeConfig;
} {
    const mode = useSyncExternalStore(
        subscribe,
        getModeSnapshot,
        getModeServerSnapshot
    );
    const theme =
        mode === "none" ? FESTIVE_THEMES.none : resolveActiveFestiveTheme(mode);
    return { mode, theme };
}

interface Particle {
    x: number;
    y: number;
    radius: number;
    speedY: number;
    speedX: number;
    alpha: number;
    angle: number;
    spin: number;
    color: string;
}

export default function FestiveOverlay() {
    const { theme } = useFestiveTheme();
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (theme.particleType === "none") return;

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        if (prefersReducedMotion) return;

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId = 0;
        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        const handleResize = () => {
            if (!canvas) return;
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };
        window.addEventListener("resize", handleResize);

        const isDark = () => document.documentElement.classList.contains("dark");

        const pickColor = () => {
            const dark = isDark();
            switch (theme.particleType) {
                case "snow":
                    return dark ? "rgba(226, 232, 240, 0.85)" : "rgba(148, 163, 184, 0.65)";
                case "gold-embers":
                    return Math.random() > 0.25
                        ? "rgba(251, 191, 36, 0.78)"
                        : "rgba(248, 113, 113, 0.65)";
                case "petals":
                    return dark ? "rgba(244, 114, 182, 0.6)" : "rgba(244, 114, 182, 0.55)";
                case "moon-lanterns":
                    return Math.random() > 0.3
                        ? "rgba(251, 191, 36, 0.75)"
                        : "rgba(165, 180, 252, 0.65)";
                case "leaves":
                    return Math.random() > 0.45
                        ? "rgba(249, 115, 22, 0.55)"
                        : "rgba(234, 179, 8, 0.5)";
                default:
                    return "rgba(255, 255, 255, 0.5)";
            }
        };

        const count = width < 640 ? 18 : 30;
        const rises = theme.particleType === "gold-embers" || theme.particleType === "moon-lanterns";

        const particles: Particle[] = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 2.4 + 1.4,
            speedY: (Math.random() * 0.55 + 0.28) * (rises ? -1 : 1),
            speedX: (Math.random() - 0.5) * 0.4,
            alpha: Math.random() * 0.5 + 0.3,
            angle: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 0.02,
            color: pickColor(),
        }));

        const render = () => {
            if (!document.hidden) {
                ctx.clearRect(0, 0, width, height);

                for (const p of particles) {
                    p.y += p.speedY;
                    p.x += p.speedX + Math.sin(p.angle) * 0.25;
                    p.angle += p.spin;

                    if (!rises && p.y > height + 10) {
                        p.y = -10;
                        p.x = Math.random() * width;
                        p.color = pickColor();
                    } else if (rises && p.y < -10) {
                        p.y = height + 10;
                        p.x = Math.random() * width;
                        p.color = pickColor();
                    }

                    if (p.x > width + 10) p.x = -10;
                    if (p.x < -10) p.x = width + 10;

                    ctx.save();
                    ctx.globalAlpha = p.alpha;
                    ctx.fillStyle = p.color;
                    ctx.translate(p.x, p.y);
                    ctx.rotate(p.angle);

                    if (theme.particleType === "petals" || theme.particleType === "leaves") {
                        ctx.beginPath();
                        ctx.ellipse(0, 0, p.radius * 1.45, p.radius * 0.8, 0, 0, Math.PI * 2);
                        ctx.fill();
                    } else {
                        ctx.beginPath();
                        ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
                        ctx.fill();
                    }

                    ctx.restore();
                }
            }

            animationFrameId = requestAnimationFrame(render);
        };

        animationFrameId = requestAnimationFrame(render);

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener("resize", handleResize);
        };
    }, [theme.particleType]);

    if (theme.id === "none") return null;

    return (
        <>
            {/* Seasonal subtle ambient glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 -z-10 transition-opacity duration-700"
                style={{
                    backgroundImage: `radial-gradient(at 80% 10%, ${theme.glowA} 0px, transparent 55%), radial-gradient(at 15% 80%, ${theme.glowB} 0px, transparent 55%)`,
                }}
            />
            <canvas
                ref={canvasRef}
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 z-30"
            />
        </>
    );
}
