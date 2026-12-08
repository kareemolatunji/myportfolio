import Link from "next/link";
import { FaArrowRight, FaDownload } from "react-icons/fa";

const principles = [
  {
    title: "Clean & Maintainable",
    description:
      "I write readable, modular code that teams can scale and reason about easily.",
  },
  {
    title: "Design-Minded",
    description:
      "Great engineering shines when paired with thoughtful spacing, typography, and UX.",
  },
  {
    title: "Always Learning",
    description:
      "From modern React patterns to backend architecture, I stay curious and keep building.",
  },
];

export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        <div className="md:col-span-8 space-y-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              About Me
            </span>
            <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Crafting fast, thoughtful web experiences.
            </h1>
          </div>

          <div className="space-y-4 text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            <p>
              Hi! I&apos;m Kareem, a passionate web developer who specializes in
              building clean, responsive, and functional web applications. My
              journey began in high school out of pure curiosity about how
              websites work—starting with HTML and CSS and growing into
              full-stack JavaScript development.
            </p>
            <p>
              I focus on bridging the gap between engineering and design. I
              believe great software should feel intuitive, load quickly, and
              be a joy to use on any screen size.
            </p>
            <p>
              When I&apos;m not coding, I enjoy outdoor activities, photography,
              and connecting with other developers at tech meetups to share
              ideas and learn together.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors"
            >
              Let&apos;s Work Together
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
          </div>
        </div>

        <div className="md:col-span-4 flex justify-center md:justify-end">
          <div className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-900 p-3 shadow-sm">
            <img
              src="/bless.jpg"
              alt="Kareem"
              className="w-60 h-60 sm:w-64 sm:h-64 rounded-xl object-cover"
            />
          </div>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        {principles.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/60 p-6"
          >
            <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
              {item.title}
            </h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
