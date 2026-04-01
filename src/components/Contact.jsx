function Contact() {
  return (
    <section
      id="contact"
      className="mt-14 rounded-2xl border border-indigo-400/25 bg-slate-800/70 p-6 shadow-xl shadow-indigo-950/30"
    >
      <h2 className="text-3xl font-bold text-white">Contact</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <a
          href="tel:7871918251"
          className="rounded-xl bg-indigo-500/10 p-4 text-center text-sm font-semibold text-indigo-200 transition hover:bg-indigo-500/20"
        >
          Phone
          <br />
        </a>
        <a
          href="mailto:manikandansaravanan102004@gmail.com"
          className="rounded-xl bg-indigo-500/10 p-4 text-center text-sm font-semibold text-indigo-200 transition hover:bg-indigo-500/20"
        >
          Email Me
          <br />
        </a>
        <a
          href="https://www.linkedin.com/in/mani-kandan-dev-mern-stack-fresher "
          target="_blank"
          rel="noreferrer"
          className="rounded-xl bg-indigo-500/10 p-4 text-center text-sm font-semibold text-indigo-200 transition hover:bg-indigo-500/20"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/manikandan-dev7"
          target="_blank"
          rel="noreferrer"
          className="rounded-xl bg-indigo-500/10 p-4 text-center text-sm font-semibold text-indigo-200 transition hover:bg-indigo-500/20"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}

export default Contact;
