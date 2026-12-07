import { useState } from "react";
import { Mail, Phone, MapPin, Download, ArrowUp } from "lucide-react";
import ThemeToggle from "./ThemeToggle.jsx";
import { GithubIcon, LinkedinIcon } from "./SocialIcons.jsx";
import useEnterView from "../../hooks/useEnterView.js";

const footerData = {
  brand: {
    name: "Shraddha Dhanwate",
    tagline:
      "Computer Science & Engineering Graduate (AI) | Aspiring Data Analyst | AI/ML Enthusiast.",
  },
  quickLinks: [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" },
  ],
};

const Footer = ({ profile }) => {
  const { ref: footerRef, hasEnteredView: isVisible } = useEnterView(0.15);
  const [resumeNotice, setResumeNotice] = useState("");

  const fullName = profile?.name || footerData.brand.name;
  const emailAddress = profile?.email || "dhanwateshraddha5@gmail.com";
  const phoneNumber = profile?.phone || "+91 9022100982";
  const location = profile?.location || "Pune, Maharashtra, India";
  const githubUrl =
    profile?.githubUrl || "https://github.com/Shraddha-dhanwate";
  const linkedinUrl =
    profile?.linkedinUrl || "https://linkedin.com/in/shraddhadd26/";
  const resumeLink = profile?.resumeUrl || "";

  const handleResumeClick = (e) => {
    if (!resumeLink) {
      e.preventDefault();
      setResumeNotice("Resume PDF will be available once uploaded.");
      setTimeout(() => setResumeNotice(""), 4000);
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-white dark:bg-[#0f111a] py-8 sm:py-10"
    >
      {/* Top gradient line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#7C6CFB] to-transparent" />

      <div className="pointer-events-none absolute right-0 bottom-0 h-64 w-64 rounded-full bg-gradient-to-tl from-[#7C6CFB]/15 to-[#4F8CFF]/10 blur-[80px] dark:from-[#7C6CFB]/20 dark:to-[#4F8CFF]/15" />
      <div className="pointer-events-none absolute left-0 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-[#7C6CFB]/5 blur-[70px] dark:bg-[#7C6CFB]/10" />

      <div
        className={`relative z-10 mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 transition-all duration-700 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 text-center md:text-left items-start pb-8">
          {/* Column 1: Brand & Socials */}
          <div className="flex flex-col items-center md:items-start">
            <a
              href="#hero"
              className="inline-block text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white focus:outline-none rounded-md"
            >
              {fullName}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C6CFB] to-[#4F8CFF]">
                .
              </span>
            </a>

            <p className="mt-2.5 text-sm leading-relaxed text-gray-600 dark:text-gray-400 max-w-sm">
              {profile?.title || footerData.brand.tagline}
            </p>

            <div className="mt-4 flex items-center justify-center md:justify-start gap-3">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#7C6CFB] hover:text-[#7C6CFB] hover:shadow-lg hover:shadow-[#7C6CFB]/25 dark:border-gray-800 dark:bg-gray-800/80 dark:text-gray-300 dark:hover:border-[#7C6CFB] dark:hover:text-white"
              >
                <GithubIcon size={17} />
              </a>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#7C6CFB] hover:text-[#7C6CFB] hover:shadow-lg hover:shadow-[#7C6CFB]/25 dark:border-gray-800 dark:bg-gray-800/80 dark:text-gray-300 dark:hover:border-[#7C6CFB] dark:hover:text-white"
              >
                <LinkedinIcon size={17} />
              </a>

              <a
                href={`mailto:${emailAddress}`}
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#7C6CFB] hover:text-[#7C6CFB] hover:shadow-lg hover:shadow-[#7C6CFB]/25 dark:border-gray-800 dark:bg-gray-800/80 dark:text-gray-300 dark:hover:border-[#7C6CFB] dark:hover:text-white"
              >
                <Mail size={17} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white">
              Quick Links
            </h4>

            <ul className="mt-3 grid grid-cols-2 gap-x-8 gap-y-2">
              {footerData.quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group relative inline-block text-sm font-medium text-gray-600 dark:text-gray-400 transition-colors hover:text-[#7C6CFB] dark:hover:text-[#A58AEF]"
                  >
                    {link.name}
                    <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#7C6CFB] to-[#4F8CFF] transition-all duration-300 ease-out group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white">
              Contact
            </h4>

            <ul className="mt-3 space-y-2.5 text-sm text-gray-600 dark:text-gray-400 flex flex-col items-center md:items-start">
              <li className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#7C6CFB]/10 text-[#7C6CFB] dark:bg-[#7C6CFB]/20 dark:text-[#A58AEF]">
                  <Mail size={14} />
                </span>
                <a
                  href={`mailto:${emailAddress}`}
                  className="hover:text-[#7C6CFB] dark:hover:text-[#A58AEF] transition-colors break-all"
                >
                  {emailAddress}
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#7C6CFB]/10 text-[#7C6CFB] dark:bg-[#7C6CFB]/20 dark:text-[#A58AEF]">
                  <Phone size={14} />
                </span>
                <a
                  href={`tel:${phoneNumber.replace(/\s+/g, "")}`}
                  className="hover:text-[#7C6CFB] dark:hover:text-[#A58AEF] transition-colors"
                >
                  {phoneNumber}
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#7C6CFB]/10 text-[#7C6CFB] dark:bg-[#7C6CFB]/20 dark:text-[#A58AEF]">
                  <MapPin size={14} />
                </span>
                <span>{location}</span>
              </li>

              <li className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#7C6CFB]/10 text-[#7C6CFB] dark:bg-[#7C6CFB]/20 dark:text-[#A58AEF]">
                  <Download size={14} />
                </span>
                <a
                  href={resumeLink || "#hero"}
                  target={resumeLink ? "_blank" : undefined}
                  rel={resumeLink ? "noopener noreferrer" : undefined}
                  onClick={handleResumeClick}
                  className="font-semibold text-[#7C6CFB] dark:text-[#A58AEF] hover:underline"
                >
                  Download Resume
                </a>
              </li>
            </ul>

            {resumeNotice && (
              <p className="mt-2 text-xs text-[#7C6CFB] dark:text-[#A58AEF]">
                {resumeNotice}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Row */}
        <div className="mt-2 flex flex-col items-center justify-between gap-4 border-t border-gray-200/80 pt-6 sm:flex-row dark:border-gray-800">
          <div className="flex flex-col items-center gap-0.5 text-center sm:items-start sm:text-left">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              © {new Date().getFullYear()} {fullName}
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-600">
              Built with React, Vite & Tailwind CSS
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
              Theme
            </span>
            <ThemeToggle />

            <a
              href="/admin-login"
              className="text-xs text-gray-400 hover:text-gray-600 dark:text-gray-600 dark:hover:text-gray-400 transition-colors px-1"
            >
              Admin
            </a>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              title="Back to top"
              className="group flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 shadow-sm transition-all duration-300 hover:border-[#7C6CFB] hover:bg-gradient-to-r hover:from-[#7C6CFB] hover:to-[#4F8CFF] hover:text-white hover:shadow-md hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#7C6CFB] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400"
            >
              <ArrowUp
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
