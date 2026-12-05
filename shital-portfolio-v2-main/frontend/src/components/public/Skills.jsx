import { useEffect, useState } from "react";
import {
  Code2,
  BarChart3,
  Database,
  PieChart,
  Brain,
  Sparkles,
  Wrench,
} from "lucide-react";
import { getSkills } from "../../services/skill.service.js";
import { defaultPortfolioData } from "../../data/portfolioData.js";
import useEnterView from "../../hooks/useEnterView.js";

const categoryMeta = {
  "Programming Languages": {
    icon: Code2,
    description:
      "Core languages for scripting, querying, and web development.",
  },
  "Data Analysis": {
    icon: BarChart3,
    description:
      "Cleaning, transforming, and exploring datasets to uncover patterns.",
  },
  Database: {
    icon: Database,
    description:
      "Designing schemas and writing structured queries for relational data.",
  },
  "Visualization Tools": {
    icon: PieChart,
    description:
      "Creating interactive dashboards, charts, and analytical reports.",
  },
  "Data Science": {
    icon: Brain,
    description:
      "Preprocessing data, engineering features, and modeling insights.",
  },
  "AI Tools": {
    icon: Sparkles,
    description:
      "Leveraging modern AI assistants and prompt engineering workflows.",
  },
  "Development Tools and Platforms": {
    icon: Wrench,
    description:
      "Environments, libraries, and platforms for building and shipping projects.",
  },
};

const categoryOrder = [
  "Programming Languages",
  "Data Analysis",
  "Database",
  "Visualization Tools",
  "Data Science",
  "AI Tools",
  "Development Tools and Platforms",
];

const Skills = () => {
  const [skills, setSkills] = useState(defaultPortfolioData.skills);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { ref: sectionRef, hasEnteredView: headerVisible } = useEnterView(0.15);

  useEffect(() => {
    const loadSkills = async () => {
      try {
        setLoading(true);
        const response = await getSkills();
        if (
          response.success &&
          Array.isArray(response.data) &&
          response.data.length > 0
        ) {
          setSkills(response.data.filter((skill) => skill.isVisible !== false));
        } else {
          setSkills(defaultPortfolioData.skills);
        }
      } catch (err) {
        console.warn("Using default skills data (API unavailable):", err.message);
        setSkills(defaultPortfolioData.skills);
      } finally {
        setLoading(false);
      }
    };

    loadSkills();
  }, []);

  const groupedMap = skills.reduce((groups, skill) => {
    const category = (skill.category || "Other").trim();
    if (!groups[category]) {
      const meta = categoryMeta[category];
      groups[category] = {
        title: category,
        icon: meta?.icon || Code2,
        description:
          meta?.description || `Technologies and tools in ${category}.`,
        skills: [],
      };
    }
    groups[category].skills.push(skill);
    return groups;
  }, {});

  const skillGroups = Object.values(groupedMap).sort((a, b) => {
    const idxA = categoryOrder.indexOf(a.title);
    const idxB = categoryOrder.indexOf(b.title);
    if (idxA === -1 && idxB === -1) return a.title.localeCompare(b.title);
    if (idxA === -1) return 1;
    if (idxB === -1) return -1;
    return idxA - idxB;
  });

  const visibleGroups =
    selectedCategory === "All"
      ? skillGroups
      : skillGroups.filter((group) => group.title === selectedCategory);

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="border-t border-gray-100 bg-gray-50 py-20 sm:py-24 dark:bg-[#0f111a] dark:border-gray-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`mx-auto max-w-2xl text-center transition-all duration-700 ease-out ${
            headerVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          }`}
        >
          <p className="text-sm font-semibold uppercase tracking-wider text-[#7C6CFB] dark:text-[#A58AEF]">
            Technical Skills
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Tools & technologies I work with
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-600 dark:text-gray-400">
            Organized across programming, data analysis, visualization, data
            science, AI tools, and development platforms.
          </p>
        </div>

        {/* Category Filter Tabs */}
        {!loading && skillGroups.length > 0 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                selectedCategory === "All"
                  ? "bg-gradient-to-r from-[#7C6CFB] to-[#4F8CFF] text-white shadow-sm"
                  : "border border-gray-200 bg-white text-gray-600 hover:border-[#7C6CFB]/50 hover:text-[#7C6CFB] dark:border-gray-800 dark:bg-[#161822] dark:text-gray-300 dark:hover:text-[#A58AEF]"
              }`}
            >
              All ({skillGroups.length})
            </button>
            {skillGroups.map((group) => (
              <button
                key={group.title}
                type="button"
                onClick={() => setSelectedCategory(group.title)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  selectedCategory === group.title
                    ? "bg-gradient-to-r from-[#7C6CFB] to-[#4F8CFF] text-white shadow-sm"
                    : "border border-gray-200 bg-white text-gray-600 hover:border-[#7C6CFB]/50 hover:text-[#7C6CFB] dark:border-gray-800 dark:bg-[#161822] dark:text-gray-300 dark:hover:text-[#A58AEF]"
                }`}
              >
                {group.title}
              </button>
            ))}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="mt-12 py-12 text-center text-sm text-gray-500 dark:text-gray-400">
            Loading skills...
          </div>
        )}

        {/* Responsive Categorized Skills Grid */}
        {!loading && visibleGroups.length > 0 && (
          <div
            className={`mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 transition-all duration-700 delay-150 ease-out ${
              headerVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            {visibleGroups.map((group, index) => {
              const IconComponent = group.icon;
              return (
                <div
                  key={group.title}
                  onMouseMove={handleCardMouseMove}
                  className="skill-card group flex flex-col rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm overflow-hidden dark:border-gray-800 dark:bg-[#161822]"
                >
                  {/* Mouse-following spotlight */}
                  <div
                    className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-0"
                    style={{
                      background:
                        "radial-gradient(350px circle at var(--mouse-x, -999px) var(--mouse-y, -999px), rgba(124, 108, 251, 0.12), transparent 70%)",
                    }}
                    aria-hidden="true"
                  />

                  <div className="relative z-10 flex flex-1 flex-col">
                    <div className="flex items-start justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#7C6CFB]/10 text-[#7C6CFB] dark:bg-[#7C6CFB]/20 dark:text-[#A58AEF] transition-colors group-hover:bg-[#7C6CFB] group-hover:text-white">
                        <IconComponent size={20} />
                      </div>
                      <span className="font-mono text-xs font-bold text-gray-400 dark:text-gray-500">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-gray-900 dark:text-white transition-colors group-hover:text-[#7C6CFB] dark:group-hover:text-[#A58AEF]">
                      {group.title}
                    </h3>

                    <p className="mt-1.5 text-sm leading-6 text-gray-500 dark:text-gray-400">
                      {group.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill._id || `${group.title}-${skill.name}`}
                          className="rounded-lg border border-gray-200/80 bg-gray-50 px-3 py-1.5 text-xs font-semibold text-gray-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#7C6CFB]/15 hover:border-[#7C6CFB]/40 hover:text-[#7C6CFB] dark:border-gray-800 dark:bg-gray-800/60 dark:text-gray-200 dark:hover:bg-[#7C6CFB]/25 dark:hover:text-[#A58AEF] dark:hover:border-[#7C6CFB]/50"
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom Highlight */}
        <div className="mt-10 rounded-2xl border border-purple-100 bg-purple-50 p-6 sm:p-8 dark:border-gray-800 dark:bg-[#161822]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-[#7C6CFB] dark:text-[#A58AEF]">
                Continuous Learner
              </p>
              <p className="mt-1 text-sm leading-6 text-gray-600 dark:text-gray-400">
                Quick learner with an interest in solving real-world problems
                and exploring emerging tools in data analytics, data science,
                and AI/ML.
              </p>
            </div>

            <a
              href="#projects"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-gradient-to-br from-[#7C6CFB] to-[#4F8CFF] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:shadow-lg hover:shadow-[#7C6CFB]/25 hover:-translate-y-0.5"
            >
              See My Projects
              <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
