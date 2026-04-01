function Experience() {
  return (
    <section id="experience" className="mt-14 grid gap-5 md:grid-cols-2">
      <div className="rounded-2xl border border-indigo-400/25 bg-slate-800/70 p-5 shadow-lg shadow-indigo-950/20">
        <h2 className="text-2xl font-bold text-white">Internship</h2>
        <ul className="mt-4 space-y-3 text-slate-300">
          <li>
            <p className="font-semibold text-indigo-200">
              Web Development Intern (Training Program) – Error Makes Clever
            </p>
            <p className="text-sm">
              Sep 2025 – Dec 2025: MERN real-world projects, workflow,
              authentication.
            </p>
          </li>
          <li>
            <p className="font-semibold text-indigo-200">
              Web Development Intern – Corizo
            </p>
            <p className="text-sm">
              Jul 2024 – Aug 2024: frontend development and authentication
              features.
            </p>
          </li>
        </ul>
      </div>

      <div className="rounded-2xl border border-indigo-400/25 bg-slate-800/70 p-5 shadow-lg shadow-indigo-950/20">
        <h2 className="text-2xl font-bold text-white">Academic Background</h2>
        <ul className="mt-4 space-y-3 text-slate-300">
          <li>
            <p className="font-semibold text-indigo-200">B.com IT</p>
            <p className="text-sm">GPA 6.7 (Jun 2022 - May 2025)</p>
          </li>
          <li>
            <p className="font-semibold text-indigo-200">HSC (12th)</p>
            <p className="text-sm">72% (Jun 2021 - Apr 2022)</p>
          </li>
          <li>
            <p className="font-semibold text-indigo-200">SSLC (10th)</p>
            <p className="text-sm">63.4% (Jun 2019 - Apr 2020)</p>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default Experience;
