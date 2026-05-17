export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-black/40 backdrop-blur border-b border-purple-900 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo */}
        <h1 className="text-xl font-bold text-purple-400">
          Dorca <span className="text-white">Dev</span>
        </h1>

        {/* Links */}
        <div className="hidden md:flex gap-8 text-gray-300">
          <a href="#home" className="hover:text-purple-400">Home</a>
          <a href="#about" className="hover:text-purple-400">About</a>
          <a href="#projects" className="hover:text-purple-400">Projects</a>
          <a href="#skills" className="hover:text-purple-400">Skills</a>
          <a href="#contact" className="hover:text-purple-400">Contact</a>
        </div>

        {/* Button */}
        <a
          href="/CV.pdf"
          className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-xl text-sm"
        >
          Download CV
        </a>

      </div>
    </nav>
  );
}