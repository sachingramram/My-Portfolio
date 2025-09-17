import {  FileDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="container-px pt-10 md:pt-16">
      <div className="card p-6 md:p-10 relative overflow-hidden reveal">
        {/* soft gradients */}
        <div className="absolute -right-10 -top-10 size-40 rounded-full opacity-60"
             style={{background:'radial-gradient(circle, rgba(99,102,241,.25), transparent 60%)'}} />
        <div className="absolute -left-12 -bottom-12 size-56 rounded-full opacity-60"
             style={{background:'radial-gradient(circle, rgba(99,102,241,.18), transparent 60%)'}} />

        <div className="relative grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="space-y-5">
            <span className="inline-flex items-center gap-2 text-sm text-ink-muted">
              <span className="size-2 rounded-full bg-brand inline-block"></span>
              Full Stack Web Developer
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Building clean, modern websites with MERN Technology
            </h1>
            <p className="text-ink-muted text-base md:text-lg">
              I craft responsive front-ends, integrate APIs, and love shipping pixel-perfect experiences.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#projects" className="btn-primary">View Projects</a>
              <a
                                          href="/resume.pdf"
                                          download
                                          className="btn-primary flex flex-wrap gap-3"
                                      >
                                          <FileDown size={18} />
                                          Download Resume
                                      </a>
              <a href="#contact" className="btn border border-gray-300 hover:border-brand/60">Get in Touch</a>
            </div>
          </div>

          <div className="justify-self-left md:justify-self-end">
            <div className="size-48 sm:size-56 md:size-64 rounded-3xl bg-gradient-to-br from-brand/20 to-brand/5 border border-brand/20 overflow-hidden">
  <img
    src="/me.jpg"
    alt="Sachin Pal"
    className="w-full h-full object-cover"
  />
</div>

          </div>
        </div>
      </div>
    </section>
  );
}
