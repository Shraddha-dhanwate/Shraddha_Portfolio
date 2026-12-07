import { useEffect, useState } from "react";
import { GraduationCap, MapPin } from "lucide-react";
import { getEducations } from "../../services/education.service.js";
import { defaultPortfolioData } from "../../data/portfolioData.js";
import { TypingText } from "./Projects.jsx";
import useEnterView from "../../hooks/useEnterView.js";

const extractYear = (item) => {
  if (item.yearLabel) return item.yearLabel;
  if (item.endDate) {
    const year = new Date(item.endDate).getFullYear();
    if (!Number.isNaN(year)) return String(year);
  }
  return "";
};

const EducationCard = ({ item, isLatest }) => {
  const year = extractYear(item);

  return (
    <article className="group relative flex flex-col h-full rounded-2xl border border-gray-200/90 bg-white p-6 sm:p-7 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#7C6CFB]/15 hover:border-[#7C6CFB]/50 dark:border-gray-800 dark:bg-[#161822] dark:hover:border-[#7C6CFB]/60 dark:hover:shadow-[#7C6CFB]/10">
      {/* Top Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EDE9FE] text-[#7C6CFB] shadow-xs transition-colors duration-300 group-hover:bg-gradient-to-br group-hover:from-[#7C6CFB] group-hover:to-[#4F8CFF] group-hover:text-white dark:bg-[#7C6CFB]/20 dark:text-[#A58AEF]">
          <GraduationCap size={22} />
        </div>

        {year && (
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ring-1 ring-inset ${
              isLatest
                ? "bg-purple-50 text-[#7C6CFB] ring-[#7C6CFB]/25 dark:bg-[#7C6CFB]/15 dark:text-[#A58AEF] dark:ring-[#7C6CFB]/35"
                : "bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-950/30 dark:text-blue-300 dark:ring-blue-700/30"
            }`}
          >
            {year}
          </span>
        )}
      </div>

      {/* Degree & Branch */}
      <div className="mt-5">
        <h3 className="text-lg font-bold text-gray-900 sm:text-xl dark:text-white leading-snug">
          {item.degree}
        </h3>

        {item.fieldOfStudy && (
          <p className="mt-1.5 text-sm font-semibold text-[#5B8DEF] dark:text-[#A58AEF]">
            {item.fieldOfStudy}
          </p>
        )}
      </div>

      {/* Institution & Location */}
      <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800/80">
        <p className="font-semibold text-sm text-gray-800 dark:text-gray-200">
          {item.institution}
        </p>
        {item.location && (
          <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
            <MapPin size={13} className="text-[#7C6CFB] dark:text-[#A58AEF]" />
            {item.location}
          </p>
        )}
      </div>

      {item.grade && (
        <div className="mt-3.5 inline-flex self-start items-center rounded-lg bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-300 dark:ring-emerald-700/40">
          {item.grade}
        </div>
      )}

      {item.specialization && (
        <div className="mt-4 rounded-xl border border-purple-100 bg-[#EDE9FE]/30 p-3 dark:border-purple-900/30 dark:bg-purple-950/20">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7C6CFB] dark:text-[#A58AEF]">
            Specialization
          </p>
          <p className="mt-0.5 text-xs font-semibold text-gray-800 dark:text-gray-200">
            {item.specialization}
          </p>
        </div>
      )}

      {item.description && (
        <p className="mt-3.5 text-xs sm:text-sm leading-relaxed text-gray-600 dark:text-gray-400">
          {item.description}
        </p>
      )}
    </article>
  );
};

const Education = () => {
  const [education, setEducation] = useState(defaultPortfolioData.education);
  const [loading, setLoading] = useState(true);
  const { ref: sectionRef, hasEnteredView } = useEnterView(0.2);

  useEffect(() => {
    const fetchEducation = async () => {
      try {
        setLoading(true);
        const response = await getEducations();

        if (
          response.success &&
          Array.isArray(response.data) &&
          response.data.length > 0
        ) {
          const visible = response.data
            .filter((item) => item.isVisible !== false)
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

          setEducation(
            visible.length > 0 ? visible : defaultPortfolioData.education
          );
        } else {
          setEducation(defaultPortfolioData.education);
        }
      } catch (err) {
        console.warn("Using default education data (API unavailable):", err.message);
        setEducation(defaultPortfolioData.education);
      } finally {
        setLoading(false);
      }
    };

    fetchEducation();
  }, []);

  const gridColsClass =
    education.length === 2
      ? "lg:grid-cols-2 max-w-4xl mx-auto"
      : "lg:grid-cols-3";

  const lineBoundsClass =
    education.length === 2
      ? "left-[25%] right-[25%]"
      : "left-[16.66%] right-[16.66%]";

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative border-t border-gray-100 bg-gray-50 py-20 sm:py-24 dark:border-gray-800 dark:bg-[#0f111a]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#7C6CFB] dark:text-[#A58AEF]">
            Education
          </p>

          <h2 className="relative mt-3 text-3xl font-bold tracking-tight text-[#0f172a] dark:text-white sm:text-4xl">
            <span className="invisible select-none" aria-hidden="true">
              Academic background
            </span>
            <span className="absolute inset-0">
              <TypingText
                text="Academic background"
                start={hasEnteredView}
                speed={75}
              />
            </span>
          </h2>

          <p className="mt-3 text-base leading-7 text-gray-600 dark:text-gray-400">
            My academic progression in Computer Engineering and Artificial
            Intelligence.
          </p>
        </div>

        {loading && (
          <div className="mt-8 text-center text-xs text-gray-400">
            Loading education timeline...
          </div>
        )}

        {/* Timeline */}
        <div className="mt-12">
          {/* Desktop Horizontal Track */}
          <div
            className={`hidden lg:block relative mb-8 pt-4 pb-2 ${
              education.length === 2 ? "max-w-4xl mx-auto" : ""
            }`}
          >
            <div
              className={`absolute top-[2.45rem] ${lineBoundsClass} h-[3px] bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden`}
            >
              <div
                className={`h-full w-full bg-gradient-to-r from-[#4F8CFF] via-[#7C6CFB] to-[#A58AEF] rounded-full transition-transform duration-1000 ease-out origin-left ${
                  hasEnteredView ? "scale-x-100" : "scale-x-0"
                } motion-reduce:scale-x-100`}
              />
            </div>

            <div
              className={`grid ${
                education.length === 2 ? "grid-cols-2" : "grid-cols-3"
              } relative z-10`}
            >
              {education.map((item, index) => {
                const isLatest = index === education.length - 1;
                const year = extractYear(item);

                return (
                  <div
                    key={`node-${item._id || index}`}
                    className="flex flex-col items-center"
                  >
                    <div className="mb-2.5 flex items-center gap-1.5 h-6">
                      {year && (
                        <span className="text-xs font-bold tracking-wide text-[#4F8CFF] dark:text-[#A58AEF] bg-blue-50 dark:bg-[#7C6CFB]/15 px-2.5 py-0.5 rounded-full border border-blue-100 dark:border-[#7C6CFB]/30">
                          {year}
                        </span>
                      )}
                    </div>

                    <div
                      className={`transition-all duration-500 ease-out ${
                        hasEnteredView
                          ? "scale-100 opacity-100"
                          : "scale-0 opacity-0"
                      } motion-reduce:scale-100 motion-reduce:opacity-100`}
                    >
                      {isLatest ? (
                        <div className="relative flex items-center justify-center">
                          <div className="absolute h-9 w-9 rounded-full bg-[#7C6CFB]/30 blur-[6px] animate-pulse pointer-events-none" />
                          <div className="relative flex h-7 w-7 items-center justify-center rounded-full border-[3px] border-white dark:border-[#0f111a] bg-gradient-to-br from-[#7C6CFB] to-[#A58AEF] shadow-[0_0_16px_rgba(124,108,251,0.5)] ring-2 ring-[#7C6CFB]/40">
                            <div className="h-2 w-2 rounded-full bg-white" />
                          </div>
                        </div>
                      ) : (
                        <div className="flex h-5 w-5 items-center justify-center rounded-full border-[3px] border-white dark:border-[#0f111a] bg-gradient-to-br from-[#4F8CFF] to-[#7C6CFB] shadow-sm ring-2 ring-[#4F8CFF]/30">
                          <div className="h-1.5 w-1.5 rounded-full bg-white" />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Desktop Cards */}
          <div className={`hidden lg:grid gap-6 items-stretch ${gridColsClass}`}>
            {education.map((item, index) => (
              <div
                key={`card-${item._id || index}`}
                className={`h-full transition-all duration-700 ease-out ${
                  hasEnteredView
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                } motion-reduce:opacity-100 motion-reduce:translate-y-0`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <EducationCard
                  item={item}
                  isLatest={index === education.length - 1}
                />
              </div>
            ))}
          </div>

          {/* Mobile & Tablet Vertical Timeline */}
          <div className="lg:hidden relative pl-7 sm:pl-8">
            <div className="absolute left-[11px] sm:left-[13px] top-4 bottom-4 w-[3px] bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
              <div
                className={`h-full w-full bg-gradient-to-b from-[#4F8CFF] via-[#7C6CFB] to-[#A58AEF] rounded-full transition-transform duration-1000 ease-out origin-top ${
                  hasEnteredView ? "scale-y-100" : "scale-y-0"
                } motion-reduce:scale-y-100`}
              />
            </div>

            <div className="space-y-8">
              {education.map((item, index) => {
                const isLatest = index === education.length - 1;
                const year = extractYear(item);

                return (
                  <div
                    key={`mobile-step-${item._id || index}`}
                    className={`relative transition-all duration-700 ease-out ${
                      hasEnteredView
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-6"
                    } motion-reduce:opacity-100 motion-reduce:translate-y-0`}
                    style={{ transitionDelay: `${index * 150}ms` }}
                  >
                    <div className="absolute -left-7 sm:-left-8 top-5 flex items-center justify-center">
                      {isLatest ? (
                        <div className="relative flex items-center justify-center">
                          <div className="absolute h-8 w-8 rounded-full bg-[#7C6CFB]/30 blur-[4px] animate-pulse" />
                          <div className="relative flex h-6 w-6 items-center justify-center rounded-full border-[3px] border-white dark:border-[#0f111a] bg-gradient-to-br from-[#7C6CFB] to-[#A58AEF] shadow-[0_0_14px_rgba(124,108,251,0.5)] ring-2 ring-[#7C6CFB]/40">
                            <div className="h-1.5 w-1.5 rounded-full bg-white" />
                          </div>
                        </div>
                      ) : (
                        <div className="flex h-5 w-5 items-center justify-center rounded-full border-[3px] border-white dark:border-[#0f111a] bg-gradient-to-br from-[#4F8CFF] to-[#7C6CFB] shadow-sm ring-2 ring-[#4F8CFF]/30">
                          <div className="h-1.5 w-1.5 rounded-full bg-white" />
                        </div>
                      )}
                    </div>

                    {year && (
                      <div className="mb-2.5 flex items-center gap-2">
                        <span className="text-xs font-bold tracking-wide text-[#4F8CFF] dark:text-[#A58AEF] bg-blue-50 dark:bg-[#7C6CFB]/15 px-2.5 py-0.5 rounded-full border border-blue-100 dark:border-[#7C6CFB]/30">
                          {year}
                        </span>
                      </div>
                    )}

                    <EducationCard item={item} isLatest={isLatest} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
