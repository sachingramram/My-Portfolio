export default function ProjectCard({ title, desc, tech, link, repo }) {
  return (
    <article className="card p-5 group hover:shadow-md transition">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-semibold text-lg">{title}</h3>
        <span className="inline-grid place-items-center size-9 rounded-xl bg-brand/10 text-brand text-sm">★</span>
      </div>

      <p className="text-ink-muted mt-2">{desc}</p>

      <ul className="flex flex-wrap gap-2 mt-3">
        {tech?.map(t => (
          <li key={t} className="text-xs px-2 py-1 rounded-lg bg-gray-100">{t}</li>
        ))}
      </ul>

      <div className="mt-4 flex gap-3">
        <a href={link} className="btn-primary text-sm">Live</a>
        <a href={repo} className="btn border border-gray-300 text-sm hover:border-brand/60">Code</a>
      </div>
    </article>
  );
}
