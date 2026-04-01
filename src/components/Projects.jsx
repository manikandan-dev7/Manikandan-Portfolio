function Projects() {
  const projects = [
    {
      title: "Netflix Clone Website",
      description:
        "React-based Netflix clone consuming real-time REST APIs with dynamic sliders and performance optimizations using Tailwind CSS.",
    },
    {
      title: "Business Landing Page",
      description:
        "Mobile-first landing page with smooth animation and accessibility-first design.",
    },
    {
      title: "E-Commerce Website (Blinkit/Ajio Style)",
      description:
        "End-to-end MERN e-commerce platform with cart, checkout, Razorpay integration, and full CRUD APIs.",
    },
    {
      title: "SaaS QR Code Generator",
      description:
        "JWT-auth SaaS QR generator with download, Razorpay demo integration, and responsive Vercel deployment.",
    },
    {
      title: "Login & Registration System",
      description:
        "Secure form validation, authentication flows, and dynamic UI in vanilla HTML/CSS/JS.",
    },
  ];

  return (
    <section id="projects" className="mt-14">
      <h2 className="text-3xl font-bold text-white">Projects</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className="rounded-2xl border border-indigo-400/25 bg-slate-800/70 p-5 shadow-xl shadow-indigo-950/30 hover:-translate-y-1 transform transition"
          >
            <h3 className="text-xl font-semibold text-indigo-100">
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-slate-300">{project.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
