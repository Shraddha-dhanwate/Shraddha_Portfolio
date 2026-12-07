import Navbar from "../../components/public/Navbar.jsx";
import Hero from "../../components/public/Hero.jsx";
import About from "../../components/public/About.jsx";
import Skills from "../../components/public/Skills.jsx";
import Projects from "../../components/public/Projects.jsx";
import Education from "../../components/public/Education.jsx";
import Certifications from "../../components/public/Certifications.jsx";
import Contact from "../../components/public/Contact.jsx";
import Footer from "../../components/public/Footer.jsx";

import useProfile from "../../hooks/useProfile.js";

const Home = () => {
  const { profile, loading } = useProfile();

  return (
    <main className="min-h-screen bg-white text-gray-800 dark:bg-[#0f111a] dark:text-gray-100">
      <Navbar profile={profile} />

      {loading ? (
        <section
          aria-live="polite"
          className="flex min-h-[75vh] flex-col items-center justify-center px-4 pt-24 pb-16 text-center"
        >
          <div
            className="h-10 w-10 animate-spin rounded-full border-4 border-purple-200 border-t-purple-600 dark:border-gray-700 dark:border-t-[#A58AEF]"
            aria-hidden="true"
          />
          <p className="mt-4 text-sm font-medium text-gray-600 dark:text-gray-400">
            Loading portfolio...
          </p>
        </section>
      ) : (
        <>
          <Hero profile={profile} />
          <About profile={profile} />
          <Skills />
          <Projects />
          <Education />
          <Certifications />
          <Contact profile={profile} />
          <Footer profile={profile} />
        </>
      )}
    </main>
  );
};

export default Home;
