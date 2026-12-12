"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import SectionBadge from "@/components/SectionBadge";
import { postsData } from "@/data/postsData";
import PhotoModal, { PhotoData } from "@/components/photography/PhotoModal";
import { FaCalendarAlt, FaClock, FaCamera } from "react-icons/fa";

const ease = [0.22, 1, 0.36, 1] as const;

const homePhotos: PhotoData[] = [
    {
        number: "01",
        title: "Aura Baller??",
        location: "Bermuda - MSC Cruise",
        year: "2025",
        image: "/photo1.png",
        shutter: "1/500s",
        aperture: "f/5.6",
        iso: "ISO 100",
        focalLength: "35mm",
    },
    {
        number: "02",
        title: "Somewhere New",
        location: "Ontario - Marble",
        year: "2026",
        image: "/marble.jpg",
        shutter: "1/250s",
        aperture: "f/4.5",
        iso: "ISO 200",
        focalLength: "28mm",
    },
    {
        number: "03",
        title: "Poof TADA",
        location: "Waterfront - YYZ",
        year: "2026",
        image: "/photo2.png",
        shutter: "1/400s",
        aperture: "f/4.0",
        iso: "ISO 160",
        focalLength: "18mm",
    },
];

export default function JournalAndLens() {
    const [selectedPhoto, setSelectedPhoto] = useState<PhotoData | null>(null);
    const latestPosts = postsData.slice(0, 2);

    return (
        <section id="journal" className="relative w-full px-6 py-24 sm:py-28">
            <div className="mx-auto max-w-6xl">
                {/* Header */}
                <div className="mb-12">
                    <SectionBadge number="04" label="Writing &amp; Lens" />
                    <h2 className="mt-4 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-white">
                        Field Notes &amp; Selected Frames
                    </h2>
                    <p className="mt-2 max-w-2xl text-base text-neutral-500 dark:text-neutral-400">
                        Short technical writeups alongside moments captured on the Canon EOS R50.
                    </p>
                </div>

                {/* Split 2-column Bento */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_0.95fr]">
                    {/* Left: Latest Writing */}
                    <div className="glass-panel flex flex-col justify-between rounded-[2.5rem] p-7 shadow-sm sm:p-9 dark:border-white/10">
                        <div>
                            <div className="flex items-center justify-between border-b border-black/[0.06] pb-4 dark:border-white/10">
                                <span className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                    Recent DevLog
                                </span>
                                <Link
                                    href="/writing"
                                    className="text-xs font-semibold text-emerald-600 transition-colors hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
                                >
                                    All articles &rarr;
                                </Link>
                            </div>

                            <div className="mt-6 space-y-4">
                                {latestPosts.map((post, idx) => (
                                    <motion.div
                                        key={post.slug}
                                        initial={{ opacity: 0, y: 18 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                        transition={{ duration: 0.5, delay: idx * 0.1, ease }}
                                    >
                                        <Link
                                            href={`/writing/${post.slug}`}
                                            className="glass-pill group block rounded-3xl p-5 transition-all hover:-translate-y-0.5"
                                        >
                                            <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-neutral-500 dark:text-neutral-400">
                                                <span className="rounded-full bg-black/[0.06] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-neutral-700 dark:bg-white/10 dark:text-neutral-200">
                                                    {post.category}
                                                </span>
                                                <span className="inline-flex items-center gap-1">
                                                    <FaCalendarAlt className="text-[9px]" />
                                                    {post.date}
                                                </span>
                                                <span className="inline-flex items-center gap-1">
                                                    <FaClock className="text-[9px]" />
                                                    {post.readTime}
                                                </span>
                                            </div>

                                            <h3 className="mt-3 text-lg font-bold tracking-tight text-neutral-900 transition-colors group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
                                                {post.title}
                                            </h3>

                                            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                                                {post.excerpt}
                                            </p>
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <div className="mt-6 flex items-center justify-between border-t border-black/[0.05] pt-4 text-xs text-neutral-500 dark:border-white/10 dark:text-neutral-400">
                            <span>{postsData.length} published notes</span>
                            <Link
                                href="/writing"
                                className="font-semibold text-neutral-800 hover:underline dark:text-neutral-200"
                            >
                                Browse archive &rarr;
                            </Link>
                        </div>
                    </div>

                    {/* Right: Through the Lens */}
                    <div className="glass-panel flex flex-col justify-between rounded-[2.5rem] p-7 shadow-sm sm:p-9 dark:border-white/10">
                        <div>
                            <div className="flex items-center justify-between border-b border-black/[0.06] pb-4 dark:border-white/10">
                                <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                    <FaCamera className="text-neutral-400" />
                                    Through the Lens
                                </span>
                                <Link
                                    href="/photography"
                                    className="text-xs font-semibold text-emerald-600 transition-colors hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
                                >
                                    Full gallery &rarr;
                                </Link>
                            </div>

                            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-2">
                                {homePhotos.map((photo, idx) => (
                                    <motion.button
                                        key={photo.number}
                                        type="button"
                                        onClick={() => setSelectedPhoto(photo)}
                                        initial={{ opacity: 0, scale: 0.96 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                        transition={{ duration: 0.5, delay: idx * 0.08, ease }}
                                        className={`group relative cursor-pointer overflow-hidden rounded-2xl border border-black/5 bg-neutral-900 text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl dark:border-white/10 ${
                                            idx === 2 ? "sm:col-span-1 lg:col-span-2 aspect-[16/9]" : "aspect-[4/3]"
                                        }`}
                                    >
                                        <Image
                                            src={photo.image}
                                            alt={photo.title}
                                            fill
                                            sizes="(max-width: 1024px) 50vw, 25vw"
                                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="glass-lens-glare pointer-events-none absolute inset-0 opacity-35" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                                        <div className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/50 px-2 py-0.5 font-mono text-[9px] font-semibold text-white backdrop-blur-md">
                                            {photo.focalLength}
                                        </div>

                                        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                                            <div>
                                                <p className="text-xs font-bold text-white">
                                                    {photo.title}
                                                </p>
                                                <p className="text-[10px] text-white/75">
                                                    {photo.location}
                                                </p>
                                            </div>
                                            <span className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5 font-mono text-[9px] text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                                                EXIF
                                            </span>
                                        </div>
                                    </motion.button>
                                ))}
                            </div>
                        </div>

                        <div className="mt-6 flex items-center justify-between border-t border-black/[0.05] pt-4 text-xs text-neutral-500 dark:border-white/10 dark:text-neutral-400">
                            <span>Click any frame for EXIF telemetry</span>
                            <Link
                                href="/photography"
                                className="font-semibold text-neutral-800 hover:underline dark:text-neutral-200"
                            >
                                Canon EOS R50 &rarr;
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <PhotoModal photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
        </section>
    );
}
