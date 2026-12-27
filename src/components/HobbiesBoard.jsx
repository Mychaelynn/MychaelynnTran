import { useEffect, useState } from "react";
import { hobbies } from "../data/portfolioData";

function HobbyPhoto({ src, alt, emoji }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div className="flex h-44 w-full flex-col items-center justify-center rounded-lg border border-dashed border-slate-500/50 bg-slate-900/90 text-slate-300">
        <span className="text-4xl">{emoji}</span>
        <span className="mt-1.5 text-xs font-medium text-slate-400">
          Add photo in public/images/hobbies/
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="h-56 w-full rounded-lg border border-slate-300/70 bg-slate-100 object-contain"
    />
  );
}

export default function HobbiesBoard({
  slug = null,
  onSelectHobby,
  onBackToBoard,
  onBackHome,
}) {
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(() => {
    setPhotoIndex(0);
  }, [slug]);

  const selectedHobby = slug
    ? hobbies.find((h) => h.slug === slug) || null
    : null;

  const handleOpenHobby = (nextSlug) => {
    setPhotoIndex(0);
    onSelectHobby?.(nextSlug);
  };

  const handleBackToBoard = () => {
    setPhotoIndex(0);
    onBackToBoard?.();
  };

  const photos = selectedHobby
    ? Array.isArray(selectedHobby.photos) && selectedHobby.photos.length > 0
      ? selectedHobby.photos
      : [
          {
            src: selectedHobby.image,
            caption: selectedHobby.photoCaption || selectedHobby.title,
          },
        ]
    : [];

  const safeIndex = photos.length > 0 ? photoIndex % photos.length : 0;
  const currentPhoto = photos[safeIndex] || {};
  const hasMultiple = photos.length > 1;

  const goPrev = () => {
    setPhotoIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const goNext = () => {
    setPhotoIndex((prev) => (prev + 1) % photos.length);
  };

  return (
    <section className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-sky-400">
            Super Cool Awesome Hobbies!
          </p>
          <h1 className="mt-1 text-4xl font-extrabold tracking-tight text-slate-50 sm:text-5xl">
            Hobbies &amp; Little Moments
          </h1>
          <p className="mt-2 max-w-2xl text-slate-300">
            Hover over a pinned sketch card to lift it, or click any hobby to open its photos and description.
          </p>
        </div>

        <button
          type="button"
          onClick={onBackHome}
          className="cursor-pointer rounded-full border border-white/15 bg-[#06102b]/85 px-4 py-2 text-sm font-semibold text-slate-200 backdrop-blur-sm transition hover:border-sky-400 hover:text-white"
        >
          ← Back to Home
        </button>
      </div>

      {/* Doodle Corkboard Frame */}
      <div className="corkboard-frame relative rounded-3xl p-5 sm:p-8">
        <span aria-hidden="true" className="doodle-sparkle doodle-top-left">✦</span>
        <span aria-hidden="true" className="doodle-sparkle doodle-top-right">〰</span>
        <span aria-hidden="true" className="doodle-sparkle doodle-bottom-left">✎</span>

        <div className="corkboard-surface relative rounded-2xl p-5 sm:p-8">
          {selectedHobby ? (
            <div className="sketch-modal mx-auto max-w-3xl rounded-2xl bg-[#fffdf7] p-6 text-slate-900 shadow-2xl sm:p-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b-2 border-dashed border-slate-300 pb-4">
                <button
                  type="button"
                  onClick={handleBackToBoard}
                  className="cursor-pointer rounded-full border-2 border-slate-800 bg-white px-4 py-1.5 text-sm font-bold text-slate-900 shadow-[2px_2px_0_#0f172a] transition hover:-translate-y-0.5 hover:bg-sky-50"
                >
                  ← Back to Board
                </button>

                <span className="rounded-full border border-slate-800/30 bg-sky-100 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-slate-900">
                  {selectedHobby.emoji} {selectedHobby.title}
                </span>
              </div>

              <div className="grid gap-6 md:grid-cols-[1.15fr_1fr] md:items-center">
                <div className="rounded-xl border-2 border-slate-800/80 bg-white p-3 shadow-[4px_4px_0_rgba(15,23,42,0.18)]">
                  <div className="relative">
                    <HobbyPhoto
                      src={currentPhoto.src}
                      alt={currentPhoto.caption || selectedHobby.title}
                      emoji={selectedHobby.emoji}
                    />

                    {hasMultiple && (
                      <>
                        <button
                          type="button"
                          onClick={goPrev}
                          aria-label="Previous photo"
                          className="absolute left-2 top-1/2 grid size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full border-2 border-slate-800 bg-white/95 text-xl font-bold text-slate-900 shadow-[2px_2px_0_#0f172a] transition hover:bg-sky-100"
                        >
                          ‹
                        </button>
                        <button
                          type="button"
                          onClick={goNext}
                          aria-label="Next photo"
                          className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full border-2 border-slate-800 bg-white/95 text-xl font-bold text-slate-900 shadow-[2px_2px_0_#0f172a] transition hover:bg-sky-100"
                        >
                          ›
                        </button>
                      </>
                    )}
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-3 px-1">
                    <p className="text-xs font-semibold italic text-slate-600">
                      {currentPhoto.caption}
                    </p>
                    {hasMultiple && (
                      <span className="shrink-0 text-xs font-bold text-slate-500">
                        {safeIndex + 1} / {photos.length}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                    {selectedHobby.emoji} {selectedHobby.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-700">
                    {selectedHobby.description}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {hobbies.map((hobby) => (
                <button
                  key={hobby.slug}
                  type="button"
                  onClick={() => handleOpenHobby(hobby.slug)}
                  style={{ "--card-tilt": hobby.tilt || "0deg" }}
                  className="cork-pin-card group relative cursor-pointer rounded-xl bg-[#fffdf7] p-3.5 text-left text-slate-900 transition duration-300 ease-out focus:outline-none"
                >
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: hobby.pinColor || "#f87171" }}
                    className="mx-auto -mt-6 mb-2 block size-4 rounded-full border-2 border-slate-900 shadow-[2px_2px_0_rgba(15,23,42,0.4)] transition-transform duration-300 group-hover:scale-125"
                  />

                  <HobbyPhoto
                    src={hobby.image}
                    alt={hobby.photoCaption || hobby.title}
                    emoji={hobby.emoji}
                  />

                  <div className="mt-3 px-1">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-lg font-extrabold text-slate-900">
                        {hobby.emoji} {hobby.title}
                      </h2>
                      <span className="rounded-full border border-dashed border-slate-400 px-2.5 py-0.5 text-xs font-bold text-slate-700 transition">
                        Open →
                      </span>
                    </div>

                    <p className="mt-1.5 text-sm leading-snug text-slate-700">
                      {hobby.shortText}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}