"use client";

import { useSyncExternalStore } from "react";

let currentTimeStr = "";
const listeners = new Set<() => void>();
let intervalId: ReturnType<typeof setInterval> | null = null;

function formatTorontoTime(): string {
    try {
        return new Intl.DateTimeFormat("en-CA", {
            timeZone: "America/Toronto",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
        }).format(new Date());
    } catch {
        return "--:--:--";
    }
}

function subscribe(callback: () => void) {
    if (!currentTimeStr) {
        currentTimeStr = formatTorontoTime();
    }
    listeners.add(callback);

    if (!intervalId && typeof window !== "undefined") {
        intervalId = setInterval(() => {
            const next = formatTorontoTime();
            if (next !== currentTimeStr) {
                currentTimeStr = next;
                listeners.forEach((l) => l());
            }
        }, 1000);
    }

    return () => {
        listeners.delete(callback);
        if (listeners.size === 0 && intervalId) {
            clearInterval(intervalId);
            intervalId = null;
        }
    };
}

function getSnapshot() {
    if (!currentTimeStr && typeof window !== "undefined") {
        currentTimeStr = formatTorontoTime();
    }
    return currentTimeStr;
}

function getServerSnapshot() {
    return "--:--:--";
}

export default function TorontoClock() {
    const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

    return (
        <span className="font-mono tabular-nums">
            {time} EST
        </span>
    );
}
