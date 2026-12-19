import { useEffect, useState } from "react";
import { Award, ArrowUpRight, Clock } from "lucide-react";
import { getCertifications } from "../../services/certification.service.js";
import { defaultPortfolioData } from "../../data/portfolioData.js";
import { TypingText } from "./Projects.jsx";
import useEnterView from "../../hooks/useEnterView.js";

const formatDate = (isoString) => {
  if (!isoString) return "";
  try {
    const datePart = String(isoString).split("T")[0];
    const parts = datePart.split("-");
    if (parts.length !== 3) return isoString;
    const [year, month, day] = parts;
    return `${day}-${month}-${year}`;
  } catch {
    return isoString;
  }
};

const NptelBadge = () => (
  <svg
    viewBox="0 0 44 44"
    className="h-11 w-11"
    role="img"
    aria-label="NPTEL Logo"
  >
    <rect width="44" height="44" rx="12" fill="#FFFFFF" />
    <rect
      x="0.75"
      y="0.75"
      width="42.5"
      height="42.5"
      rx="11.25"
      fill="none"
      stroke="#E2E8F0"
      strokeWidth="1.5"
    />
    <rect x="8" y="9" width="28" height="4" rx="2" fill="#C41230" />
    <rect x="8" y="15" width="18" height="2.5" rx="1.25" fill="#1D4ED8" />
    <text
      x="22"
      y="30.5"
      textAnchor="middle"
      fontFamily="Inter, system-ui, -apple-system, sans-serif"
      fontSize="10.5"
      fontWeight="800"
      letterSpacing="0.4"
      fill="#0F2942"
    >
      NPTEL
    </text>
    <rect x="12" y="34" width="20" height="2" rx="1" fill="#F59E0B" />
  </svg>
);

const UdemyBadge = () => (
  <svg
    viewBox="0 0 44 44"
    className="h-11 w-11"
    role="img"
    aria-label="Udemy Logo"
  >
    <rect width="44" height="44" rx="12" fill="#FFFFFF" />
    <rect
      x="0.75"
      y="0.75"
      width="42.5"
      height="42.5"
      rx="11.25"
      fill="none"
      stroke="#E2E8F0"
      strokeWidth="1.5"
    />
    <path d="M16 14.5L22 10.5L28 14.5V17.8L22 13.8L16 17.8V14.5Z" fill="#A435F0" />
    <path
      d="M16.5 19.5V26.2C16.5 29.4 18.9 31.6 22 31.6C25.1 31.6 27.5 29.4 27.5 26.2V19.5H24.3V26C24.3 27.5 23.4 28.5 22 28.5C20.6 28.5 19.7 27.5 19.7 26V19.5H16.5Z"
      fill="#1C1D1F"
    />
  </svg>
);

const CertificationLogo = ({ certificate }) => {
  const [imgError, setImgError] = useState(false);
  const titleLower = (certificate.title || "").toLowerCase();
  const issuerLower = (certificate.issuer || "").toLowerCase();
  const isNptel =
    titleLower.includes("python for data science") ||
    issuerLower.includes("nptel");
  const isUdemy =
    titleLower.includes("complete data science") ||
    issuerLower.includes("udemy");
  const logoSrc =
    certificate.logo ||
    (isNptel ? "/nptel-logo.jpg" : isUdemy ? "/udemy-logo.png" : "");

  if (logoSrc && !imgError) {
    return (
      <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-white p-1 shadow-sm transition-transform duration-300 group-hover:scale-105 dark:border-gray-700/80">
        <img
          src={logoSrc}
          alt={`${certificate.title} logo`}
          className="h-full w-full object-contain"
          onError={() => setImgError(true)}
        />
      </div>
    );
  }

  if (isNptel) {
    return (
      <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl shadow-sm transition-transform duration-300 group-hover:scale-105">
        <NptelBadge />
      </div>
    );
  }

  if (isUdemy) {
    return (
      <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl shadow-sm transition-transform duration-300 group-hover:scale-105">
        <UdemyBadge />
      </div>
    );
  }

  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-[#7C6CFB] dark:bg-[#7C6CFB]/15 dark:text-[#A58AEF] transition-colors group-hover:bg-gradient-to-br group-hover:from-[#7C6CFB] group-hover:to-[#4F8CFF] group-hover:text-white">
      <Award size={20} />
    </div>
  );
};

const Certifications = () => {
  const [certifications, setCertifications] = useState(
    defaultPortfolioData.certifications
  );
  const [loading, setLoading] = useState(true);
  const { ref: sectionRef, hasEnteredView } = useEnterView(0.2);

  useEffect(() => {
    const fetchCertifications = async () => {
      try {
        setLoading(true);
        const response = await getCertifications();

        if (
          response.success &&
          Array.isArray(response.data) &&
          response.data.length > 0
        ) {
          const visible = response.data
            .filter((cert) => cert.isVisible !== false)
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
          setCertifications(
            visible.length > 0 ? visible : defaultPortfolioData.certifications
          );
        } else {
          setCertifications(defaultPortfolioData.certifications);
        }
      } catch (err) {
        console.warn(
          "Using default certifications data (API unavailable):",
          err.message
        );
        setCertifications(defaultPortfolioData.certifications);
      } finally {
        setLoading(false);
      }
    };

    fetchCertifications();
  }, []);

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="border-t border-gray-100 bg-white py-20 sm:py-24 dark:border-gray-800 dark:bg-[#0f111a]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#7C6CFB] dark:text-[#A58AEF]">
            Certifications
          </p>

          <h2 className="relative mt-3 text-3xl font-bold tracking-tight text-[#0f172a] dark:text-white sm:text-4xl">
            <span className="invisible select-none" aria-hidden="true">
              Courses & certifications
            </span>
            <span className="absolute inset-0">
              <TypingText
                text="Courses & certifications"
                start={hasEnteredView}
                speed={75}
              />
            </span>
          </h2>

          <p className="mt-3 text-base leading-7 text-gray-600 dark:text-gray-400">
            Courses, bootcamps, and workshops supporting my growth in data
            analytics, data science, and AI.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="mt-10 rounded-2xl border border-gray-200 bg-gray-50 p-8 text-center dark:border-gray-800 dark:bg-gray-900/50">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Loading certifications...
            </p>
          </div>
        )}

        {/* Certification Cards */}
        {!loading && certifications.length > 0 && (
          <div className="mt-10 grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 items-stretch">
            {certifications.map((certificate, index) => {
              const dateLabel =
                certificate.year ||
                (certificate.issueDate ? formatDate(certificate.issueDate) : "");

              return (
                <article
                  key={certificate._id || `${certificate.title}-${index}`}
                  className="cert-card group overflow-hidden p-5 sm:p-6"
                  style={{
                    animationDelay: `${(index % 3) * 0.4}s`,
                  }}
                >
                  {/* Top Row: Icon + Index/Status */}
                  <div className="flex items-start justify-between gap-3">
                    <CertificationLogo certificate={certificate} />

                    <div className="flex flex-wrap items-center justify-end gap-2">
                      {certificate.status && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700 ring-1 ring-inset ring-amber-600/20 dark:bg-amber-950/40 dark:text-amber-300 dark:ring-amber-700/40">
                          <Clock size={11} />
                          {certificate.status}
                        </span>
                      )}

                      {dateLabel && (
                        <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-semibold text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                          {dateLabel}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Optional Certificate Image */}
                  {certificate.certificateImage && (
                    <div className="mt-4 overflow-hidden rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900">
                      <img
                        src={certificate.certificateImage}
                        alt={`${certificate.title} Certificate`}
                        className="h-36 w-full object-contain p-2"
                        loading="lazy"
                      />
                    </div>
                  )}

                  {/* Title & Optional Issuer */}
                  <div className="mt-5 flex-1">
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white leading-snug transition-colors duration-200 group-hover:text-[#7C6CFB] dark:group-hover:text-[#A58AEF]">
                      {certificate.title}
                    </h3>

                    {certificate.issuer && (
                      <p className="mt-2 text-sm font-medium text-[#5B8DEF] dark:text-[#A58AEF]">
                        {certificate.issuer}
                      </p>
                    )}

                    {certificate.description && (
                      <p className="mt-2.5 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                        {certificate.description}
                      </p>
                    )}
                  </div>

                  {/* Optional Credential Footer */}
                  {(certificate.credentialId || certificate.credentialUrl) && (
                    <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-800/80 space-y-2.5">
                      {certificate.credentialId && (
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                            ID
                          </span>
                          <span className="font-mono text-gray-600 dark:text-gray-300 truncate">
                            {certificate.credentialId}
                          </span>
                        </div>
                      )}

                      {certificate.credentialUrl && (
                        <a
                          href={certificate.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#7C6CFB] to-[#4F8CFF] px-4 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:brightness-105 hover:shadow-md"
                        >
                          Verify Certificate
                          <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Certifications;
