import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
} from "react-icons/fa";
import { SiNextdotjs, SiMongodb, SiTailwindcss } from "react-icons/si";

const skills = [
  {
    icon: FaHtml5,
    color: "text-orange-500",
    title: "HTML5",
    category: "Frontend",
    summary: "Semantic, accessible markup and structured document architecture.",
  },
  {
    icon: FaCss3Alt,
    color: "text-blue-500",
    title: "CSS3",
    category: "Frontend",
    summary: "Modern layouts with Flexbox, Grid, animations, and responsive design.",
  },
  {
    icon: FaJs,
    color: "text-yellow-500",
    title: "JavaScript",
    category: "Language",
    summary: "ES6+ features, async workflows, and interactive client-side logic.",
  },
  {
    icon: FaReact,
    color: "text-sky-500",
    title: "React.js",
    category: "Frontend",
    summary: "Component-driven UIs, hooks, state management, and reusable patterns.",
  },
  {
    icon: SiNextdotjs,
    color: "text-zinc-900 dark:text-zinc-100",
    title: "Next.js",
    category: "Framework",
    summary: "App Router, server/client rendering, API routes, and fast production builds.",
  },
  {
    icon: SiTailwindcss,
    color: "text-teal-500",
    title: "Tailwind CSS",
    category: "Styling",
    summary: "Utility-first styling for rapid, consistent, and responsive interfaces.",
  },
  {
    icon: FaNodeJs,
    color: "text-green-600 dark:text-green-500",
    title: "Node.js",
    category: "Backend",
    summary: "Scalable server-side APIs, middleware, and backend integrations.",
  },
  {
    icon: SiMongodb,
    color: "text-emerald-600 dark:text-emerald-500",
    title: "MongoDB",
    category: "Database",
    summary: "Flexible NoSQL data modeling and querying for modern web apps.",
  },
  {
    icon: FaGitAlt,
    color: "text-red-500",
    title: "Git",
    category: "Tooling",
    summary: "Version control, branching workflows, and collaborative development.",
  },
];

export default function Skills() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
      <div className="max-w-2xl mb-12">
        <span className="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          Tech Stack
        </span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Skills &amp; Technologies
        </h1>
        <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
          The core tools and frameworks I use to design, build, and ship web
          applications.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((skill) => {
          const Icon = skill.icon;
          return (
            <div
              key={skill.title}
              className="group rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/60 p-6 hover:border-indigo-500/40 dark:hover:border-indigo-400/40 hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl bg-zinc-100/80 dark:bg-zinc-800/80 group-hover:scale-105 transition-transform">
                  <Icon className={`w-7 h-7 ${skill.color}`} />
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                  {skill.category}
                </span>
              </div>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                {skill.title}
              </h2>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {skill.summary}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
