import Link from "next/link";
import { FaFolderOpen, FaArrowRight } from "react-icons/fa";

const projectsData = [];

export default function Project() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
      <div className="max-w-2xl mb-12">
        <span className="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          Selected Work
        </span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Projects
        </h1>
        <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
          A curated showcase of web applications and experiments I&apos;ve built.
        </p>
      </div>

      {projectsData.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-white/60 dark:bg-zinc-900/40 bg-grid-pattern p-12 sm:p-16 text-center">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 mb-5">
            <FaFolderOpen className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            Projects Coming Soon
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 max-w-md mx-auto">
            This space is cleared and ready for new projects. Check back soon
            or reach out if you&apos;d like to collaborate.
          </p>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors"
            >
              Get in Touch
              <FaArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projectsData.map((project) => (
            <article
              key={project.title}
              className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/60 p-6 hover:border-indigo-500/40 dark:hover:border-indigo-400/40 hover:shadow-md transition-all"
            >
              <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                {project.title}
              </h2>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {project.description}
              </p>
              {project.technologies && (
                <p className="mt-3 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  {project.technologies}
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
