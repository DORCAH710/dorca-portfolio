import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      title: "Calculator App",
      description:
        "A clean and responsive calculator built using JavaScript with modern UI design.",
      tech: ["HTML", "CSS", "JavaScript"],
      link: "https://github.com/DORCAH710/calculator.git",
    },
    {
      title: "Image Gallery",
      description:
        "A responsive image gallery project with smooth layout and modern styling.",
      tech: ["HTML", "CSS", "JavaScript"],
      link: "https://github.com/DORCAH710/CodeAlpha_image-gallery.git",
    },
    {
      title: "Task Management App",
      description:
        "A task manager that helps users organize, track, and manage daily tasks efficiently.",
      tech: ["React", "Node.js", "MongoDB"],
      link: "https://github.com/DORCAH710/taskmanagement.git",
    },
    {
      title: "Digital Time Travel Journal",
      description:
        "A full-stack journaling app with authentication, markdown support, and image uploads.",
      tech: ["React", "Express", "MongoDB"],
      link: "https://github.com/DORCAH710/Digital-time-travel-journal-.git",
    },
  ];

  return (
    <section
      id="projects"
      className="px-6 md:px-16 py-24 max-w-6xl mx-auto"
    >
      {/* TITLE */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-purple-400 mb-12 text-center"
      >
        My Projects
      </motion.h2>

      {/* GRID */}
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.03 }}
            className="bg-[#0b1023] border border-purple-900 rounded-2xl p-6 shadow-lg hover:shadow-purple-500/20 transition"
          >
            {/* TITLE */}
            <h3 className="text-2xl font-semibold mb-3 text-white">
              {project.title}
            </h3>

            {/* DESCRIPTION */}
            <p className="text-gray-400 mb-4 leading-relaxed">
              {project.description}
            </p>

            {/* TECH STACK */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-sm px-3 py-1 rounded-full bg-purple-500/20 text-purple-300"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* BUTTON */}
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 px-5 py-2 rounded-xl font-semibold hover:scale-105 transition"
            >
              View Project
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}