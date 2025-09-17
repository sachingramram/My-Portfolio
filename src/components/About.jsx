const SKILLS = [
  {
    name: "React.js",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "Tailwind CSS",
    logo: "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg",
  },
  {
    name: "JavaScript (ESNext)",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "Next.js",
    logo: "https://cdn.worldvectorlogo.com/logos/nextjs-2.svg",
  },
  {
    name: "MongoDB",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },
  {
    name: "Vite",
    logo: "https://vitejs.dev/logo.svg",
  },
  {
    name: "Node.js",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  {
    name: "Power Platform",
    logo: "https://www.webcurl.co.uk/sites/default/files/styles/900x600/public/2024-03/MS%20PP%20blog%20thumbnail%20c.pdf%20%281%29.jpg",
  },
];

export default function About() {
  return (
    <section id="about" className="container-px">
      <div className="grid md:grid-cols-2 gap-8 items-start reveal">
        {/* Left column */}
        <div className="space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">About Me</h2>
          <p className="text-ink-muted">
            I’m a Full Stack Developer  who enjoys building delightful, fast,
            and accessible web apps. My toolkit includes{" "}
            <strong>React</strong>, <strong>Tailwind CSS</strong>, <strong>Node.js</strong>,
            and I’ve worked with APIs, forms, and dashboards. I also have strong hands-on
            with <strong>Power Apps/Power Pages</strong>.
          </p>

          {/* Skill list with logos */}
          <ul className="grid grid-cols-2 gap-3">
            {SKILLS.map((s) => (
              <li
                key={s.name}
                className="card p-3 flex items-center gap-3 text-sm"
              >
                <img
                  src={s.logo}
                  alt={s.name}
                  className="w-6 h-6 object-contain"
                />
                <span>{s.name}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right column */}
        <div className="card p-6 space-y-3">
          <h3 className="font-semibold text-lg">Highlights</h3>
          <ul className="list-disc pl-5 text-ink-muted space-y-2">
            <li>Responsive layouts for mobile &amp; tablet &amp; desktop.</li>
            <li>Clean design with a classic + modern theme.</li>
            <li>Making Seamless database connectivity with Mongo DB</li>
            <li>Node.js as backend server and Postman for API testing</li>
            <li>Reusable components and tiny utility classes.</li>
            <li>Deployed projects to Vercel/Netlify/Render.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
