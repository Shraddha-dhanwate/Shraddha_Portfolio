import { useEffect, useRef, useState } from "react";
import {
  GraduationCap,
  MapPin,
  Sparkles,
  Briefcase,
  Mail,
  BarChart3,
  Brain,
  Cpu,
  ArrowRight,
} from "lucide-react";
import { statsData } from "../../constants/stats.js";
import { AnimatedStatValue } from "./AnimatedStatValue.jsx";
import { TypingText } from "./Projects.jsx";
import useEnterView from "../../hooks/useEnterView.js";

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
      { threshold: 0.1, rootMargin: "50px" }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const techStack = [
  "Python",
  "MySQL",
  "Power BI",
  "Advanced Excel",
  "Pandas",
  "Scikit-learn",
  "TensorFlow",
  "NLP",
];

const highlights = [
  {
    number: "01",
    title: "Data Analytics & Visualization",
    description:
      "Extracting actionable insights using Python, MySQL, Pandas, NumPy, ETL workflows, Power BI, Tableau, Matplotlib, and Advanced Microsoft Excel.",
    icon: BarChart3,
  },
  {
    number: "02",
    title: "Machine Learning & Computer Vision",
    description:
      "Designing and training classification and computer vision models with TensorFlow, CNNs, Scikit-learn, OpenCV, and MediaPipe.",
    icon: Cpu,
  },
  {
    number: "03",
    title: "NLP & Intelligent Applications",
    description:
      "Building practical NLP and LLM-powered solutions using InLegalBERT, LangChain, Hugging Face, Streamlit, and Prompt Engineering.",
    icon: Brain,
  },
];

const About = ({ profile }) => {
  const { ref: sectionRef, hasEnteredView } = useEnterView(0.25);

  const quickFacts = [
    {
      icon: GraduationCap,
      label: "Education",
      value: "B.Tech in CSE (Artificial Intelligence), 2026",
    },
    {
      icon: MapPin,
      label: "Location",
      value: profile?.location || "Pune, Maharashtra, India",
    },
    {
      icon: Sparkles,
      label: "Interests",
      value: "Software Engineering, Data Analytics, Data Science & AI/ML",
    },
    {
      icon: Briefcase,
      label: "Availability",
      value: "Open to entry-level opportunities",
      hasStatusDot: true,
    },
    {
      icon: Mail,
      label: "Email",
      value: profile?.email || "dhanwateshraddha5@gmail.com",
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-gray-100 bg-white py-24 sm:py-28 dark:bg-[#0f111a] dark:border-gray-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-widest text-[#7C6CFB] dark:text-[#A58AEF]">
              About Me
            </p>
            <h2 className="relative mt-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
              <span className="invisible select-none" aria-hidden="true">
                Turning data and AI into practical solutions.
              </span>
              <span className="absolute inset-0">
                <TypingText
                  text="Turning data and AI into practical solutions."
                  start={hasEnteredView}
                  speed={60}
                />
              </span>
            </h2>
            <div
              className={`mt-6 h-1.5 w-24 rounded-full bg-gradient-to-r from-[#7C6CFB] to-[#4F8CFF] transition-all duration-700 ease-out origin-left ${
                hasEnteredView
                  ? "opacity-100 translate-x-0 scale-x-100"
                  : "opacity-0 -translate-x-4 scale-x-75"
              } motion-reduce:opacity-100 motion-reduce:translate-x-0 motion-reduce:scale-x-100`}
            />
          </div>
        </Reveal>

        {/* Main Content */}
        <div className="mt-14 grid gap-12 lg:grid-cols-[360px_1fr] lg:items-start lg:gap-16">
          {/* Left Quick Facts Card */}
          <Reveal delay={100} className="w-full lg:sticky lg:top-28 z-10">
            <div className="relative group">
              <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-[#7C6CFB] to-[#4F8CFF] opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-20 pointer-events-none" />

              <div className="relative rounded-2xl border border-gray-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:shadow-lg hover:border-[#7C6CFB]/30 dark:border-gray-800 dark:bg-[#161822]/90 dark:hover:border-[#7C6CFB]/40">
                <div className="flex items-center gap-2.5 pb-4 border-b border-gray-100 dark:border-gray-800">
                  <div className="h-5 w-1 rounded-full bg-gradient-to-b from-[#7C6CFB] to-[#4F8CFF]" />
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white tracking-tight">
                    Quick Facts
                  </h3>
                </div>

                <div className="divide-y divide-gray-100 dark:divide-gray-800/80">
                  {quickFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex items-start gap-3.5 py-3.5 first:pt-4 last:pb-1"
                    >
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#7C6CFB]/10 text-[#7C6CFB] dark:bg-[#7C6CFB]/20 dark:text-[#A58AEF]">
                        <fact.icon size={16} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                          {fact.label}
                        </p>
                        <div className="mt-0.5">
                          {fact.hasStatusDot ? (
                            <span className="inline-flex items-center gap-2">
                              <span className="relative flex h-2 w-2 shrink-0">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                              </span>
                              <span className="text-sm font-bold text-gray-900 dark:text-white">
                                {fact.value}
                              </span>
                            </span>
                          ) : (
                            <p className="text-sm font-bold text-gray-900 dark:text-white leading-snug break-words">
                              {fact.value}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Content */}
          <div className="flex flex-col gap-10">
            {/* Summary */}
            <Reveal delay={200}>
              <div className="space-y-4 text-base leading-relaxed text-gray-600 sm:text-lg dark:text-gray-300 font-medium">
                <p>
                  {profile?.about ||
                    "I am a Computer Science and Engineering graduate specializing in Artificial Intelligence. I have a good understanding of Python programming, MySQL, Power BI and Advanced Excel. I have practical exposure to data analysis, data cleaning, data visualization, machine learning and NLP through academic projects."}
                </p>
                <p className="text-base text-gray-600 dark:text-gray-400">
                  I am a quick learner with an interest in solving real-world
                  problems and exploring new technologies. I am interested in
                  entry-level opportunities in Software Engineering, Data
                  Analytics, Data Science and AI/ML.
                </p>
              </div>

              {/* Tech Stack Chips */}
              <div className="mt-7 flex flex-wrap gap-2.5">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-1.5 text-xs font-bold tracking-wide text-[#7C6CFB] bg-[#7C6CFB]/10 rounded-full border border-[#7C6CFB]/20 transition-colors hover:bg-[#7C6CFB]/20 dark:text-[#A58AEF] dark:bg-[#A58AEF]/10 dark:border-[#A58AEF]/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Reveal>

            {/* Stat Cards */}
            <Reveal delay={300}>
              <div className="grid grid-cols-3 gap-4 sm:gap-6">
                {statsData.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white p-5 sm:p-6 text-center shadow-sm transition-transform hover:-translate-y-1 dark:border-gray-800 dark:bg-gray-800/50"
                  >
                    <span className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                      <AnimatedStatValue
                        value={stat.value}
                        animate={stat.animate !== false}
                      />
                    </span>
                    <span className="mt-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      {stat.aboutLabel || stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Highlights */}
            <div className="grid gap-5">
              {highlights.map((item, index) => (
                <Reveal key={item.number} delay={350 + index * 90}>
                  <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#7C6CFB] hover:shadow-xl hover:shadow-[#7C6CFB]/10 dark:border-gray-800 dark:bg-[#161822] dark:hover:border-[#7C6CFB]">
                    <div className="absolute -right-2 -top-8 text-9xl font-black text-gray-50 opacity-60 transition-all duration-500 group-hover:scale-110 group-hover:text-[#7C6CFB]/5 dark:text-gray-800/40">
                      {item.number}
                    </div>

                    <div className="relative z-10 flex flex-col sm:flex-row gap-5 sm:gap-6">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#7C6CFB]/10 text-[#7C6CFB] transition-transform duration-300 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-[#7C6CFB] group-hover:to-[#4F8CFF] group-hover:text-white dark:bg-[#7C6CFB]/20 dark:text-[#A58AEF]">
                        <item.icon size={28} />
                      </div>

                      <div className="mt-2 sm:mt-0">
                        <h3 className="text-xl font-bold text-gray-900 transition-colors group-hover:text-[#7C6CFB] dark:text-white dark:group-hover:text-[#A58AEF]">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-base leading-relaxed text-gray-600 dark:text-gray-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* CTA Button */}
            <Reveal delay={650}>
              <div className="pt-2">
                <a
                  href="#contact"
                  className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-xl border-2 border-gray-200 bg-white px-8 py-4 text-sm font-bold uppercase tracking-wider text-gray-700 shadow-sm transition-all duration-300 hover:border-[#7C6CFB] hover:bg-[#7C6CFB] hover:text-white hover:shadow-lg hover:shadow-[#7C6CFB]/20 focus:outline-none focus:ring-2 focus:ring-[#7C6CFB] focus:ring-offset-2 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-[#7C6CFB] dark:hover:text-white dark:hover:border-[#7C6CFB]"
                >
                  Let's Connect
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1.5"
                  />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
