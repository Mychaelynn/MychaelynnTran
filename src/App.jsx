import { useEffect, useRef, useState } from "react";
import Space3DBackground from "./components/Space3DBackground";
import Navbar from "./components/Navbar";
import ProjectsHub from "./components/ProjectsHub";
import ProjectDetail from "./components/ProjectDetail";
import HobbiesBoard, { SpinningSpotifyCD } from "./components/HobbiesBoard";
import {
  me,
  experience,
  projects,
  hobbies,
  resume,
  sections,
} from "./data/portfolioData";

function useActiveSection(ids, enabled) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    if (!enabled) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [ids, enabled]);
  return active;
}

function renderBold(text) {
  if (typeof text !== "string") return text;
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="font-bold text-slate-50">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    )
  );
}

function getRouteFromHash() {
  // Normal hash route: https://mychaelynn.github.io/MychaelynnTran/#/projects/...
  const rawHash = window.location.hash.replace(/^#/, "").replace(/\/+$/, "");
  if (rawHash) return rawHash.startsWith("/") ? rawHash : `/${rawHash}`;

  // Fallback for URL-encoded %23 in PDF links:
  // https://mychaelynn.github.io/MychaelynnTran/%23/projects/...
  const decodedPath = decodeURIComponent(window.location.pathname);
  const hashIdx = decodedPath.indexOf("#/");
  if (hashIdx !== -1) {
    const recovered = decodedPath.slice(hashIdx + 1).replace(/\/+$/, "");
    // Clean up the browser address bar to use the real hash route
    window.history.replaceState(null, "", `${import.meta.env.BASE_URL}#${recovered}`);
    return recovered;
  }

  return "/";
}

function useElementScrollProgress(ref, enabled = true) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    let rafId = null;
    let current = 0;

    const update = () => {
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;

      const start = vh * 0.85;
      const end = vh * 0.18;
      const raw = (start - rect.top) / Math.max(1, start - end);
      const clamped = Math.max(0, Math.min(1, raw));
      const eased = 1 - Math.pow(1 - clamped, 1.55);

      current += (eased - current) * 0.16;
      if (Math.abs(eased - current) < 0.002) current = eased;

      setProgress((prev) => (Math.abs(prev - current) < 0.003 ? prev : current));

      if (Math.abs(eased - current) >= 0.002) {
        rafId = window.requestAnimationFrame(update);
      } else {
        rafId = null;
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    rafId = window.requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [ref, enabled]);

  return progress;
}

function useScrollOrbitPulse(ref) {
  const [isOrbiting, setIsOrbiting] = useState(false);
  const inViewRef = useRef(false);
  const lastScrollYRef = useRef(typeof window !== "undefined" ? window.scrollY : 0);
  const cooldownRef = useRef(0);
  const timerRef = useRef(null);

  const triggerPulse = () => {
    const now = performance.now();
    if (now - cooldownRef.current < 450) return;
    cooldownRef.current = now;

    const el = ref.current;
    if (!el) return;

    // Force a clean CSS animation restart without unmounting the SVG
    el.classList.remove("is-orbiting");
    void el.offsetWidth;
    el.classList.add("is-orbiting");
    setIsOrbiting(true);

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      el.classList.remove("is-orbiting");
      setIsOrbiting(false);
    }, 1550);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const nowInView = entry.isIntersecting;
        if (nowInView && !inViewRef.current) {
          triggerPulse();
        }
        inViewRef.current = nowInView;
      },
      { threshold: 0.15, rootMargin: "0px 0px -5% 0px" }
    );

    obs.observe(el);

    const onScroll = () => {
      const y = window.scrollY;
      const delta = Math.abs(y - lastScrollYRef.current);
      lastScrollYRef.current = y;

      if (inViewRef.current && delta > 18) {
        triggerPulse();
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [ref]);

  return isOrbiting;
}

function ExperienceCard({ e, cardClass }) {
  const hasScrollImage = Boolean(e.scrollImage);
  const isDrive = e.scrollMotion === "drive";
  const cardRef = useRef(null);
  const scrollProgress = useElementScrollProgress(cardRef, hasScrollImage);
  const inFrame = scrollProgress > 0.55;

  return (
    <div
      ref={cardRef}
      className={`${cardClass} ${hasScrollImage ? "experience-card" : ""} ${
        isDrive && inFrame ? "ford-in-view" : ""
      }`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="text-xl font-bold text-slate-50">
          {e.role}{" "}
          <span className="font-medium text-slate-300">· {e.org}</span>
        </h3>
        <span className="text-sm font-semibold text-sky-400">{e.when}</span>
      </div>
      <ul
        className={`mt-3 list-disc space-y-1 pl-5 text-slate-200 ${
          hasScrollImage ? "pr-0 sm:pr-44" : ""
        }`}
      >
        {e.points.map((p, idx) => (
          <li key={typeof p === "string" ? p : p.href || p.boldText || idx}>
            {typeof p === "string" ? (
              renderBold(p)
            ) : (
              <>
                {p.prefix}
                {p.boldText && (
                  <strong className="font-bold text-slate-50">{p.boldText}</strong>
                )}
                {p.suffix}
                {renderBold(p.text)}
                {p.href && (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-1 inline-flex items-center gap-1 rounded-full border border-sky-400/40 bg-sky-400/15 px-2.5 py-0.5 text-xs font-semibold text-sky-300 transition hover:bg-sky-400 hover:text-slate-950"
                  >
                    {p.linkLabel} ↗
                  </a>
                )}
              </>
            )}
          </li>
        ))}
      </ul>

      {hasScrollImage && isDrive && (
        <div
          className="ford-drive-wrap"
          aria-hidden="true"
          style={{ "--ford-progress": scrollProgress }}
        >
          <span className="exhaust-puff puff-1" />
          <span className="exhaust-puff puff-2" />
          <span className="exhaust-puff puff-3" />
          <img src={e.scrollImage} alt="" className="ford-drive-truck" />
        </div>
      )}

      {hasScrollImage && !isDrive && (
        <div
          className="exp-scroll-badge"
          aria-hidden="true"
          style={{ "--logo-progress": scrollProgress }}
        >
          <img src={e.scrollImage} alt="" className="exp-scroll-img" />
        </div>
      )}
    </div>
  );
}

function Hero({ onOpenProjects, onScrollToResume }) {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-blue-500/15 blur-3xl"
      />
      <div className="relative mx-auto max-w-5xl px-5 pt-20 pb-8 sm:pt-24 sm:pb-10">
        <p className="mb-4 inline-block rounded-full border border-white/15 bg-[#050d24]/75 px-3.5 py-1 text-sm font-semibold text-slate-200 backdrop-blur-sm">
          👋 {me.role}
        </p>
        <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.08] tracking-tight text-slate-50 sm:text-7xl">
          Hi, I’m{" "}
          <span className="hero-name-wrap">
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
          <button
            type="button"
            onClick={onScrollToResume}
            className="cursor-pointer rounded-full border border-white/15 bg-[#050d24]/75 px-6 py-3 font-semibold text-slate-100 backdrop-blur-sm transition hover:border-sky-400"
          >
            Resume
          </button>
          <a
            href={`mailto:${me.email}`}
            className="rounded-full border border-white/15 bg-[#050d24]/75 px-6 py-3 font-semibold text-slate-100 backdrop-blur-sm transition hover:border-sky-400"
          >
            Contact me
          </a>
        </div>
      </div>
    </section>
  );
}

function HobbiesCarousel({ items, onSelectHobby, onOpenBoard }) {
  const carouselItems = [
    ...items.map((h) => ({ type: "hobby", hobby: h })),
    { type: "spotify", slug: "spotify-cd" },
  ];

  const count = carouselItems.length;
  const angleStep = 360 / count;
  const radius = Math.round(310 / Math.tan(Math.PI / count));

  const [angle, setAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const angleRef = useRef(0);
  const velocityRef = useRef(-15);
  const dragStateRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    lastX: 0,
    lastTime: 0,
    pointerId: null,
    pointerType: "mouse",
    downSlug: null,
  });
  const lastTouchTapRef = useRef({ slug: null, time: 0 });

  useEffect(() => {
    let rafId;
    let lastFrame = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - lastFrame) / 1000, 0.05);
      lastFrame = now;

      if (!dragStateRef.current.active) {
        const baseSpeed = isHovered ? 0 : -15;
        velocityRef.current += (baseSpeed - velocityRef.current) * Math.min(1, dt * 3.5);
        angleRef.current += velocityRef.current * dt;
        setAngle(angleRef.current);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isHovered]);

  const handlePointerDown = (e) => {
    const panelEl = e.target.closest?.("[data-hobby-slug]");
    const slug = panelEl?.getAttribute("data-hobby-slug") || null;

    dragStateRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      lastX: e.clientX,
      lastTime: performance.now(),
      pointerId: e.pointerId,
      pointerType: e.pointerType || "mouse",
      downSlug: slug,
    };
    setIsDragging(true);

    if (e.pointerType !== "mouse") {
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }
  };

  const handlePointerMove = (e) => {
    if (!dragStateRef.current.active) return;
    const now = performance.now();
    const dx = e.clientX - dragStateRef.current.lastX;
    const dt = Math.max((now - dragStateRef.current.lastTime) / 1000, 0.008);

    if (Math.abs(e.clientX - dragStateRef.current.startX) > 8) {
      dragStateRef.current.moved = true;
    }

    angleRef.current += dx * 0.65;
    setAngle(angleRef.current);

    const flickSpeed = (dx / dt) * 0.45;
    velocityRef.current = Math.max(-420, Math.min(420, flickSpeed * 1.6));

    dragStateRef.current.lastX = e.clientX;
    dragStateRef.current.lastTime = now;
  };

  const handlePointerUp = (e) => {
    if (!dragStateRef.current.active) return;
    const { moved, downSlug, pointerId, pointerType } = dragStateRef.current;
    dragStateRef.current.active = false;
    setIsDragging(false);

    if (pointerType !== "mouse" && pointerId != null) {
      e.currentTarget.releasePointerCapture?.(pointerId);
    }

    if (moved) return;

    velocityRef.current -= 140;

    if (pointerType !== "mouse" && downSlug) {
      const now = performance.now();
      if (
        lastTouchTapRef.current.slug === downSlug &&
        now - lastTouchTapRef.current.time < 420
      ) {
        lastTouchTapRef.current = { slug: null, time: 0 };
        if (downSlug === "spotify-cd") {
          onOpenBoard?.();
        } else {
          onSelectHobby?.(downSlug);
        }
      } else {
        lastTouchTapRef.current = { slug: downSlug, time: now };
      }
    }
  };

  return (
    <div>
      <p className="mb-2 text-center text-sm text-slate-300">
        Swipe or drag to spin, click to boost, hover to pause, or double-click any hobby to open its page!
      </p>
      <div
        className={`carousel-scene select-none touch-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          dragStateRef.current.active = false;
          setIsDragging(false);
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div
          className="carousel-ring"
          style={{ transform: `rotateY(${angle}deg)` }}
        >
          {carouselItems.map((item, idx) => {
            const isSpotify = item.type === "spotify";
            const slug = isSpotify ? item.slug : item.hobby.slug;

            return (
              <div
                key={slug || item.hobby?.title}
                data-hobby-slug={slug}
                role="button"
                tabIndex={0}
                onDoubleClick={(e) => {
                  e.stopPropagation();
                  if (isSpotify) {
                    onOpenBoard?.();
                  } else if (slug) {
                    onSelectHobby?.(slug);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    if (isSpotify) {
                      onOpenBoard?.();
                    } else if (slug) {
                      onSelectHobby?.(slug);
                    }
                  }
                }}
                className="carousel-panel cursor-pointer"
                style={{
                  transform: `rotateY(${idx * angleStep}deg) translateZ(${radius}px)`,

                }}
              >
                {isSpotify ? (
                  <SpinningSpotifyCD variant="carousel-tile" />
                ) : (
                  <>
                    {item.hobby.image ? (
                      <img src={item.hobby.image} alt={item.hobby.title} draggable={false} />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-slate-900 text-5xl">
                        {item.hobby.emoji}
                      </div>
                    )}
                    <div className="carousel-caption pointer-events-none">
                      <div className="carousel-caption-title">
                        {item.hobby.emoji} {item.hobby.title}
                      </div>
                      <div className="carousel-caption-sub">
                        {item.hobby.shortText ?? item.hobby.text}
                      </div>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const Section = ({ id, n, title, children }) => {
  const headingRef = useRef(null);
  const isOrbiting = useScrollOrbitPulse(headingRef);

  return (
    <section id={id} className="mx-auto max-w-5xl scroll-mt-20 px-5 py-16">
      <p className="text-sm font-bold text-sky-400">0{n}</p>
      <div
        ref={headingRef}
        className={`section-heading-wrap mb-8 mt-1 ${isOrbiting ? "is-orbiting" : ""}`}
      >
        <svg
          className="section-orbit-svg orbit-back"
          viewBox="0 0 600 160"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`secTailBack-${id}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
              <stop offset="60%" stopColor="#7dd3fc" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
            </linearGradient>
          </defs>
          <path
            className="section-orbit-trail"
            d="M 22 72 C 130 4, 490 4, 582 78 C 495 148, 125 148, 22 72"
            stroke={`url(#secTailBack-${id})`}
            strokeWidth="5"
            strokeLinecap="round"
            pathLength="100"
          />
        </svg>

        <h2
          className="section-heading-title relative z-10 inline-block text-3xl font-extrabold tracking-tight text-slate-50 sm:text-5xl"
          tabIndex={0}
        >
          {title}
        </h2>

        <svg
          className="section-orbit-svg orbit-front"
          viewBox="0 0 600 160"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`secTailFront-${id}`} x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
              <stop offset="60%" stopColor="#bae6fd" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
            </linearGradient>
            <filter id={`secGlow-${id}`} x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="4.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            className="section-orbit-trail"
            d="M 22 72 C 130 4, 490 4, 582 78 C 495 148, 125 148, 22 72"
            stroke={`url(#secTailFront-${id})`}
            strokeWidth="5.5"
            strokeLinecap="round"
            pathLength="100"
          />
          <circle
            className="section-orbit-star"
            r="7"
            fill="#ffffff"
            filter={`url(#secGlow-${id})`}
          />
        </svg>
      </div>
      {children}
    </section>
  );
};

const card =
  "rounded-2xl border border-white/15 bg-[#06102b]/75 p-6 backdrop-blur-md";

export default function App() {
  const [route, setRoute] = useState(getRouteFromHash);
  const isHome = route === "/";
  const active = useActiveSection(
    sections.filter((s) => !s.isRoute).map((s) => s.id),
    isHome
  );

  useEffect(() => {
    const onHashChange = () => setRoute(getRouteFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigateToRoute = (nextRoute) => {
    const clean = nextRoute.replace(/\/+$/, "") || "/";
    window.location.hash = `#${clean}`;
    setRoute(clean);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateToHomeSection = (sectionId) => {
    if (route !== "/") {
      window.location.hash = "#/";
      setRoute("/");
      setTimeout(() => {
        if (sectionId === "top") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
        }
      }, 60);
    } else if (sectionId === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const projectSlug = route.startsWith("/projects/")
    ? decodeURIComponent(route.replace(/^\/projects\//, "").replace(/\/+$/, ""))
    : null;

  const hobbySlug = route.startsWith("/hobbies/")
    ? decodeURIComponent(route.replace(/^\/hobbies\//, "").replace(/\/+$/, ""))
    : null;

  return (
    <div className="relative flex min-h-screen flex-col bg-[#050d24] font-sans text-slate-100">
      <div aria-hidden className="space-backdrop" />
      <Space3DBackground />

      <Navbar
        activeSection={active}
        currentRoute={route}
        onNavigateHomeSection={navigateToHomeSection}
        onNavigateProjects={() => navigateToRoute("/projects")}
        onNavigateHobbies={() => navigateToRoute("/hobbies")}
      />

      <main className="relative z-10 flex-1">
        {projectSlug ? (
          <ProjectDetail
            slug={projectSlug}
            onBackToProjects={() => navigateToRoute("/projects")}
            onSelectProject={(slug) => navigateToRoute(`/projects/${slug}`)}
          />
        ) : route === "/projects" ? (
          <ProjectsHub
            onSelectProject={(slug) => navigateToRoute(`/projects/${slug}`)}
            onBackHome={() => navigateToHomeSection("top")}
          />
        ) : route === "/hobbies" || hobbySlug ? (
          <HobbiesBoard
            key={hobbySlug || "board"}
            slug={hobbySlug}
            onSelectHobby={(slug) => navigateToRoute(`/hobbies/${slug}`)}
            onBackToBoard={() => navigateToRoute("/hobbies")}
            onBackHome={() => navigateToHomeSection("top")}
          />
        ) : (
          <>
            <Hero
              onOpenProjects={() => navigateToRoute("/projects")}
              onScrollToResume={() => navigateToHomeSection("resume")}
            />

            <Section id="about" n={1} title="About me">
              <div className="grid gap-8 md:grid-cols-[1fr_auto]">
                <div className="max-w-2xl space-y-4 text-lg text-slate-200">
                  {me.about.map((p, idx) => (
                    <p key={idx}>{renderBold(p)}</p>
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
                  src={`${import.meta.env.BASE_URL}images/me.jpg`}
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
                    <ExperienceCard e={e} cardClass={card} />
                  </li>
                ))}
              </ol>
            </Section>

            <Section id="projects" n={3} title="Projects">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <p className="text-slate-300">
                  Featured hardware and software builds—explore all of them in the interactive carousel.
                </p>
                <button
                  type="button"
                  onClick={() => navigateToRoute("/projects")}
                  className="cursor-pointer rounded-full bg-sky-400/20 px-4 py-2 text-sm font-bold text-sky-300 transition hover:bg-sky-400 hover:text-slate-950"
                >
                  Open Projects Carousel →
                </button>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                {projects.map((p) => (
                  <button
                    key={p.slug}
                    type="button"
                    onClick={() => navigateToRoute(`/projects/${p.slug}`)}
                    className={`${card} group cursor-pointer text-left transition hover:-translate-y-1 hover:border-sky-400`}
                  >
                    <div className="flex items-start justify-between">
                      <h3 className="text-xl font-bold text-slate-50">{p.title}</h3>
                      <span
                        aria-hidden
                        className="text-sky-400 transition group-hover:translate-x-0.5"
                      >
                        ↗
                      </span>
                    </div>
                    <p className="mt-2 text-slate-200">{p.shortText}</p>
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
                  </button>
                ))}
              </div>
            </Section>

            <Section id="hobbies" n={4} title="Hobbies">
              <p className="mb-6 text-slate-300">
                Look below on the interactive carousel to explore my cool hobbies, or click the button below to open the full corkboard with more details!
              </p>

              <HobbiesCarousel
                items={hobbies}
                onSelectHobby={(slug) => navigateToRoute(`/hobbies/${slug}`)}
                onOpenBoard={() => navigateToRoute("/hobbies")}
              />

              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => navigateToRoute("/hobbies")}
                  className="cursor-pointer rounded-full bg-sky-400/20 px-5 py-2.5 text-sm font-bold text-sky-300 transition hover:bg-sky-400 hover:text-slate-950"
                >
                  Open Hobbies Corkboard →
                </button>
              </div>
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
                  <h3 className="text-sm font-bold uppercase tracking-wider text-sky-400">
                    Skills
                  </h3>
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
                <div className="flex flex-wrap gap-3 md:col-span-2">
                  <a
                    href={me.softwareResumeUrl}
                    download
                    className="w-fit rounded-full bg-sky-400 px-6 py-3 font-semibold text-slate-950 transition hover:opacity-90"
                  >
                    Download Software Resume
                  </a>
                  <a
                    href={me.hardwareResumeUrl}
                    download
                    className="w-fit rounded-full bg-sky-400 px-6 py-3 font-semibold text-slate-950 transition hover:opacity-90"
                  >
                    Download Hardware Resume
                  </a>
                  <a
                    href={me.inbetweenResumeUrl}
                    download
                    className="w-fit rounded-full bg-sky-400 px-6 py-3 font-semibold text-slate-950 transition hover:opacity-90"
                  >
                    Download Somewhere-in-Between Resume
                  </a>
                </div>
              </div>
            </Section>
          </>
        )}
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