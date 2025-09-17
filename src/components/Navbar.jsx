import { useEffect, useState } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [elevate, setElevate] = useState(false);

  useEffect(() => {
    const onScroll = () => setElevate(window.scrollY > 4);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition shadow-none ${elevate ? "bg-surface/80 backdrop-blur-md border-b border-gray-200" : "bg-transparent"}`}>
      <nav className="container-px flex items-center justify-between py-3">
        <a href="#home" className="flex items-center gap-2">
          <span className="inline-grid place-items-center size-9 rounded-xl bg-brand text-white font-semibold">S</span>
          <span className="font-semibold tracking-tight text-lg">Sachin Pal</span>
        </a>

        <button className="md:hidden btn rounded-lg border border-gray-300" onClick={() => setOpen(v => !v)} aria-label="Toggle menu">
          ☰
        </button>

        <ul className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} className="text-ink hover:text-brand font-medium">{l.label}</a>
            </li>
          ))}
          <li>
            <a href="#contact" className="btn-primary">Hire Me</a>
          </li>
        </ul>
      </nav>

      {open && (
        <div className="md:hidden border-t border-gray-200 bg-surface">
          <ul className="container-px py-3 grid gap-2">
            {links.map(l => (
              <li key={l.href}>
                <a onClick={() => setOpen(false)} href={l.href} className="block py-2 text-ink">{l.label}</a>
              </li>
            ))}
            <li>
              <a onClick={() => setOpen(false)} href="#contact" className="btn-primary w-full">Hire Me</a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
