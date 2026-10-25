"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { postsData } from "@/data/postsData";
import SectionBadge from "@/components/SectionBadge";
import { FaPenNib, FaClock, FaCalendarAlt, FaSearch } from "react-icons/fa";

const categories = ["All", "Engineering", "Photography", "Hackathons", "Student Life"] as const;

export default function WritingPage() {
    const [selectedCategory, setSelectedCategory] = useState<string>("All");
    const [searchQuery, setSearchQuery] = useState<string>("");

    const filteredPosts = postsData.filter((post) => {
        const matchesCategory =
            selectedCategory === "All" || post.category === selectedCategory;
        const matchesSearch =
            post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesCategory && matchesSearch;
    });

    return (
        <main className="px-4 pb-24 pt-28 sm:px-6 sm:pt-32">
            <div className="mx-auto max-w-5xl">
                {/* Header */}
                <div className="text-center sm:text-left">
                    <SectionBadge number="01" label="Writing &amp; DevLog" />
                    <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-neutral-950 sm:text-5xl md:text-6xl dark:text-white">
                        Notes, Articles &amp; Field Guides
                    </h1>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-300">
                        Thoughts on front-end craft, Next.js 16 engineering, Toronto street photography, and lessons learned across hackathons and high school sports.
                    </p>
                </div>

                {/* Filter and Search Bar */}
                <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    {/* Category Pills */}
                    <div className="flex flex-wrap items-center gap-2">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => setSelectedCategory(cat)}
                                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                                    selectedCategory === cat
                                        ? "bg-neutral-950 text-white shadow-sm dark:bg-white dark:text-neutral-950"
                                        : "glass-pill text-neutral-600 hover:text-black dark:text-neutral-400 dark:hover:text-white"
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Search Input */}
                    <div className="glass-pill flex items-center gap-2 rounded-full px-4 py-2 text-xs text-neutral-500 sm:w-64 dark:text-neutral-400">
                        <FaSearch className="text-[11px]" />
                        <input
                            type="text"
                            placeholder="Search articles..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-transparent text-neutral-900 outline-none placeholder:text-neutral-400 dark:text-white"
                        />
                    </div>
                </div>

                {/* Posts List */}
                <div className="mt-10 space-y-6">
                    {filteredPosts.length === 0 ? (
                        <div className="glass-panel rounded-3xl p-12 text-center text-sm text-neutral-500 dark:border-white/10 dark:text-neutral-400">
                            No articles found matching your query.
                        </div>
                    ) : (
                        filteredPosts.map((post, idx) => (
                            <motion.div
                                key={post.slug}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: idx * 0.06 }}
                            >
                                <Link
                                    href={`/writing/${post.slug}`}
                                    className="group block"
                                >
                                    <div className="glass-panel flex flex-col justify-between rounded-[2.2rem] p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-9 dark:border-white/10">
                                        <div>
                                            {/* Metadata */}
                                            <div className="flex flex-wrap items-center gap-3">
                                                <span className="rounded-full bg-neutral-950/5 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-600 dark:bg-white/10 dark:text-neutral-300">
                                                    {post.category}
                                                </span>
                                                <div className="flex items-center gap-1.5 text-xs text-neutral-400">
                                                    <FaCalendarAlt className="text-[10px]" />
                                                    <span>{post.date}</span>
                                                </div>
                                                <div className="flex items-center gap-1.5 text-xs text-neutral-400">
                                                    <FaClock className="text-[10px]" />
                                                    <span>{post.readTime}</span>
                                                </div>
                                            </div>

                                            {/* Title & Excerpt */}
                                            <h2 className="mt-4 text-2xl font-bold tracking-tight text-neutral-950 transition-colors group-hover:text-emerald-600 sm:text-3xl dark:text-white dark:group-hover:text-emerald-400">
                                                {post.title}
                                            </h2>

                                            <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-300">
                                                {post.excerpt}
                                            </p>
                                        </div>

                                        {/* Bottom Tags & Read Arrow */}
                                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.06] pt-4 dark:border-white/[0.08]">
                                            <div className="flex flex-wrap gap-1.5">
                                                {post.tags.map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="glass-pill rounded-full px-2.5 py-0.5 text-[10px] font-medium text-neutral-600 dark:text-neutral-400"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>

                                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-900 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
                                                <span>Read article</span>
                                                <span className="transition-transform duration-200 group-hover:translate-x-1">
                                                    &rarr;
                                                </span>
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))
                    )}
                </div>

                {/* Newsletter / RSS Info Pill */}
                <div className="glass-panel mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl p-6 sm:p-8 dark:border-white/10">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-black text-white dark:bg-white dark:text-black">
                            <FaPenNib className="text-sm" />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-neutral-950 dark:text-white">
                                Have an idea or question about a post?
                            </h3>
                            <p className="text-xs text-neutral-500 dark:text-neutral-400">
                                Feel free to reach out via email or discuss engineering patterns on GitHub.
                            </p>
                        </div>
                    </div>
                    <Link
                        href="/contact"
                        className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-neutral-800 transition-all hover:scale-105 hover:bg-white dark:text-neutral-200 dark:hover:bg-white/10"
                    >
                        <span>Send Message</span>
                        <span>&rarr;</span>
                    </Link>
                </div>
            </div>
        </main>
    );
}
