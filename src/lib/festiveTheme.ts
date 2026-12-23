export type FestiveThemeId =
    | "none"
    | "holiday"
    | "new-year"
    | "cny"
    | "sakura"
    | "mid-autumn"
    | "autumn";

export type FestiveMode = "auto" | FestiveThemeId;

export interface FestiveThemeConfig {
    id: FestiveThemeId;
    name: string;
    badgeLabel: string;
    greeting: string;
    particleType: "snow" | "gold-embers" | "petals" | "moon-lanterns" | "leaves" | "none";
    glowA: string;
    glowB: string;
}

// Accurate Gregorian dates for Chinese New Year (农历正月初一) 2025-2032
const CNY_DATES: Record<number, { month: number; day: number; zodiac: string }> = {
    2025: { month: 1, day: 29, zodiac: "Snake" },
    2026: { month: 2, day: 17, zodiac: "Horse" },
    2027: { month: 2, day: 6, zodiac: "Goat" },
    2028: { month: 1, day: 26, zodiac: "Monkey" },
    2029: { month: 2, day: 13, zodiac: "Rooster" },
    2030: { month: 2, day: 3, zodiac: "Dog" },
    2031: { month: 1, day: 23, zodiac: "Pig" },
    2032: { month: 2, day: 11, zodiac: "Rat" },
};

// Accurate Gregorian dates for Mid-Autumn Festival (中秋节 - 农历八月十五) 2025-2032
const MID_AUTUMN_DATES: Record<number, { month: number; day: number }> = {
    2025: { month: 10, day: 6 },
    2026: { month: 9, day: 25 },
    2027: { month: 9, day: 15 },
    2028: { month: 10, day: 3 },
    2029: { month: 9, day: 22 },
    2030: { month: 9, day: 12 },
    2031: { month: 10, day: 1 },
    2032: { month: 9, day: 19 },
};

export const FESTIVE_THEMES: Record<FestiveThemeId, FestiveThemeConfig> = {
    none: {
        id: "none",
        name: "Minimal (Off)",
        badgeLabel: "",
        greeting: "",
        particleType: "none",
        glowA: "transparent",
        glowB: "transparent",
    },
    holiday: {
        id: "holiday",
        name: "Winter Holidays",
        badgeLabel: "❄️ Holiday Season",
        greeting: "Winter Snowfall",
        particleType: "snow",
        glowA: "rgba(147, 197, 253, 0.14)",
        glowB: "rgba(253, 224, 71, 0.08)",
    },
    "new-year": {
        id: "new-year",
        name: "New Year",
        badgeLabel: "✨ Happy New Year",
        greeting: "Cheers to a new year",
        particleType: "gold-embers",
        glowA: "rgba(251, 191, 36, 0.14)",
        glowB: "rgba(56, 189, 248, 0.1)",
    },
    cny: {
        id: "cny",
        name: "Chinese New Year (新年快乐)",
        badgeLabel: "🧧 Lunar New Year • 新年快乐",
        greeting: "恭喜发财 • Good fortune",
        particleType: "gold-embers",
        glowA: "rgba(239, 68, 68, 0.14)",
        glowB: "rgba(245, 158, 11, 0.14)",
    },
    sakura: {
        id: "sakura",
        name: "Spring Sakura",
        badgeLabel: "🌸 Spring Bloom",
        greeting: "High Park Cherry Blossoms",
        particleType: "petals",
        glowA: "rgba(244, 114, 182, 0.12)",
        glowB: "rgba(192, 132, 252, 0.09)",
    },
    "mid-autumn": {
        id: "mid-autumn",
        name: "Mid-Autumn Festival (中秋快乐)",
        badgeLabel: "🥮 Mid-Autumn • 中秋快乐",
        greeting: "Moonlight & Lanterns",
        particleType: "moon-lanterns",
        glowA: "rgba(245, 158, 11, 0.15)",
        glowB: "rgba(99, 102, 241, 0.12)",
    },
    autumn: {
        id: "autumn",
        name: "Toronto Autumn",
        badgeLabel: "🍁 Autumn Foliage",
        greeting: "Crisp October Days",
        particleType: "leaves",
        glowA: "rgba(249, 115, 22, 0.12)",
        glowB: "rgba(234, 179, 8, 0.09)",
    },
};

function daysBetween(a: Date, b: Date): number {
    const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
    const utcB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
    return Math.round((utcA - utcB) / (1000 * 60 * 60 * 24));
}

export function detectAutoFestiveTheme(now: Date = new Date()): FestiveThemeId {
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const day = now.getDate();

    // 1. Chinese New Year (3 days before CNY through 10 days after)
    const cnyInfo = CNY_DATES[year];
    if (cnyInfo) {
        const cnyDate = new Date(year, cnyInfo.month - 1, cnyInfo.day);
        const diff = daysBetween(now, cnyDate);
        if (diff >= -3 && diff <= 12) {
            return "cny";
        }
    }

    // 2. Mid-Autumn Festival (4 days before through 4 days after)
    const midAutumn = MID_AUTUMN_DATES[year];
    if (midAutumn) {
        const maDate = new Date(year, midAutumn.month - 1, midAutumn.day);
        const diff = daysBetween(now, maDate);
        if (diff >= -4 && diff <= 4) {
            return "mid-autumn";
        }
    }

    // 3. New Year's Eve / New Year's Day window
    if ((month === 12 && day === 31) || (month === 1 && day <= 4)) {
        return "new-year";
    }

    // 4. December Holiday Season
    if (month === 12 && day >= 1 && day <= 30) {
        return "holiday";
    }

    // 5. Spring Sakura
    if ((month === 4 && day >= 1) || (month === 5 && day <= 10)) {
        return "sakura";
    }

    // 6. Toronto Autumn Foliage / Halloween
    if ((month === 10 && day >= 12) || (month === 11 && day <= 1)) {
        return "autumn";
    }

    return "none";
}

export function getStoredFestiveMode(): FestiveMode {
    if (typeof window === "undefined") return "auto";
    try {
        const saved = localStorage.getItem("festive-mode") as FestiveMode | null;
        if (saved && (saved === "auto" || saved in FESTIVE_THEMES)) {
            return saved;
        }
    } catch {
        // Ignore storage errors
    }
    return "auto";
}

export function resolveActiveFestiveTheme(mode: FestiveMode): FestiveThemeConfig {
    const id = mode === "auto" ? detectAutoFestiveTheme() : mode;
    return FESTIVE_THEMES[id] ?? FESTIVE_THEMES.none;
}

export function setFestiveMode(mode: FestiveMode) {
    if (typeof window === "undefined") return;
    try {
        localStorage.setItem("festive-mode", mode);
    } catch {
        // Ignore storage errors
    }
    window.dispatchEvent(new Event("festive-change"));
}
