import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Contact from "../components/Contact";

export default function Portfolio() {
  return (
    <div className="relative min-h-screen bg-[#050816] text-white overflow-x-hidden">

      {/* 🌟 BACKGROUND GLOW EFFECTS */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600 blur-3xl opacity-30 rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-pink-600 blur-3xl opacity-30 rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-900 blur-3xl opacity-20 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      {/* 🧭 NAVBAR */}
      <Navbar />

      {/* 🚀 HERO SECTION */}
      <section id="home">
        <Hero />
      </section>

      {/* 👨‍💻 ABOUT SECTION */}
      <section id="about" className="scroll-mt-20">
        <About />
      </section>

      {/* 🛠 SKILLS SECTION */}
      <section id="skills" className="scroll-mt-20">
        <Skills />
      </section>

      {/* 💼 PROJECTS SECTION */}
      <section id="projects" className="scroll-mt-20">
        <Projects />
      </section>

      {/* 📩 CONTACT SECTION */}
      <section id="contact" className="scroll-mt-20">
        <Contact />
      </section>

      {/* 🔻 FOOTER */}
      <footer className="border-t border-purple-900 mt-16 py-8 text-center text-gray-400">
        <p className="text-sm">
          © 2026 <span className="text-purple-400 font-semibold">Dorca Magembe</span> • Built with React & Tailwind CSS
        </p>
      </footer>

    </div>
  );
}