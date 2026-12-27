import { useEffect, useState } from "react";
import { projects } from "../data/portfolioData";

function isVideoItem(item) {
  if (!item) return false;
  if (item.type === "video") return true;
  return /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(item.src || "");
}

function isPdfItem(item) {
  if (!item) return false;
  if (item.type === "pdf") return true;
  return /\.pdf(\?|#|$)/i.test(item.src || "");
}

function GalleryCarousel({ items }) {
  const [hiddenMap, setHiddenMap] = useState({});
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setHiddenMap({});
    setActiveIndex(0);
  }, [items]);

  const visibleItems = (items || []).filter((_, i) => !hiddenMap[i]);
  if (visibleItems.length === 0) return null;

  const safeIndex = activeIndex % visibleItems.length;
  const current = visibleItems[safeIndex];
  const originalIndex = items.indexOf(current);
  const isPdf = isPdfItem(current);
  const isVideo = !isPdf && isVideoItem(current);

  const hideCurrent = () =>
    setHiddenMap((prev) => ({ ...prev, [originalIndex]: true }));

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + visibleItems.length) % visibleItems.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % visibleItems.length);
  };

  return (
    <figure className="mt-8 overflow-hidden rounded-2xl border border-white/15 bg-[#050d24]/80">
      <div className="relative flex items-center justify-center bg-slate-950/60">
        {isPdf ? (
          <iframe
            key={current.src}
            src={`${current.src}#view=FitH`}
            title={current.caption || "Project PDF"}
            className="h-[32rem] w-full bg-slate-900"
          />
        ) : current.embedUrl ? (
          <div className="aspect-video w-full">
            <iframe
              src={current.embedUrl}
              title={current.caption || "Project video"}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : isVideo ? (
          <video
            key={current.src}
            src={current.src}
            poster={current.poster}
            controls
            playsInline
            preload="metadata"
            onError={hideCurrent}
            className="max-h-96 w-full bg-black object-contain"
          />
        ) : (
          current.src && (
            <img
              src={current.src}
              alt={current.caption}
              onError={hideCurrent}
              className="max-h-96 w-full object-contain"
            />
          )
        )}

        {visibleItems.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous media item"
              className="absolute left-3 top-1/2 z-10 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/20 bg-[#06102b]/85 text-lg font-bold text-slate-100 backdrop-blur-sm transition hover:border-sky-400 hover:text-sky-300"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next media item"
              className="absolute right-3 top-1/2 z-10 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/20 bg-[#06102b]/85 text-lg font-bold text-slate-100 backdrop-blur-sm transition hover:border-sky-400 hover:text-sky-300"
            >
              ›
            </button>
          </>
        )}
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3 text-xs text-slate-300">
        <div className="flex flex-wrap items-center gap-3">
          <span className="whitespace-pre-line">{current.caption}</span>
          {isPdf && current.src && (
            <a
              href={current.src}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 font-semibold text-sky-400 underline hover:text-sky-300"
            >
              Open PDF ↗
            </a>
          )}
        </div>

        {visibleItems.length > 1 && (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              {visibleItems.map((item, i) => (
                <button
                  key={`${item.src || item.embedUrl || "media"}-${i}`}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  aria-label={`View item ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    i === safeIndex
                      ? "w-5 bg-sky-400"
                      : "w-2 bg-white/30 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>
            <span className="font-semibold text-slate-400">
              {safeIndex + 1} / {visibleItems.length}
            </span>
          </div>
        )}
      </figcaption>
    </figure>
  );
}

export default function ProjectDetail({ slug, onBackToProjects, onSelectProject }) {
  const foundIndex = projects.findIndex((p) => p.slug === slug);
  const index = foundIndex >= 0 ? foundIndex : 0;
  const project = projects[index];
  const prevProject = projects[(index - 1 + projects.length) % projects.length];
  const nextProject = projects[(index + 1) % projects.length];

  const hasSections = Array.isArray(project.sections) && project.sections.length > 0;
  const [activeSectionId, setActiveSectionId] = useState(
    hasSections ? project.sections[0].id : null
  );

  useEffect(() => {
    setActiveSectionId(
      Array.isArray(project.sections) && project.sections.length > 0
        ? project.sections[0].id
        : null
    );
  }, [project.slug]);

  const activeSection = hasSections
    ? project.sections.find((s) => s.id === activeSectionId) || project.sections[0]
    : project;

  const slidesHref =
    project.slug === "hospital-delirium-memory-game"
      ? project.slidesUrl || project.deckUrl
      : null;

  return (
    <article className="mx-auto max-w-4xl px-5 py-12 sm:py-16">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToProjects}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#06102b]/80 px-4 py-2 text-sm font-semibold text-slate-200 backdrop-blur-sm transition hover:border-sky-400 hover:text-white"
        >
          ← All Projects
        </button>

        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Project {index + 1} of {projects.length}
        </span>
      </div>

      <div className="rounded-3xl border border-white/15 bg-[#06102b]/85 p-6 backdrop-blur-md sm:p-10">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="flex items-start gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-white/10 bg-sky-400/15 text-3xl sm:size-16">
              {project.emoji}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400">
                <span>{project.when}</span>
                {project.role && (
                  <>
                    <span className="text-slate-500">•</span>
                    <span className="text-slate-300">{project.role}</span>
                  </>
                )}
              </div>
              <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
                {project.title}
              </h1>
              {project.status && (
                <p className="mt-1 text-sm font-medium text-sky-300/90">
                  {project.status}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-sky-400/50 bg-sky-400/15 px-5 py-2.5 text-sm font-bold text-sky-200 transition hover:bg-sky-400/25"
              >
                Live Demo ↗
              </a>
            )}
            {!hasSections && project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-sky-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:opacity-90"
              >
                View on GitHub ↗
              </a>
            )}
            {project.substackUrl && (
              <a
                href={project.substackUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-orange-400/50 bg-orange-400/15 px-5 py-2.5 text-sm font-bold text-orange-200 transition hover:bg-orange-400/25"
              >
                Read Process on Substack ↗
              </a>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-sky-400/20 px-3.5 py-1 text-xs font-semibold text-sky-200"
            >
              {tag}
            </span>
          ))}
        </div>

        {project.specs && (
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {project.specs.map((spec) => (
              <div
                key={spec.label}
                className="rounded-2xl border border-white/10 bg-[#050d24]/70 px-4 py-3"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-sky-400">
                  {spec.label}
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-100">
                  {spec.value}
                </p>
              </div>
            ))}
          </div>
        )}

        {hasSections && (
          <div className="mt-8 border-t border-white/10 pt-8">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
              Choose a Section
            </p>
            <div className="grid gap-3 md:grid-cols-3">
              {project.sections.map((section) => {
                const isActive = section.id === activeSection.id;
                const badgeClass = section.github
                  ? "bg-emerald-400/15 text-emerald-300"
                  : section.externalUrl
                  ? "bg-sky-400/15 text-sky-200"
                  : "bg-amber-400/15 text-amber-200";

                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => setActiveSectionId(section.id)}
                    aria-pressed={isActive}
                    className={`cursor-pointer rounded-2xl border p-4 text-left transition ${
                      isActive
                        ? "border-sky-400 bg-sky-400/15 shadow-[0_0_0_1px_rgba(56,189,248,0.35)]"
                        : "border-white/10 bg-[#050d24]/60 hover:border-sky-400/50 hover:bg-[#081538]/70"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`text-base font-extrabold ${
                          isActive ? "text-sky-300" : "text-slate-100"
                        }`}
                      >
                        {section.label}
                      </span>
                      {section.badge && (
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${badgeClass}`}
                        >
                          {section.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {section.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>

            {activeSection.github ? (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3">
                <p className="text-xs text-emerald-100">
                  {activeSection.githubNote ||
                    "Full starter code & worked solution for this practice test are available on GitHub."}
                </p>
                <a
                  href={activeSection.github}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 rounded-full bg-sky-400 px-4 py-1.5 text-xs font-bold text-slate-950 transition hover:opacity-90"
                >
                  {activeSection.githubLabel || "View on GitHub ↗"}
                </a>
              </div>
            ) : activeSection.externalUrl ? (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sky-400/30 bg-sky-400/10 px-4 py-3">
                <p className="text-xs text-sky-100">
                  {activeSection.externalNote ||
                    "Research papers, rankings, and LaTeX materials are linked below."}
                </p>
                <a
                  href={activeSection.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 rounded-full border border-sky-400/60 bg-sky-400/20 px-4 py-1.5 text-xs font-bold text-sky-200 transition hover:bg-sky-400/30"
                >
                  {activeSection.externalLabel || "Open Drive ↗"}
                </a>
              </div>
            ) : activeSection.codeNote ? (
              <p className="mt-4 rounded-2xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-xs text-amber-200">
                {activeSection.codeNote}
              </p>
            ) : null}
          </div>
        )}

        <div className="mt-8 grid gap-6 border-t border-white/10 pt-8 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#050d24]/60 p-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-sky-400">
              Overview
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
              {activeSection.overview}
            </p>
          </div>

          {activeSection.problem && (
            <div className="rounded-2xl border border-white/10 bg-[#050d24]/60 p-5">
              <h2 className="text-sm font-bold uppercase tracking-wider text-sky-400">
                The Problem &amp; Goal
              </h2>
              <div className="mt-2.5 whitespace-pre-line text-sm leading-relaxed text-slate-200">
                {activeSection.problem}
              </div>
            </div>
          )}
        </div>

        <GalleryCarousel
          key={`${project.slug}-${activeSection.id || "main"}`}
          items={activeSection.gallery}
        />

        {slidesHref && (
          <div className="mt-4 flex flex-wrap items-center justify-start">
            <a
              href={slidesHref}
              download={slidesHref.startsWith("/") ? "198Final.pptx" : undefined}
              target={slidesHref.startsWith("/") ? undefined : "_blank"}
              rel={slidesHref.startsWith("/") ? undefined : "noreferrer"}
              className="inline-flex items-center gap-2 rounded-full border border-orange-400/50 bg-orange-400/15 px-5 py-2.5 text-sm font-bold text-orange-200 transition hover:bg-orange-400/25"
            >
              <span>{project.slidesLabel || "Download Full PowerPoint Here"}</span>
              <span
                aria-hidden="true"
                className="grid size-5 place-items-center rounded-sm bg-sky-500 text-xs font-extrabold text-white"
              >
                ↗
              </span>
            </a>
          </div>
        )}

        {activeSection.architecture && (
          <div className="mt-8 border-t border-white/10 pt-8">
            <h2 className="text-sm font-bold uppercase tracking-wider text-sky-400">
              System Architecture
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {activeSection.architecture.map((block) => (
                <div
                  key={block.stage}
                  className="rounded-2xl border border-sky-400/20 bg-[#081538]/70 p-4"
                >
                  <h3 className="text-sm font-extrabold text-sky-300">
                    {block.stage}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    {block.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSection.highlights && (
          <div className="mt-8 border-t border-white/10 pt-8">
            <h2 className="text-sm font-bold uppercase tracking-wider text-sky-400">
              Key Engineering Highlights
            </h2>
            <ul className="mt-3 list-disc space-y-2.5 pl-5 text-slate-200">
              {activeSection.highlights.map((item, idx) => {
                if (typeof item === "string") {
                  return <li key={idx}>{item}</li>;
                }

                return (
                  <li key={idx}>
                    {item.prefix}
                    {item.linkUrl ? (
                      <a
                        href={item.linkUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-sky-300 underline decoration-sky-400/60 underline-offset-2 hover:text-sky-200"
                      >
                        {item.linkLabel}
                      </a>
                    ) : (
                      item.linkLabel
                    )}
                    {item.suffix}
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {activeSection.challenges && (
          <div className="mt-8 border-t border-white/10 pt-8">
            <h2 className="text-sm font-bold uppercase tracking-wider text-sky-400">
              Challenges &amp; How I Solved Them
            </h2>
            <div className="mt-4 space-y-3">
              {activeSection.challenges.map((c) => (
                <div
                  key={c.issue}
                  className="rounded-2xl border border-white/10 bg-[#050d24]/75 p-4"
                >
                  <p className="text-sm font-bold text-slate-100">
                    Challenge:{" "}
                    <span className="font-normal text-slate-300">{c.issue}</span>
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-sky-300">
                    Solution:{" "}
                    <span className="font-normal text-slate-200">{c.fix}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-10 grid grid-cols-1 gap-3 border-t border-white/10 pt-6 sm:grid-cols-2 sm:items-center sm:gap-6">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject.slug)}
            title={prevProject.title}
            className="min-w-0 cursor-pointer text-left text-sm font-semibold text-slate-300 transition hover:text-sky-300"
          >
            <span className="block truncate">← Prev: {prevProject.title}</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject.slug)}
            title={nextProject.title}
            className="min-w-0 cursor-pointer text-left text-sm font-bold text-sky-400 transition hover:text-sky-300 sm:text-right"
          >
            <span className="block truncate">Next: {nextProject.title} →</span>
          </button>
        </div>
      </div>
    </article>
  );
}