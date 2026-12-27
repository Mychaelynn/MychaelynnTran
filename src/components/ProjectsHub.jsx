import { useEffect, useState } from "react";
import { projects } from "../data/portfolioData";

export default function ProjectsHub({ onSelectProject, onBackHome }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const count = projects.length;

  const prev = () => setActiveIndex((i) => (i - 1 + count) % count);
  const next = () => setActiveIndex((i) => (i + 1) % count);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Shortest circular offset (-1, 0, +1, etc.)
  const getOffset = (idx) => {
    let diff = idx - activeIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  return (
    <section className="mx-auto max-w-5xl px-5 py-14 sm:py-20">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-sky-400">
            Selected Builds
          </p>
          <h1 className="mt-1 text-4xl font-extrabold tracking-tight text-slate-50 sm:text-5xl">
            Projects
          </h1>
          <p className="mt-2 max-w-xl text-slate-300">
            Browse the carousel and click any project card to explore its full build details.
          </p>
        </div>

        <button
          type="button"
          onClick={onBackHome}
          className="cursor-pointer rounded-full border border-white/15 bg-[#06102b]/80 px-4 py-2 text-sm font-semibold text-slate-200 backdrop-blur-sm transition hover:border-sky-400 hover:text-white"
        >
          ← Back to Home
        </button>
      </div>

      {/* Interactive Project Carousel */}
      <div className="relative mt-12 flex h-[390px] items-center justify-center overflow-hidden sm:h-[420px]">
        {projects.map((project, idx) => {
          const offset = getOffset(idx);
          const isCenter = offset === 0;
          const isVisible = Math.abs(offset) <= 1;

          return (
            <div
              key={project.slug}
              onClick={() =>
                isCenter ? onSelectProject(project.slug) : setActiveIndex(idx)
              }
              role="button"
              tabIndex={isVisible ? 0 : -1}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  isCenter ? onSelectProject(project.slug) : setActiveIndex(idx);
                }
              }}
              style={{
                transform: `translateX(${offset * 68}%) scale(${
                  isCenter ? 1 : 0.84
                }) rotateY(${offset * -14}deg)`,
                zIndex: isCenter ? 20 : 10 - Math.abs(offset),
                opacity: !isVisible ? 0 : isCenter ? 1 : 0.55,
                pointerEvents: isVisible ? "auto" : "none",
              }}
              className={`absolute w-[86%] max-w-md cursor-pointer rounded-3xl border p-7 backdrop-blur-md transition-all duration-500 ease-out sm:w-[440px] ${
                isCenter
                  ? "border-sky-400/75 bg-[#081538]/95 shadow-[0_20px_50px_rgba(14,165,233,0.25)]"
                  : "border-white/15 bg-[#06102b]/75 hover:border-white/35"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-sky-400/15 text-2xl">
                  {project.emoji}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                  {project.when}
                </span>
              </div>

              <h2 className="mt-5 text-2xl font-extrabold text-slate-50">
                {project.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-200 sm:text-base">
                {project.shortText}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-sky-400/20 px-3 py-1 text-xs font-semibold text-sky-200"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm font-bold text-sky-300">
                <span>{isCenter ? "View full project" : "Click to focus"}</span>
                <span>↗</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Carousel Controls & Dots */}
      <div className="mt-4 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous project"
          className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/15 bg-[#06102b]/85 text-lg font-bold text-slate-100 transition hover:border-sky-400 hover:text-sky-300"
        >
          ←
        </button>

        <div className="flex items-center gap-2.5">
          {projects.map((p, idx) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Select ${p.title}`}
              className={`h-2.5 cursor-pointer rounded-full transition-all ${
                idx === activeIndex
                  ? "w-8 bg-sky-400"
                  : "w-2.5 bg-white/25 hover:bg-white/50"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Next project"
          className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/15 bg-[#06102b]/85 text-lg font-bold text-slate-100 transition hover:border-sky-400 hover:text-sky-300"
        >
          →
        </button>
      </div>
    </section>
  );
}