import { useState } from "react";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { createMessage } from "../../services/message.service.js";
import { GithubIcon, LinkedinIcon } from "./SocialIcons.jsx";

const Contact = ({ profile }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const email = profile?.email || "dhanwateshraddha5@gmail.com";
  const phone = profile?.phone || "+91 9022100982";
  const location = profile?.location || "Pune, Maharashtra, India";
  const githubUrl =
    profile?.githubUrl || "https://github.com/Shraddha-dhanwate";
  const linkedinUrl =
    profile?.linkedinUrl || "https://linkedin.com/in/shraddhadd26/";

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const response = await createMessage(formData);

      if (response.success) {
        setSuccess("Your message has been sent successfully!");

        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        setError(response.message || "Failed to send your message.");
      }
    } catch (err) {
      console.error("Contact form error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to send message right now. You can also reach out directly via email."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-gray-100 bg-gray-50 py-20 sm:py-24 dark:border-gray-800 dark:bg-[#0f111a]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#7C6CFB] dark:text-[#A58AEF]">
            Contact
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Let's connect.
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-600 dark:text-gray-400">
            Open to entry-level opportunities in Software Engineering, Data
            Analytics, Data Science, and AI/ML. Feel free to reach out!
          </p>
        </div>

        {/* Content */}
        <div className="mt-12 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Contact Information */}
          <div className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm dark:border-gray-800 dark:bg-[#161822]">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              Get in touch
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
              Reach out via email, phone, LinkedIn, or GitHub to discuss
              entry-level roles, internships, or project collaborations.
            </p>

            <div className="mt-7 space-y-4">
              {/* Email */}
              <a
                href={`mailto:${email}`}
                className="flex items-start gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-4 transition-all duration-200 hover:border-[#7C6CFB]/50 hover:bg-purple-50/40 dark:border-gray-800 dark:bg-gray-900/50 dark:hover:border-[#7C6CFB]/50 dark:hover:bg-[#1a1528]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-[#7C6CFB] dark:bg-[#7C6CFB]/20 dark:text-[#A58AEF]">
                  <Mail size={18} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                    Email
                  </p>
                  <p className="mt-1 break-all text-sm font-semibold text-gray-800 dark:text-gray-200">
                    {email}
                  </p>
                </div>
              </a>

              {/* Phone */}
              <a
                href={`tel:${phone.replace(/\s+/g, "")}`}
                className="flex items-start gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-4 transition-all duration-200 hover:border-[#7C6CFB]/50 hover:bg-purple-50/40 dark:border-gray-800 dark:bg-gray-900/50 dark:hover:border-[#7C6CFB]/50 dark:hover:bg-[#1a1528]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-[#7C6CFB] dark:bg-[#7C6CFB]/20 dark:text-[#A58AEF]">
                  <Phone size={18} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                    Phone
                  </p>
                  <p className="mt-1 text-sm font-semibold text-gray-800 dark:text-gray-200">
                    {phone}
                  </p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-start gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900/50">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-[#7C6CFB] dark:bg-[#7C6CFB]/20 dark:text-[#A58AEF]">
                  <MapPin size={18} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                    Location
                  </p>
                  <p className="mt-1 text-sm font-semibold text-gray-800 dark:text-gray-200">
                    {location}
                  </p>
                </div>
              </div>

              {/* Social Links */}
              <div className="border-t border-gray-100 dark:border-gray-800 pt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                  Connect with me
                </p>

                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-all hover:border-[#7C6CFB] hover:bg-purple-50 hover:text-[#7C6CFB] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:border-[#7C6CFB] dark:hover:text-[#A58AEF]"
                  >
                    <GithubIcon size={16} />
                    GitHub
                    <ArrowUpRight size={14} />
                  </a>

                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-all hover:border-[#7C6CFB] hover:bg-purple-50 hover:text-[#7C6CFB] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:border-[#7C6CFB] dark:hover:text-[#A58AEF]"
                  >
                    <LinkedinIcon size={16} />
                    LinkedIn
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 dark:border-gray-800 dark:bg-[#161822]">
            <div className="mb-7">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Send a message
              </h3>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Fill out the form below and I'll get back to you.
              </p>
            </div>

            {success && (
              <div
                role="status"
                className="mb-5 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700 dark:border-green-900/50 dark:bg-green-950/30 dark:text-green-300"
              >
                {success}
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name + Email */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                  >
                    Name
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#7C6CFB] focus:ring-4 focus:ring-purple-50 dark:border-gray-700 dark:bg-gray-900/60 dark:text-white dark:focus:ring-purple-900/30"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                  >
                    Email
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#7C6CFB] focus:ring-4 focus:ring-purple-50 dark:border-gray-700 dark:bg-gray-900/60 dark:text-white dark:focus:ring-purple-900/30"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What would you like to discuss?"
                  required
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#7C6CFB] focus:ring-4 focus:ring-purple-50 dark:border-gray-700 dark:bg-gray-900/60 dark:text-white dark:focus:ring-purple-900/30"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about the opportunity or project..."
                  rows={5}
                  required
                  className="w-full resize-none rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm leading-6 text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#7C6CFB] focus:ring-4 focus:ring-purple-50 dark:border-gray-700 dark:bg-gray-900/60 dark:text-white dark:focus:ring-purple-900/30"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#7C6CFB] to-[#4F8CFF] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:brightness-105 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-purple-100 dark:focus:ring-purple-900/40 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <span>→</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
