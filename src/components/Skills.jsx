const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Git & GitHub",
];

export default function Skills() {
  return (
    <section id="skills" className="px-6 md:px-16 py-24 bg-black/30">

      <h2 className="text-4xl font-bold text-purple-400 mb-10 text-center">
        Skills
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 max-w-6xl mx-auto">
        {skills.map((skill) => (
          <div
            key={skill}
            className="bg-[#0b1023] border border-purple-900 p-5 rounded-xl text-center hover:scale-105 transition"
          >
            {skill}
          </div>
        ))}
      </div>

    </section>
  );
}