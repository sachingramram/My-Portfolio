import { useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";

export default function App() {
  // Add a small offset for anchored sections so they don't hide behind navbar on small screens
  useEffect(() => {
    const fix = () => {
      const y = window.scrollY;
      document.documentElement.style.setProperty('--scroll-y', `${y}px`);
    };
    window.addEventListener('scroll', fix, { passive: true });
    return () => window.removeEventListener('scroll', fix);
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-gray-200">
        <div className="container-px py-8 text-sm text-ink-muted flex flex-col md:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} Sachin Pal. All rights reserved.</p>
          <p>Built with <span className="font-medium text-brand">React</span> &amp; <span className="font-medium text-brand">Tailwind CSS</span>.</p>
        </div>
      </footer>
    </>
  );
}
