import profileImage from "../assets/Screenshot_1.png";

function Hero() {
  return (
    <section id="home" className="grid gap-8 lg:grid-cols-2 lg:items-center">
      <div className="space-y-4">
        <p className="inline-flex items-center gap-2 rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-indigo-200">
          MERN Stack Developer
        </p>
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
          Hi, I&apos;m Manikandan S
        </h1>
        <p className="max-w-xl text-lg text-slate-300">
          FullStack Developer specializing in MERN stack. I build
          high-performance web apps with clean architecture, responsive UI, and
          secure user workflows.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="#projects"
            className="rounded-xl bg-indigo-500 px-5 py-2.5 font-semibold text-white transition hover:bg-indigo-400"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="rounded-xl border border-indigo-400/40 px-5 py-2.5 font-semibold text-indigo-100 transition hover:bg-indigo-500/20"
          >
            Let&apos;s Connect
          </a>
        </div>
        <div className="rounded-3xl border border-indigo-400/25 bg-slate-800/60 p-5 shadow-xl shadow-indigo-900/30 animate-fade-in">
          <p className="text-sm text-slate-200">
            Phone:{" "}
            <span className="font-medium text-indigo-200">7871918251</span>
          </p>
          <p className="text-sm text-slate-200">
            Email:{" "}
            <span className="font-medium text-indigo-200">
              manikandansaravanan102004@gmail.com
            </span>
          </p>
          <p className="text-sm text-slate-200">
            Location:{" "}
            <span className="font-medium text-indigo-200">
              Madurai, Tamilnadu
            </span>
          </p>
        </div>
      </div>

      <div className="animate-slide-up rounded-3xl border border-indigo-400/30 bg-slate-800/70 p-4 shadow-2xl shadow-indigo-950/40 backdrop-blur-sm">
        <div className="relative mx-auto h-[260px] w-[260px] overflow-hidden rounded-full border-4 border-indigo-400/60 bg-gradient-to-br from-indigo-500 to-purple-500 md:h-[300px] md:w-[300px]">
          <img
            src={profileImage}
            alt="Manikandan S"
            className=" w-full object-cover"
          />
          <span className="absolute inset-0 animate-pulse rounded-full bg-indigo-500/20" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
