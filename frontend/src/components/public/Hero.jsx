import { useEffect, useRef, useState } from "react";
import {
  Mail,
  Download,
  ArrowRight,
  BarChart3,
  Database,
  Code2,
  Brain,
  ChevronDown,
} from "lucide-react";
import { statsData } from "../../constants/stats.js";
import { AnimatedStatValue } from "./AnimatedStatValue.jsx";
import { GithubIcon, LinkedinIcon } from "./SocialIcons.jsx";

const Reveal = ({ children, delay = 0, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const Typewriter = ({ strings }) => {
  const [currentStringIndex, setCurrentStringIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = strings[currentStringIndex];

    if (!isDeleting && currentText === fullText) {
      const pauseTimer = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(pauseTimer);
    }

    if (isDeleting && currentText === "") {
      const nextTimer = setTimeout(() => {
        setIsDeleting(false);
        setCurrentStringIndex((prev) => (prev + 1) % strings.length);
      }, 200);
      return () => clearTimeout(nextTimer);
    }

    const stepTimer = setTimeout(
      () => {
        setCurrentText((prev) =>
          isDeleting
            ? fullText.substring(0, prev.length - 1)
            : fullText.substring(0, prev.length + 1)
        );
      },
      isDeleting ? 40 : 80
    );

    return () => clearTimeout(stepTimer);
  }, [currentText, isDeleting, currentStringIndex, strings]);

  return (
    <span className="inline-block min-w-[20px] text-gray-600 dark:text-gray-300 font-semibold">
      {currentText}
      <span
        className="ml-0.5 inline-block h-[1.05em] align-middle animate-pulse border-r-2 border-[#7C6CFB] dark:border-[#A58AEF]"
        aria-hidden="true"
      />
    </span>
  );
};

const heroData = {
  roles: [
    "Data Analyst",
    "PowerBI Analyst / MIS Analyst",
    "AI/ML Engineer",
    "Python Developer",
    "Junior Data Scientist",
  ],
  intro:
    "I am a Computer Science and Engineering graduate specializing in Artificial Intelligence, with practical exposure to Python, MySQL, Power BI, Advanced Excel, data analysis, machine learning, and NLP through academic projects.",
  stats: statsData,
  techChips: [
    { name: "Python", icon: Code2 },
    { name: "MySQL", icon: Database },
    { name: "Power BI", icon: BarChart3 },
    { name: "AI / ML & NLP", icon: Brain },
  ],
};

const Hero = ({ profile }) => {
  const [resumeNotice, setResumeNotice] = useState("");
  const [repoCount, setRepoCount] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch("https://api.github.com/users/Shraddha-dhanwate", {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (typeof data?.public_repos === "number") {
          setRepoCount(data.public_repos);
        }
      })
      .catch(() => {
        // Keep fallback value if offline, aborted, or rate-limited
      });

    return () => controller.abort();
  }, []);
  const displayName = profile?.name || "Shraddha Dhanwate";
  const firstName = displayName.split(" ")[0] || "Shraddha";
  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  const displayRepoBadge = repoCount !== null ? `${repoCount}+` : "10+";

  const handleResumeClick = (e) => {
    if (!profile?.resumeUrl) {
      e.preventDefault();
      setResumeNotice(
        "Resume PDF will be available for download here once uploaded."
      );
      setTimeout(() => setResumeNotice(""), 4000);
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full bg-white dark:bg-[#0f111a] pt-28 pb-20 overflow-hidden flex flex-col justify-center"
    >
      {/* Background Dots & Blobs */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-60 dark:bg-[radial-gradient(#1f2937_1px,transparent_1px)]" />
      <div className="absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-[#7C6CFB]/10 blur-[120px] dark:bg-[#7C6CFB]/20 pointer-events-none translate-x-1/3 -translate-y-1/4" />
      <div className="absolute bottom-0 left-0 h-[500px] w-[500px] rounded-full bg-[#4F8CFF]/10 blur-[120px] dark:bg-[#4F8CFF]/20 pointer-events-none -translate-x-1/3 translate-y-1/4" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="order-last lg:order-first flex flex-col justify-center text-center lg:text-left max-w-2xl mx-auto lg:mx-0 w-full">
            <Reveal delay={100}>
              <h1
                className="font-extrabold tracking-tight text-gray-900 dark:text-white leading-[1.1]"
                style={{ fontSize: "clamp(2.25rem, 4.5vw + 1rem, 4rem)" }}
              >
                Hi, I'm{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C6CFB] to-[#4F8CFF]">
                  {displayName}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={200}>
              <h2 className="mt-5 text-xl sm:text-2xl min-h-[2rem] leading-relaxed">
                <Typewriter strings={heroData.roles} />
              </h2>
            </Reveal>

            <Reveal delay={300}>
              <p className="mt-5 text-base leading-relaxed text-gray-600 sm:text-lg dark:text-gray-400 max-w-[590px] mx-auto lg:mx-0">
                {heroData.intro}
              </p>
            </Reveal>

            <Reveal delay={400}>
              {/* Action Buttons */}
              <div className="mt-9 flex flex-col sm:flex-row items-center gap-3.5 lg:justify-start justify-center w-full">
                <a
                  href="#projects"
                  className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-[#7C6CFB] to-[#4F8CFF] text-white text-sm font-bold rounded-xl shadow-lg shadow-[#7C6CFB]/30 hover:shadow-xl hover:shadow-[#7C6CFB]/40 hover:-translate-y-0.5 transition-all text-center focus:outline-none focus:ring-2 focus:ring-[#7C6CFB] focus:ring-offset-2 dark:focus:ring-offset-gray-900"
                >
                  View My Projects
                </a>

                <a
                  href={profile?.resumeUrl || "#hero"}
                  target={profile?.resumeUrl ? "_blank" : undefined}
                  rel={profile?.resumeUrl ? "noopener noreferrer" : undefined}
                  onClick={handleResumeClick}
                  className="w-full sm:w-auto px-6 py-3.5 border-2 border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm text-gray-700 dark:text-gray-200 text-sm font-bold rounded-xl hover:border-[#7C6CFB] dark:hover:border-[#7C6CFB] hover:text-[#7C6CFB] dark:hover:text-[#A58AEF] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#7C6CFB] focus:ring-offset-2 dark:focus:ring-offset-gray-900"
                >
                  <Download size={17} />
                  Download Resume
                </a>

                <a
                  href="#contact"
                  className="w-full sm:w-auto px-4 py-3 text-sm text-gray-600 dark:text-gray-300 font-semibold hover:text-[#7C6CFB] dark:hover:text-[#A58AEF] transition-colors flex items-center justify-center gap-1.5 group"
                >
                  Contact Me
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              </div>

              {resumeNotice && (
                <p
                  role="status"
                  className="mt-3 text-xs font-medium text-[#7C6CFB] dark:text-[#A58AEF]"
                >
                  {resumeNotice}
                </p>
              )}
            </Reveal>

            <Reveal delay={500}>
              <div className="mt-10 flex flex-col gap-7">
                {/* Tech Chips */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                  {heroData.techChips.map((chip) => (
                    <span
                      key={chip.name}
                      className="hero-tech-chip inline-flex items-center gap-1.5 rounded-full border border-gray-200/80 bg-white/90 backdrop-blur-sm px-3.5 py-1.5 text-xs font-semibold text-gray-700 shadow-sm transition-all hover:border-[#7C6CFB]/50 hover:scale-105 dark:border-gray-700/80 dark:bg-gray-800/90 dark:text-gray-100 dark:hover:border-[#7C6CFB]/50"
                    >
                      <chip.icon
                        size={14}
                        className="text-[#7C6CFB] dark:text-[#A58AEF]"
                      />
                      {chip.name}
                    </span>
                  ))}
                </div>

                {/* Stats & Socials Row */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 border-t border-gray-200/60 dark:border-gray-800/60 pt-6">
                  {/* Socials */}
                  <div className="flex items-center gap-3 pr-6 border-r border-gray-200/60 dark:border-gray-800/60">
                    <a
                      href={
                        profile?.githubUrl ||
                        "https://github.com/Shraddha-dhanwate"
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub Profile"
                      className="p-2.5 rounded-full bg-gray-100 text-gray-600 hover:bg-[#7C6CFB] hover:text-white transition-all dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-[#7C6CFB] dark:hover:text-white"
                    >
                      <GithubIcon size={18} />
                    </a>
                    <a
                      href={
                        profile?.linkedinUrl ||
                        "https://linkedin.com/in/shraddhadd26/"
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn Profile"
                      className="p-2.5 rounded-full bg-gray-100 text-gray-600 hover:bg-[#7C6CFB] hover:text-white transition-all dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-[#7C6CFB] dark:hover:text-white"
                    >
                      <LinkedinIcon size={18} />
                    </a>
                    <a
                      href={`mailto:${profile?.email || "dhanwateshraddha5@gmail.com"
                        }`}
                      aria-label="Send Email"
                      className="p-2.5 rounded-full bg-gray-100 text-gray-600 hover:bg-[#7C6CFB] hover:text-white transition-all dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-[#7C6CFB] dark:hover:text-white"
                    >
                      <Mail size={18} />
                    </a>
                  </div>

                  {/* Stats */}
                  <div className="flex gap-6">
                    {heroData.stats.map((stat) => {
                      const statValue =
                        stat.label === "Projects"
                          ? repoCount !== null
                            ? String(repoCount)
                            : "10+"
                          : stat.value;

                      return (
                        <div key={stat.label} className="flex flex-col text-left">
                          <span className="text-xl font-bold text-gray-900 dark:text-white">
                            <AnimatedStatValue
                              key={`${stat.label}-${statValue}`}
                              value={statValue}
                              animate={stat.animate !== false}
                            />
                          </span>
                          <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                            {stat.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Visual (Photo/Monogram & Floating Cards) */}
          <div className="order-first lg:order-last relative mx-auto w-full max-w-[320px] sm:max-w-md flex justify-center items-center h-[350px] sm:h-[450px] lg:h-[500px]">
            {/* Main Profile Photo / Monogram */}
            <Reveal
              delay={200}
              className="relative z-10 flex items-center justify-center w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-[#7C6CFB] to-[#4F8CFF] p-1.5 shadow-2xl"
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#7C6CFB] to-[#4F8CFF] opacity-40 blur-xl animate-pulse" />
              {profile?.profileImage ? (
                <img
                  src={profile.profileImage}
                  alt={displayName}
                  className="relative z-20 h-full w-full rounded-full object-cover object-top border-[6px] border-white dark:border-gray-900"
                />
              ) : (
                <div className="relative z-20 flex h-full w-full flex-col items-center justify-center rounded-full bg-white dark:bg-[#161822] border-[6px] border-white dark:border-gray-900">
                  <span className="text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-[#7C6CFB] to-[#4F8CFF]">
                    {initials || "SD"}
                  </span>
                  <span className="mt-2 text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                    CSE (AI) • 2026
                  </span>
                </div>
              )}
            </Reveal>

            {/* Floating Profile Code Card */}
            <div className="absolute -bottom-8 -left-4 sm:-bottom-10 sm:-left-10 z-30 w-[260px] sm:w-[295px] transform rounded-2xl border border-white/60 bg-white/85 p-4 shadow-xl backdrop-blur-md dark:border-gray-700/60 dark:bg-gray-800/90 hover:-translate-y-2 transition-transform duration-500 hidden sm:block">
              {/* Open to work Floating Pill (Top-Right of profile.py) */}
              <div className="absolute -top-4 -right-4 z-40 inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-gray-800 shadow-lg backdrop-blur-md dark:border-gray-700/60 dark:bg-gray-800/95 dark:text-gray-100">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22c55e] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22c55e] shadow-[0_0_8px_rgba(34,197,94,0.7)]" />
                </span>
                <span>Open to work</span>
              </div>

              <div className="flex items-center gap-2 border-b border-gray-200/80 pb-2 dark:border-gray-700/80">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                </div>
                <span className="text-[10px] font-mono text-gray-500 ml-2">
                  profile.py
                </span>
              </div>
              <div className="pt-3 font-mono text-xs leading-6">
                <div>
                  <span className="text-[#7C6CFB]">candidate</span>{" "}
                  <span className="text-[#4F8CFF]">=</span>{" "}
                  <span className="text-gray-600 dark:text-gray-400">{"{"}</span>
                </div>
                <div className="pl-4">
                  <span className="text-gray-500">"name":</span>{" "}
                  <span className="text-[#7C6CFB]">"{firstName}"</span>
                  <span className="text-gray-500">,</span>
                </div>
                <div className="pl-4">
                  <span className="text-gray-500">"branch":</span>{" "}
                  <span className="text-[#4F8CFF]">"CSE (AI)"</span>
                  <span className="text-gray-500">,</span>
                </div>
                <div className="pl-4">
                  <span className="text-gray-500">"tools":</span>{" "}
                  <span className="text-[#7C6CFB]">["Python", "SQL", "BI"]</span>
                </div>
                <div>
                  <span className="text-gray-600 dark:text-gray-400">{"}"}</span>
                </div>
              </div>

              {/* Projects Shipped Floating Card (Bottom-Left of profile.py) */}
              <div className="absolute -bottom-5 -left-5 z-40 inline-flex items-center gap-2.5 rounded-2xl border border-white/60 bg-white/90 px-3 py-2 shadow-xl backdrop-blur-md dark:border-gray-700/60 dark:bg-gray-800/95">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#7C6CFB]/15 text-xs font-extrabold text-[#7C6CFB] dark:bg-[#7C6CFB]/25 dark:text-[#A58AEF]">
                  {displayRepoBadge}
                </div>
                <div className="leading-tight">
                  <p className="text-[10px] font-medium text-gray-500 dark:text-gray-400">
                    Projects Shipped
                  </p>
                  <p className="text-xs font-bold text-gray-900 dark:text-white">
                    Production Ready
                  </p>
                </div>
              </div>
            </div>

            {/* Mobile Floating Badges (shown below photo on < sm screens) */}
            <div className="absolute -bottom-2 left-0 right-0 z-30 flex items-center justify-between gap-2 sm:hidden">
              <div className="inline-flex items-center gap-2 rounded-2xl border border-white/60 bg-white/90 px-2.5 py-1.5 shadow-xl backdrop-blur-md dark:border-gray-700/60 dark:bg-gray-800/95">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#7C6CFB]/15 text-[11px] font-extrabold text-[#7C6CFB] dark:bg-[#7C6CFB]/25 dark:text-[#A58AEF]">
                  {displayRepoBadge}
                </div>
                <div className="leading-tight">
                  <p className="text-[9px] font-medium text-gray-500 dark:text-gray-400">
                    Projects Shipped
                  </p>
                  <p className="text-[11px] font-bold text-gray-900 dark:text-white">
                    Production Ready
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-gray-800 shadow-lg backdrop-blur-md dark:border-gray-700/60 dark:bg-gray-800/95 dark:text-gray-100">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22c55e] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22c55e] shadow-[0_0_8px_rgba(34,197,94,0.7)]" />
                </span>
                <span>Open to work</span>
              </div>
            </div>

            {/* Floating Focus Badge */}
            <div className="absolute top-4 -right-2 sm:top-10 sm:-right-8 z-30 rounded-xl border border-white/60 bg-white/85 px-4 py-2.5 shadow-xl backdrop-blur-md dark:border-gray-700/60 dark:bg-gray-800/90 hover:scale-105 transition-transform duration-500 animate-[bounce_6s_infinite]">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Focus Area
              </p>
              <p className="text-xs font-extrabold text-[#7C6CFB] dark:text-[#A58AEF]">
                Data & AI/ML
              </p>
            </div>

            {/* Floating Tech Icons */}
            <div className="absolute top-1/4 -left-6 sm:-left-10 z-20 animate-[bounce_4s_infinite] rounded-full bg-white p-3 shadow-lg dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hidden sm:block">
              <BarChart3 className="text-[#7C6CFB]" size={22} />
            </div>
            <div className="absolute bottom-1/4 -right-4 sm:-right-6 z-20 animate-[bounce_5s_infinite_1s] rounded-full bg-white p-3 shadow-lg dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
              <Brain className="text-[#4F8CFF]" size={22} />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce z-20 hidden lg:flex">
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="text-gray-400 hover:text-[#7C6CFB] dark:text-gray-500 dark:hover:text-[#A58AEF] transition-colors p-2"
        >
          <ChevronDown size={28} />
        </a>
      </div>
    </section>
  );
};

export default Hero;
