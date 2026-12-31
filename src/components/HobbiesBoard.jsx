import { useEffect, useRef, useState } from "react";
import { hobbies } from "../data/portfolioData";

const SPOTIFY_PROXY_URL = "https://mychaelynn-tran.vercel.app/api/last-played";

export function SpinningSpotifyCD({ variant = "board", onOpenTrack }) {
  const [track, setTrack] = useState({
    title: "Loading...",
    artist: "Spotify",
    albumArt: "",
    url: "https://open.spotify.com/",
    isPlaying: false,
  });

  useEffect(() => {
    async function fetchLastPlayed() {
      try {
        const res = await fetch(`${SPOTIFY_PROXY_URL}?t=${Date.now()}`, {
          cache: "no-store",
        });
        if (!res.ok) return;
        const latest = await res.json();

        setTrack({
          title: latest.title || "Unknown Track",
          artist: latest.artist || "Unknown Artist",
          albumArt: latest.albumArt || "",
          url: latest.url || "https://open.spotify.com/",
          isPlaying: Boolean(latest.isPlaying),
        });
      } catch (err) {
        console.error("Failed to fetch recent track:", err);
      }
    }

    fetchLastPlayed();
    const interval = setInterval(fetchLastPlayed, 10000);
    return () => clearInterval(interval);
  }, []);

  if (variant === "carousel-tile") {
    return (
      <div className="flex h-full w-full flex-col justify-between rounded-2xl border border-emerald-400/40 bg-slate-950/95 p-4 text-white shadow-2xl">
        <style>{`
          @keyframes cdSpin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}</style>

        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold tracking-wide text-emerald-300 uppercase">
            {track.isPlaying ? "Now Playing" : "Last Played"}
          </span>
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
        </div>

        <p className="mt-1 text-xs font-semibold text-slate-300">
          What is Mychaelynn listening to? 🎧
        </p>

        <div className="my-2 flex flex-1 items-center justify-center">
          <div className="relative flex h-28 w-28 items-center justify-center">
            <div
              className="relative h-full w-full overflow-hidden rounded-full border-[3px] border-slate-300 bg-slate-900 shadow-xl"
              style={{ animation: "cdSpin 7s linear infinite" }}
            >
              {track.albumArt ? (
                <img
                  src={track.albumArt}
                  alt={`${track.title} album cover CD`}
                  className="h-full w-full scale-105 object-cover"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-tr from-sky-500 via-indigo-500 to-pink-500" />
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full opacity-40"
                style={{
                  background:
                    "repeating-radial-gradient(circle at center, transparent 0px, transparent 5px, rgba(255,255,255,0.18) 6px, rgba(0,0,0,0.25) 7px)",
                }}
              />
            </div>
            <div className="pointer-events-none absolute flex h-6 w-6 items-center justify-center rounded-full border-2 border-slate-300 bg-white">
              <div className="h-2 w-2 rounded-full bg-slate-900" />
            </div>
          </div>
        </div>

        <div className="min-w-0">
          <h3 className="truncate text-sm font-extrabold text-white">
            {track.title}
          </h3>
          <p className="truncate text-xs text-slate-300">{track.artist}</p>
          <a
            href={track.url}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => {
              e.stopPropagation();
              onOpenTrack?.(track.url);
            }}
            className="mt-2 inline-flex items-center rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300 hover:bg-emerald-500/30"
          >
            Open on Spotify →
          </a>
        </div>
      </div>
    );
  }

  return (
    <a
      href={track.url}
      target="_blank"
      rel="noreferrer"
      className="group relative flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-md transition hover:-translate-y-1 hover:shadow-xl md:col-span-2"
    >
      <style>{`
        @keyframes cdSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

      <span className="absolute -top-2.5 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-emerald-500 shadow ring-2 ring-white" />

      <div className="border-b border-slate-100 pb-3 text-center sm:text-left">
        <p className="text-sm font-extrabold tracking-tight text-slate-800">
          What is Mychaelynn listening to? 🎧
        </p>
      </div>

      <div className="flex flex-col items-center gap-6 sm:flex-row">
        <div className="relative flex h-36 w-36 shrink-0 items-center justify-center">
          <div
            className="relative h-full w-full overflow-hidden rounded-full border-[3px] border-slate-300 bg-slate-900 shadow-xl ring-1 ring-black/15"
            style={{ animation: "cdSpin 7s linear infinite" }}
          >
            {track.albumArt ? (
              <img
                src={track.albumArt}
                alt={`${track.title} album cover CD`}
                className="h-full w-full scale-105 object-cover"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-tr from-sky-500 via-indigo-500 to-pink-500" />
            )}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full opacity-45"
              style={{
                background:
                  "repeating-radial-gradient(circle at center, transparent 0px, transparent 5px, rgba(255,255,255,0.16) 6px, rgba(0,0,0,0.22) 7px)",
              }}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full opacity-35 mix-blend-screen"
              style={{
                background:
                  "conic-gradient(from 40deg, transparent 0deg, rgba(255,255,255,0.55) 45deg, rgba(125,211,252,0.35) 95deg, transparent 160deg, rgba(244,114,182,0.3) 240deg, transparent 360deg)",
              }}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[33%] rounded-full border border-white/40 bg-slate-950/35 backdrop-blur-[1px]"
            />
          </div>

          <div className="pointer-events-none absolute flex h-8 w-8 items-center justify-center rounded-full border-2 border-slate-300 bg-white shadow-inner">
            <div className="h-2.5 w-2.5 rounded-full bg-slate-900" />
          </div>
        </div>

        <div className="flex min-w-0 flex-col text-center sm:text-left">
          <span className="inline-flex items-center justify-center gap-2 text-xs font-bold tracking-wider text-emerald-600 uppercase sm:justify-start">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            {track.isPlaying ? "Now Playing" : "Last Played on Spotify"}
          </span>

          <h3 className="mt-1.5 truncate text-2xl font-extrabold text-slate-900 transition group-hover:text-sky-600">
            {track.title}
          </h3>
          <p className="truncate text-base font-medium text-slate-600">
            {track.artist}
          </p>

          <span className="mx-auto mt-3 inline-flex w-fit items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 transition group-hover:border-emerald-200 group-hover:bg-emerald-50 group-hover:text-emerald-700 sm:mx-0">
            Open track →
          </span>
        </div>
      </div>
    </a>
  );
}

export function HobbiesCarousel({ onSelectHobby, onOpenBoard }) {
  const [angle, setAngle] = useState(0);
  const [paused, setPaused] = useState(false);
  const dragRef = useRef({ active: false, startX: 0, lastAngle: 0 });
  const speedRef = useRef(0.22);

  // Include hobbies + 1 Spotify CD tile inside the ring
  const items = [
    ...hobbies.map((hobby) => ({ type: "hobby", hobby })),
    { type: "spotify", slug: "spotify-cd" },
  ];
  const step = 360 / items.length;
  const radius = 340;

  useEffect(() => {
    let rafId;
    const tick = () => {
      if (!dragRef.current.active && !paused) {
        setAngle((prev) => (prev + speedRef.current) % 360);
        if (speedRef.current > 0.22) {
          speedRef.current = Math.max(0.22, speedRef.current * 0.96);
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paused]);

  const handlePointerDown = (e) => {
    dragRef.current = { active: true, startX: e.clientX, lastAngle: angle };
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const delta = (e.clientX - dragRef.current.startX) * 0.35;
    setAngle(dragRef.current.lastAngle + delta);
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div className="flex flex-col items-center">
      <p className="mb-6 text-center text-sm text-slate-300">
        Swipe or drag to spin, click to boost, hover to pause, or double-click any hobby to open its page!
      </p>

      <div
        className="relative flex h-80 w-full cursor-grab items-center justify-center overflow-hidden select-none active:cursor-grabbing"
        style={{ perspective: "1100px" }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={() => {
          dragRef.current.active = false;
          setPaused(false);
        }}
        onPointerEnter={() => setPaused(true)}
        onClick={() => {
          speedRef.current = 2.4;
        }}
      >
        <div
          className="relative h-64 w-72"
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateY(${angle}deg)`,
          }}
        >
          {items.map((item, idx) => {
            const itemAngle = idx * step;
            return (
              <div
                key={item.type === "hobby" ? item.hobby.slug : item.slug}
                onDoubleClick={(e) => {
                  e.stopPropagation();
                  if (item.type === "hobby") {
                    onSelectHobby?.(item.hobby.slug);
                  } else {
                    onOpenBoard?.();
                  }
                }}
                className="absolute inset-0"
                style={{
                  transform: `rotateY(${itemAngle}deg) translateZ(${radius}px)`,
                  backfaceVisibility: "hidden",
                }}
              >
                {item.type === "spotify" ? (
                  <SpinningSpotifyCD variant="carousel-tile" />
                ) : (
                  <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/20 bg-slate-900 shadow-2xl">
                    {item.hobby.image && (
                      <img
                        src={item.hobby.image}
                        alt={item.hobby.title}
                        className="h-full w-full object-cover"
                        draggable={false}
                      />
                    )}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 text-left text-white">
                      <h3 className="text-base font-extrabold">
                        {item.hobby.emoji} {item.hobby.title}
                      </h3>
                      <p className="line-clamp-2 text-xs text-slate-200">
                        {item.hobby.shortText || item.hobby.description}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={onOpenBoard}
        className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full bg-sky-500 px-6 py-2.5 text-sm font-bold text-slate-950 shadow-lg transition hover:bg-sky-400"
      >
        Open Hobbies Corkboard →
      </button>
    </div>
  );
}

export default function HobbiesBoard({
  slug,
  onSelectHobby,
  onBackToBoard,
  onBackHome,
}) {
  const selectedHobby = slug ? hobbies.find((h) => h.slug === slug) : null;

  if (selectedHobby) {
    return (
      <section className="mx-auto max-w-5xl px-5 py-16 text-slate-100">
        <button
          type="button"
          onClick={onBackToBoard}
          className="mb-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur transition hover:bg-white/20"
        >
          ← Back to Hobbies Board
        </button>

        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          {selectedHobby.emoji} {selectedHobby.title}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">
          {selectedHobby.description}
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(selectedHobby.photos || []).map((photo, idx) => (
            <figure
              key={`${selectedHobby.slug}-${idx}`}
              className="overflow-hidden rounded-2xl border border-white/15 bg-white p-3 text-slate-900 shadow-lg"
            >
              <div className="h-64 w-full overflow-hidden rounded-xl bg-slate-100">
                <img
                  src={photo.src}
                  alt={photo.caption || selectedHobby.title}
                  className="h-full w-full object-cover object-center"
                />
              </div>
              {photo.caption && (
                <figcaption className="mt-2.5 text-xs font-medium leading-relaxed text-slate-700">
                  {photo.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-5 py-16 text-slate-100">
      <button
        type="button"
        onClick={onBackHome}
        className="mb-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur transition hover:bg-white/20"
      >
        ← Back to Home
      </button>

      <div className="mb-8">
        <p className="text-sm font-bold text-sky-400">04</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Hobbies Corkboard
        </h1>
        <p className="mt-3 max-w-2xl text-slate-300">
          Click any pinned card to open its full photo gallery, or check out what I’ve been listening to on Spotify.
        </p>
      </div>

      <div className="rounded-3xl border-8 border-amber-900/70 bg-amber-800/40 p-6 shadow-2xl">
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {hobbies.map((hobby) => (
            <button
              key={hobby.slug}
              type="button"
              onClick={() => onSelectHobby?.(hobby.slug)}
              className="group relative cursor-pointer rounded-2xl border border-slate-200 bg-white p-4 text-left text-slate-900 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
              style={{ transform: hobby.tilt ? `rotate(${hobby.tilt})` : undefined }}
            >
              <span
                className="absolute -top-2.5 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full shadow ring-2 ring-white"
                style={{ backgroundColor: hobby.pinColor || "#8b5cf6" }}
              />
              {hobby.image && (
                <div className="mb-3 h-44 w-full overflow-hidden rounded-xl bg-slate-100">
                  <img
                    src={hobby.image}
                    alt={hobby.title}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              )}
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-extrabold text-slate-900">
                  {hobby.emoji} {hobby.title}
                </h3>
                <span className="shrink-0 rounded-full border border-slate-200 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 group-hover:bg-slate-100">
                  Open →
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {hobby.shortText || hobby.description}
              </p>
            </button>
          ))}

          {/* Spinning Spotify CD filling the empty 2-column spot */}
          <SpinningSpotifyCD variant="board" />
        </div>
      </div>
    </section>
  );
}