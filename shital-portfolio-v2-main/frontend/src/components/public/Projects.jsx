import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { getProjects } from "../../services/project.service.js";
import { defaultPortfolioData } from "../../data/portfolioData.js";
import { GithubIcon } from "./SocialIcons.jsx";
import useEnterView from "../../hooks/useEnterView.js";

const getPrefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Reusable TypingText component - strictly inline cursor directly following typed text
export const TypingText = ({
  text,
  start = false,
  speed = 80,
  className = "",
}) => {
  const [typedCount, setTypedCount] = useState(0);
  const [cursorDone, setCursorDone] = useState(false);
  const reducedMotion = getPrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !start) return;

    let currentIndex = 0;
    const interval = setInterval(() => {
      currentIndex++;
      setTypedCount(currentIndex);

      if (currentIndex >= text.length) {
        clearInterval(interval);
        setTimeout(() => {
          setCursorDone(true);
        }, 500);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [start, text, speed, reducedMotion]);

  const displayedText = reducedMotion ? text : text.slice(0, typedCount);
  const showCursor = !reducedMotion && start && !cursorDone;

  return (
    <span className={`inline ${className}`}>
      {displayedText}
      {showCursor && (
        <span
          className="inline-block w-[3px] h-[0.85em] ml-1 bg-[#7C6CFB] dark:bg-[#A58AEF] align-middle rounded-sm animate-pulse"
          aria-hidden="true"
        />
      )}
    </span>
  );
};

const ProjectCard = ({ project, index, isVisible }) => {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const bulletPoints =
    Array.isArray(project.features) && project.features.length > 0
      ? project.features
      : null;

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ transitionDelay: `${index * 100}ms` }}
      className={`group project-card-glow relative flex flex-col rounded-3xl bg-white p-6 sm:p-8 dark:bg-[#161822] transition-all duration-500 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      <div className="project-card-border-gradient" aria-hidden="true" />

      <div
        className="pointer-events-none absolute inset-0 rounded-3xl overflow-hidden z-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(99, 102, 241, 0.1), transparent 70%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-1 flex-col">
        {/* Top Header */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700 dark:bg-[#7C6CFB]/15 dark:text-[#A58AEF] border border-transparent dark:border-[#7C6CFB]/25">
              {project.category || "Project"}
            </span>
          </div>

          <span className="font-mono text-2xl sm:text-3xl font-extrabold tracking-wider text-gray-300 dark:text-gray-600 group-hover:text-[#7C6CFB] dark:group-hover:text-[#A58AEF] transition-colors select-none">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Title */}
        <h3 className="mt-5 text-xl sm:text-2xl font-bold tracking-tight text-gray-900 dark:text-white transition-colors group-hover:text-[#7C6CFB] dark:group-hover:text-[#A58AEF]">
          {project.title}
        </h3>

        {/* Description / Highlights */}
        {bulletPoints ? (
          <ul className="mt-4 space-y-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
            {bulletPoints.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7C6CFB] dark:bg-[#A58AEF]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-400">
            {project.description || project.shortDescription}
          </p>
        )}

        {/* Technologies */}
        {Array.isArray(project.technologies) &&
          project.technologies.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-700 dark:border-gray-800 dark:bg-gray-800/60 dark:text-gray-300"
                >
                  {technology}
                </span>
              ))}
            </div>
          )}

        {/* Actions */}
        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 dark:border-gray-800/80 pt-5">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#7C6CFB] dark:bg-gray-800 dark:hover:bg-[#7C6CFB]"
              >
                <GithubIcon size={15} />
                View on GitHub
                <ArrowUpRight size={14} />
              </a>
            ) : null}

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C6CFB] dark:text-[#A58AEF] hover:underline"
              >
                Live Demo
                <ArrowUpRight size={15} />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  const [projects, setProjects] = useState(defaultPortfolioData.projects);
  const [loading, setLoading] = useState(true);

  const { ref: sectionRef, hasEnteredView: isVisible } = useEnterView(0.15);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        setLoading(true);
        const response = await getProjects();
        if (
          response.success &&
          Array.isArray(response.data) &&
          response.data.length > 0
        ) {
          setProjects(
            response.data.filter((project) => project.isPublished !== false)
          );
        } else {
          setProjects(defaultPortfolioData.projects);
        }
      } catch (err) {
        console.warn("Using default projects data (API unavailable):", err.message);
        setProjects(defaultPortfolioData.projects);
      } finally {
        setLoading(false);
      }
    };

    loadProjects();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="border-t border-gray-100 bg-white py-20 sm:py-24 dark:border-gray-800 dark:bg-[#0f111a]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p
              className={`text-sm font-semibold uppercase tracking-wider text-[#7C6CFB] dark:text-[#A58AEF] transition-all duration-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3"
              }`}
            >
              Academic & Technical Work
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl min-h-[1.25em] flex items-center">
              <TypingText
                text="Projects I've built"
                start={isVisible}
                speed={70}
              />
            </h2>

            <p
              className={`mt-4 text-base leading-7 text-gray-600 dark:text-gray-400 transition-all duration-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3"
              }`}
            >
              Practical projects across Natural Language Processing, Deep
              Learning, and Computer Vision.
            </p>
          </div>

          <div
            className={`transition-all duration-500 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-3"
            }`}
          >
            <a
              href="https://github.com/Shraddha-dhanwate"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#7C6CFB] dark:text-[#A58AEF] transition-colors hover:text-[#4F8CFF] dark:hover:text-white"
            >
              <GithubIcon size={16} />
              View All Repositories
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        {/* Projects */}
        {loading ? (
          <div className="mt-12 py-12 text-center text-sm text-gray-500 dark:text-gray-400">
            Loading projects...
          </div>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-stretch">
            {projects.map((project, index) => (
              <ProjectCard
                key={project._id || project.slug || project.title}
                project={project}
                index={index}
                isVisible={isVisible}
              />
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-12 rounded-2xl border border-gray-200 bg-gray-50 p-6 sm:p-8 dark:border-gray-800 dark:bg-[#1a1d27]">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                Interested in collaborating or hiring for an entry-level role?
              </p>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Open to opportunities in Software Engineering, Data Analytics,
                Data Science, and AI/ML.
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#7C6CFB] to-[#4F8CFF] px-5 py-3 text-sm font-semibold text-white shadow-md transition-all hover:shadow-lg hover:shadow-[#7C6CFB]/25 hover:-translate-y-0.5"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
