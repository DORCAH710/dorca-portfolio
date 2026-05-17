import { motion } from "framer-motion";
import profilePic from "../assets/profile.jpg";

export default function Hero() {
  return (
    <section
      id="home"
      className="pt-40 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto"
    >
      {/* LEFT */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-xl"
      >
        <p className="text-gray-400 text-lg mb-3">👋 Hello, I'm</p>

        <h1 className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 text-transparent bg-clip-text mb-4">
          Dorca Magembe
        </h1>

        <h2 className="text-2xl md:text-3xl text-purple-300 font-semibold mb-6">
          Full Stack Developer
        </h2>

        <p className="text-gray-400 text-lg leading-relaxed mb-8">
          I build modern, responsive and scalable web applications using React,
          Node.js and MongoDB.
        </p>

        {/* BUTTONS */}
        <div className="flex flex-wrap gap-4">
          <a
            href="#contact"
            className="bg-gradient-to-r from-purple-600 to-pink-600 px-7 py-3 rounded-xl hover:scale-105 transition"
          >
            Hire Me
          </a>

          <a
            href="https://github.com/DORCAH710"
            target="_blank"
            className="border border-purple-500 px-7 py-3 rounded-xl hover:bg-purple-500/10 transition"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/dorca-magembe-aa5b85378"
            target="_blank"
            className="border border-purple-500 px-7 py-3 rounded-xl hover:bg-purple-500/10 transition"
          >
            LinkedIn
          </a>
        </div>

        {/* CONTACT SHORT INFO */}
        <div className="mt-6 text-gray-400 text-sm space-y-1">
          <p>📞 +254 743 379 269</p>
          <p>💻 GitHub: DORCAH710</p>
        </div>
      </motion.div>

      {/* RIGHT */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="mt-12 md:mt-0 relative"
      >
        <div className="absolute inset-0 bg-purple-500 blur-3xl opacity-30 rounded-full"></div>

        <img
          src={profilePic}
          alt="Dorca"
          className="relative w-72 h-72 md:w-80 md:h-80 object-cover rounded-full border-4 border-purple-500 shadow-[0_0_60px_rgba(168,85,247,0.6)]"
        />
      </motion.div>
    </section>
  );
}