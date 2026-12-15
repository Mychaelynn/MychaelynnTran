import { useEffect, useState } from "react";
import Space3DBackground from "./components/Space3DBackground";

const me = {
  name: "Mychaelynn Tran",
  initials: "MT",
  role: "Computer Engineering @ UWaterloo · Hardware & Software",
  tagline: "I build embedded hardware, custom PCBs, and web apps with care and curiosity.",
  email: "you@example.com",
  resumeUrl: "/resume.pdf",
  links: [
    { label: "GitHub", href: "https://github.com/Mychaelynn" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mychaelynn-tran/" },
        { label: "Substack", href: "https://www.substack.com/@mychaelynn" },
  ],
  about: [
    "Hi! I’m Mychaelynn, a Computer Engineering student at the University of Waterloo based in Ontario.",
    "Outside of hardware and software projects, I love music, crafts, and hands-on builds. Always down for cool projects, hardware chats, and new ideas.",
  ],
};

const experience = [
  {
    role: "Software Developer Co-op",
    org: "Ford Motor Company",
    when: "Fall 2026",
    driveImage: "/images/ford-truck.jpg",
    points: [
      "Worked on in-vehicle projection software and hardware-in-the-loop testing.",
      "Refactored services and debugged infotainment projection workflows.",
    ],
  },
  {
    role: "Technical Systems Analyst Co-op",
    org: "RBC · Global Directory Services",
    when: "Winter 2026",
    fadeImage: "/images/RBC-Logo.png",
    points: [
      "Automated identity and access management workflows using Python and PowerShell.",
      "Supported directory services across a large enterprise environment.",
    ],
  },
];

const projects = [
  {
    title: "Portable Anti-Theft Motion Alarm",
    text: "Standalone rechargeable ESP32 + LIS3DH motion alarm with a custom 2-layer KiCad PCB.",
    tags: ["ESP32", "KiCad", "Embedded C++"],
    href: "#",
  },
  {
    title: "Hospital Induced Delerium Memory Game",
    text: "Created a portotype memory game to help patients with hospital induced delerium using Arduino.",
    tags: ["Hardware + Mechnaical Prototyping", "Teamwork", "Arduino"],
    href: "#",
  }
];

const hobbies = [
  {
    emoji: "🔧",
    title: "Hardware",
    text: "Circuits, custom PCBs, soldering, and things that blink.",
    image: "/images/hardware.jpg",
  },
  {
    emoji: "🎨",
    title: "Art & Design",
    text: "Crochet, sewing, and polymer clay figures.",
    image: "/images/art.jpg",
  },
  {
    emoji: "🎸",
    title: "Music",
    text: "Guitar and learning clean indie tracks like Boys Will Be Bugs.",
    image: "/images/music.jpg",
  },
  {
    emoji: "🎲",
    title: "Games & Cards",
    text: "Board game nights, Pokémon TCG, and puzzle solving.",
    image: "/images/games.jpg",
  },
];

const resume = {
  education: [
    {
      what: "B.A.Sc. in Computer Engineering (Co-op)",
      where: "University of Waterloo",
      when: "2025 – 2029",
    },
  ],
  skills: ["C / C++", "Python", "JavaScript", "React", "KiCad", "STM32 / ESP32", "Git"],
};

const sections = [
  { id: "about", label: "About me" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "hobbies", label: "Hobbies" },
  { id: "resume", label: "Resume" },
];

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [ids]);
  return active;
}

function Nav({ active }) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#050d24]/85 pt-[env(safe-area-inset-top)] backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center gap-4 px-5 py-3">
        <a
          href="#top"
          className="grid size-9 shrink-0 place-items-center rounded-xl bg-sky-400 text-sm font-extrabold text-slate-950"
        >
          {me.initials}
        </a>
        <nav
          aria-label="Sections"
          className="-mr-5 flex flex-1 justify-end gap-1 overflow-x-auto pr-5 text-sm font-semibold [scrollbar-width:none]"
        >
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-current={active === s.id ? "true" : undefined}
              className={`whitespace-nowrap rounded-full px-3.5 py-1.5 transition ${
                active === s.id
                  ? "bg-sky-400/20 text-sky-300"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              {s.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-blue-500/15 blur-3xl"
      />
      <div className="relative mx-auto max-w-5xl px-5 py-20 sm:py-28">
        <p className="mb-4 inline-block rounded-full border border-white/15 bg-[#050d24]/75 px-3.5 py-1 text-sm font-semibold text-slate-200 backdrop-blur-sm">
          👋 {me.role}
        </p>
        <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.08] tracking-tight text-slate-50 sm:text-7xl">
          Hi, I’m{" "}
          <span className="hero-name-wrap">
            {/* Back half of the orbit (passes behind your last name) */}
            <svg
              className="name-orbit-svg orbit-back"
              viewBox="0 0 600 160"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="orbitTailBack" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
                  <stop offset="65%" stopColor="#7dd3fc" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
                </linearGradient>
              </defs>
              <path
                className="orbit-trail"
                d="M 22 72 C 130 4, 490 4, 582 78 C 495 148, 125 148, 22 72"
                stroke="url(#orbitTailBack)"
                strokeWidth="3.5"
                strokeLinecap="round"
                pathLength="100"
              />
            </svg>

            <span className="hero-name relative z-10 whitespace-nowrap text-sky-400" tabIndex={0}>
              {me.name}
            </span>

            {/* Front half of the orbit (wraps from behind Tran across the front back to M) */}
            <svg
              className="name-orbit-svg orbit-front"
              viewBox="0 0 600 160"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="orbitTailFront" x1="100%" y1="0%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
                  <stop offset="65%" stopColor="#bae6fd" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
                </linearGradient>
                <filter id="starGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <path
                className="orbit-trail"
                d="M 22 72 C 130 4, 490 4, 582 78 C 495 148, 125 148, 22 72"
                stroke="url(#orbitTailFront)"
                strokeWidth="4"
                strokeLinecap="round"
                pathLength="100"
              />
              <circle
                className="orbit-star-head"
                r="5.5"
                fill="#ffffff"
                filter="url(#starGlow)"
              />
            </svg>
          </span>
          .
        </h1>
        <p className="mt-6 max-w-xl text-lg text-slate-200 sm:text-xl">{me.tagline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="rounded-full bg-sky-400 px-6 py-3 font-semibold text-slate-950 transition hover:opacity-90"
          >
            See my work
          </a>
          <a
            href={`mailto:${me.email}`}
            className="rounded-full border border-white/15 bg-[#050d24]/75 px-6 py-3 font-semibold text-slate-100 backdrop-blur-sm transition hover:border-sky-400"
          >
            Say hi
          </a>
        </div>
      </div>
    </section>
  );
}

function HobbiesCarousel({ items }) {
  const count = items.length;
  const angleStep = 360 / count;
  const radius = Math.round(140 / Math.tan(Math.PI / count));

  return (
    <div>
      <p className="mb-2 text-center text-sm text-slate-300">
        Hover over the merry-go-round to pause and look closer at each photo.
      </p>
      <div className="carousel-scene">
        <div className="carousel-ring">
          {items.map((h, idx) => (
            <div
              key={h.title}
              className="carousel-panel"
              style={{
                transform: `rotateY(${idx * angleStep}deg) translateZ(${radius}px)`,
              }}
            >
              {h.image ? (
                <img src={h.image} alt={h.title} />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-slate-900 text-5xl">
                  {h.emoji}
                </div>
              )}
              <div className="carousel-caption">
                <div className="carousel-caption-title">
                  {h.emoji} {h.title}
                </div>
                <div className="carousel-caption-sub">{h.text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const Section = ({ id, n, title, children }) => (
  <section id={id} className="mx-auto max-w-5xl scroll-mt-20 px-5 py-16">
    <p className="text-sm font-bold text-sky-400">0{n}</p>
    <h2 className="mb-8 mt-1 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
      {title}
    </h2>
    {children}
  </section>
);

const card =
  "rounded-2xl border border-white/15 bg-[#06102b]/75 p-6 backdrop-blur-md";

export default function App() {
  const active = useActiveSection(sections.map((s) => s.id));
  return (
    <div className="relative min-h-screen bg-[#050d24] font-sans text-slate-100">
      <div aria-hidden className="space-backdrop" />
      <Space3DBackground />
      <Nav active={active} />
      <main className="relative z-10">
        <Hero />

        <Section id="about" n={1} title="About me">
          <div className="grid gap-8 md:grid-cols-[1fr_auto]">
            <div className="max-w-2xl space-y-4 text-lg text-slate-200">
              {me.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <div className="flex flex-wrap gap-3 pt-2">
                {me.links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-sky-400 underline underline-offset-4"
                  >
                    {l.label} ↗
                  </a>
                ))}
              </div>
            </div>
            <img
              src="/images/me.jpg"
              alt="Mychaelynn Tran"
              className="size-40 rounded-3xl border border-white/15 object-cover backdrop-blur-md md:size-48"
            />
          </div>
        </Section>

        <Section id="experience" n={2} title="Experience">
          <ol className="relative space-y-6 border-l-2 border-white/20 pl-6">
            {experience.map((e) => (
              <li key={e.role + e.org} className="relative">
                <span
                  aria-hidden
                  className="absolute -left-[33px] top-2 size-4 rounded-full border-4 border-[#050d24] bg-sky-400"
                />
                <div
                  className={`${card} ${
                    e.driveImage || e.fadeImage ? "experience-card" : ""
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="text-xl font-bold text-slate-50">
                      {e.role}{" "}
                      <span className="font-medium text-slate-300">· {e.org}</span>
                    </h3>
                    <span className="text-sm font-semibold text-sky-400">{e.when}</span>
                  </div>
                  <ul className="mt-3 list-disc space-y-1 pl-5 pr-0 text-slate-200 sm:pr-44">
                    {e.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  {e.driveImage && (
                    <div className="ford-drive-wrap" aria-hidden="true">
                      <span className="exhaust-puff puff-1" />
                      <span className="exhaust-puff puff-2" />
                      <span className="exhaust-puff puff-3" />
                      <img src={e.driveImage} alt="" className="ford-drive-truck" />
                    </div>
                  )}
                  {e.fadeImage && (
                    <img
                      src={e.fadeImage}
                      alt=""
                      aria-hidden="true"
                      className="rbc-fade-logo"
                    />
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projects" n={3} title="Projects">
          <div className="grid gap-5 sm:grid-cols-2">
            {projects.map((p) => (
              <a
                key={p.title}
                href={p.href}
                className={`${card} group transition hover:-translate-y-1 hover:border-sky-400`}
              >
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-bold text-slate-50">{p.title}</h3>
                  <span aria-hidden className="text-sky-400 transition group-hover:translate-x-0.5">
                    ↗
                  </span>
                </div>
                <p className="mt-2 text-slate-200">{p.text}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-sky-400/20 px-3 py-1 text-xs font-semibold text-sky-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </Section>

        <Section id="hobbies" n={4} title="Hobbies">
          <HobbiesCarousel items={hobbies} />
        </Section>

        <Section id="resume" n={5} title="Resume">
          <div className={`${card} grid gap-8 md:grid-cols-2`}>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-sky-400">
                Education
              </h3>
              {resume.education.map((e) => (
                <div key={e.what} className="mt-3">
                  <p className="font-bold text-slate-50">{e.what}</p>
                  <p className="text-slate-300">
                    {e.where} · {e.when}
                  </p>
                </div>
              ))}
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-sky-400">Skills</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {resume.skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-sky-400/20 px-3 py-1 text-sm font-semibold text-sky-100"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <a
              href={me.resumeUrl}
              download
              className="w-fit rounded-full bg-sky-400 px-6 py-3 font-semibold text-slate-950 transition hover:opacity-90 md:col-span-2"
            >
              Download full resume (PDF)
            </a>
          </div>
        </Section>
      </main>

      <footer className="relative z-10 border-t border-white/15 bg-[#050d24]/80 py-8 text-center text-sm text-slate-300 backdrop-blur-sm">
        © {new Date().getFullYear()} {me.name} ·{" "}
        <a className="underline underline-offset-4" href={`mailto:${me.email}`}>
          {me.email}
        </a>
      </footer>
    </div>
  );
}