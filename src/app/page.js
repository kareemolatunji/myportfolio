import Link from "next/link";
import { FaArrowRight, FaDownload, FaCode, FaLayerGroup, FaBolt } from "react-icons/fa";

const focusAreas = [
  {
    icon: FaCode,
    title: "Full-Stack Engineering",
    description:
      "Building reliable, maintainable web applications with React, Next.js, Node.js, and modern databases.",
  },
  {
    icon: FaLayerGroup,
    title: "UI & Design Systems",
    description:
      "Crafting clean, responsive interfaces with thoughtful typography, spacing, and accessible components.",
  },
  {
    icon: FaBolt,
    title: "Performance & Craft",
    description:
      "Optimizing load times, interactions, and code quality so every experience feels effortless.",
  },
];

const posts = [
  {
    title: "Making a design system from scratch",
    date: "Feb 2024",
    category: "Design Systems",
    summary:
      "Creating cohesive, accessible, and scalable UI foundations that keep products consistent across devices.",
  },
  {
    title: "Understanding CSS Grid & Modern Layouts",
    date: "Mar 2024",
    category: "CSS & Layout",
    summary:
      "Structuring flexible, responsive layouts with CSS Grid and utility-first patterns without fighting the cascade.",
  },
  {
    title: "Optimizing Web Performance",
    date: "Jun 2024",
    category: "Performance",
    summary:
      "Practical techniques for faster loads: code-splitting, smart caching, and lean client bundles.",
  },
  {
    title: "Building REST APIs with Node.js",
    date: "Sep 2024",
    category: "Backend",
    summary:
      "Designing clean, predictable endpoints and data flows between frontend and backend services.",
  },
];

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20 space-y-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/70 bg-grid-pattern p-8 sm:p-12 shadow-sm">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-indigo-500/15 blur-3xl dark:bg-indigo-500/20" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl dark:bg-sky-500/15" />

        <div className="relative flex flex-col-reverse md:flex-row items-center justify-between gap-10">
          <div className="max-w-xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/60 mb-6">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Available for new projects
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.1]">
              Hi, I&apos;m Kareem.
              <span className="block text-indigo-600 dark:text-indigo-400 mt-1">
                Web Developer &amp; Builder.
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
              I craft seamless digital experiences that look sharp and perform
              fast. With a focus on clean code and thoughtful design, I turn
              ideas into modern web applications.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-3">
              <Link
                href="/project"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium shadow-sm transition-colors"
              >
                View Projects
                <FaArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href="/Resume.pdf"
                download="Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-sm font-medium transition-colors"
              >
                <FaDownload className="w-3.5 h-3.5" />
                Download Resume
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              >
                Get in touch →
              </Link>
            </div>
          </div>

          <div className="shrink-0">
            <div className="relative p-1.5 rounded-full bg-gradient-to-tr from-indigo-500 via-violet-500 to-sky-400 shadow-lg">
              <img
                src="/bless.jpg"
                alt="Kareem"
                className="h-40 w-40 sm:h-48 sm:w-48 rounded-full object-cover border-4 border-white dark:border-zinc-900"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What I Do */}
      <section>
        <div className="mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            What I Focus On
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Combining engineering rigor with clean visual craft.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {focusAreas.map((area) => {
            const Icon = area.icon;
            return (
              <div
                key={area.title}
                className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/60 p-6 hover:border-indigo-500/40 dark:hover:border-indigo-400/40 transition-colors"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {area.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Projects Teaser */}
      <section className="rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-zinc-100/50 dark:bg-zinc-900/30 p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Featured Work
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            New Projects Dropping Soon
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 max-w-xl">
            I&apos;m curating my latest builds and case studies. Check the
            projects page for updates.
          </p>
        </div>
        <Link
          href="/project"
          className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-sm font-medium hover:opacity-90 transition-opacity"
        >
          Go to Projects
          <FaArrowRight className="w-3.5 h-3.5" />
        </Link>
      </section>

      {/* Recent Notes */}
      <section>
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Notes &amp; Insights
            </h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Thoughts on frontend architecture, design systems, and the web.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {posts.map((post) => (
            <article
              key={post.title}
              className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/60 p-6 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
            >
              <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 mb-3">
                <span className="px-2.5 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 font-medium text-zinc-700 dark:text-zinc-300">
                  {post.category}
                </span>
                <time className="font-mono">{post.date}</time>
              </div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                {post.title}
              </h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {post.summary}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
