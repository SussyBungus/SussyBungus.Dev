import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { postsData } from "@/data/postsData";
import SectionBadge from "@/components/SectionBadge";
import {
    FaArrowLeft,
    FaCalendarAlt,
    FaClock,
} from "react-icons/fa";

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return postsData.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = postsData.find((p) => p.slug === slug);
    if (!post) return { title: "Article Not Found" };

    return {
        title: `${post.title} | Sussy Bungus.Dev Writing`,
        description: post.excerpt,
    };
}

export default async function BlogPostPage({ params }: Props) {
    const { slug } = await params;
    const post = postsData.find((p) => p.slug === slug);

    if (!post) {
        notFound();
    }

    const currentIndex = postsData.findIndex((p) => p.slug === slug);
    const nextPost = postsData[(currentIndex + 1) % postsData.length];

    return (
        <main className="px-4 pb-24 pt-28 sm:px-6 sm:pt-32">
            <article className="mx-auto max-w-4xl">
                {/* Back button */}
                <div className="mb-8 flex items-center justify-between">
                    <Link
                        href="/writing"
                        className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-neutral-700 transition-all hover:scale-105 hover:bg-white hover:text-black dark:text-neutral-300 dark:hover:bg-white/10 dark:hover:text-white"
                    >
                        <FaArrowLeft className="text-[10px]" />
                        <span>All Articles</span>
                    </Link>

                    <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-neutral-400">
                            {post.category}
                        </span>
                    </div>
                </div>

                {/* Article Header Card */}
                <div className="glass-panel rounded-[2.5rem] p-8 shadow-xl sm:p-12 dark:border-white/10">
                    <div className="flex flex-wrap items-center gap-3">
                        <SectionBadge number="POST" label={post.category} />
                        <div className="flex items-center gap-1.5 font-mono text-xs text-neutral-500 dark:text-neutral-400">
                            <FaCalendarAlt className="text-[10px]" />
                            <span>{post.date}</span>
                        </div>
                        <div className="flex items-center gap-1.5 font-mono text-xs text-neutral-500 dark:text-neutral-400">
                            <FaClock className="text-[10px]" />
                            <span>{post.readTime}</span>
                        </div>
                    </div>

                    <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl md:text-5xl dark:text-white">
                        {post.title}
                    </h1>

                    <p className="mt-4 text-base font-medium leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-300">
                        {post.excerpt}
                    </p>

                    {/* Tags */}
                    <div className="mt-6 flex flex-wrap gap-1.5 border-t border-black/10 pt-6 dark:border-white/10">
                        {post.tags.map((tag) => (
                            <span
                                key={tag}
                                className="glass-pill rounded-full px-3 py-1 text-xs font-medium text-neutral-700 dark:text-neutral-300"
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Article Prose Content */}
                <div className="glass-panel mt-10 rounded-[2.5rem] p-8 sm:p-14 shadow-sm space-y-10 text-neutral-800 dark:border-white/10 dark:text-neutral-200">
                    {/* Intro */}
                    <p className="text-base leading-relaxed text-neutral-700 sm:text-lg font-medium dark:text-neutral-300">
                        {post.content.intro}
                    </p>

                    {/* Dynamic Sections */}
                    {post.content.sections.map((section) => (
                        <section key={section.heading} className="space-y-4">
                            <h2 className="text-2xl font-bold tracking-tight text-neutral-950 dark:text-white">
                                {section.heading}
                            </h2>

                            <p className="text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
                                {section.body}
                            </p>

                            {section.callout && (
                                <div className="rounded-2xl border-l-4 border-emerald-500 bg-black/[0.03] p-4 text-xs sm:text-sm font-mono text-neutral-800 dark:bg-white/[0.04] dark:text-neutral-200">
                                    {section.callout}
                                </div>
                            )}

                            {section.bullets && section.bullets.length > 0 && (
                                <ul className="space-y-2.5 pt-2">
                                    {section.bullets.map((b) => (
                                        <li
                                            key={b}
                                            className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300"
                                        >
                                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                                            <span>{b}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </section>
                    ))}

                    {/* Conclusion */}
                    <div className="border-t border-black/10 pt-8 dark:border-white/10">
                        <h3 className="text-lg font-bold text-neutral-950 dark:text-white">
                            Looking Ahead
                        </h3>
                        <p className="mt-2 text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
                            {post.content.conclusion}
                        </p>
                    </div>
                </div>

                {/* Author Card & Next Article */}
                <div className="glass-panel mt-10 rounded-[2.5rem] p-8 sm:p-10 dark:border-white/10">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div>
                            <span className="font-mono text-xs uppercase tracking-widest text-neutral-400">
                                Written By &bull; Toronto, ON
                            </span>
                            <h3 className="mt-1 text-xl font-bold text-neutral-950 dark:text-white">
                                Raymond Lin
                            </h3>
                            <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                                High school software builder, photographer, and 6-sport competitive athlete.
                            </p>
                        </div>

                        <Link
                            href={`/writing/${nextPost.slug}`}
                            className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-2.5 text-xs font-semibold text-white shadow-md transition-all hover:scale-105 hover:bg-neutral-900 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
                        >
                            <span>Next: {nextPost.title.slice(0, 24)}...</span>
                            <span>&rarr;</span>
                        </Link>
                    </div>
                </div>
            </article>
        </main>
    );
}
