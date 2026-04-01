function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-indigo-400/30 bg-slate-900/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between p-4 md:p-6">
        <a
          href="#home"
          className="text-2xl font-bold tracking-wide text-indigo-300"
        >
          Manikandan S
        </a>
        <nav className="hidden gap-6 text-sm md:flex">
          <a href="#about" className="transition hover:text-indigo-300">
            About
          </a>
          <a href="#skills" className="transition hover:text-indigo-300">
            Skills
          </a>
          <a href="#projects" className="transition hover:text-indigo-300">
            Projects
          </a>
          <a href="#experience" className="transition hover:text-indigo-300">
            Experience
          </a>
          <a href="#contact" className="transition hover:text-indigo-300">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
