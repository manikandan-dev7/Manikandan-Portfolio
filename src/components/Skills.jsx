function Skills() {
  const categories = [
    {
      title: "Frontend",
      tech: "React.js, HTML5, CSS3, JavaScript, Tailwind CSS, Framer Motion",
    },
    { title: "Backend", tech: "Node.js, Express.js, REST API, JWT" },
    { title: "Database", tech: "MongoDB" },
    { title: "Tools", tech: "Git, GitHub, Vercel, Axios" },
    { title: "Others", tech: "TypeScript, Razorpay Integration, AI API" },
  ];

  return (
    <section id="skills" className="mt-14">
      <h2 className="text-3xl font-bold text-white">Skills</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-indigo-400/25 bg-slate-800/70 p-5 shadow-lg shadow-indigo-950/30"
          >
            <h3 className="text-lg font-semibold text-indigo-100">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-slate-300">{item.tech}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
