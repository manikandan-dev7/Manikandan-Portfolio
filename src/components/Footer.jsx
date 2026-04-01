function Footer() {
  return (
    <footer className="border-t border-indigo-400/20 bg-slate-950/70 py-5 text-center text-xs text-slate-400">
      Built with React, Tailwind CSS, and MERN principles • ©{" "}
      {new Date().getFullYear()} Manikandan S
    </footer>
  );
}

export default Footer;
