import { me, sections } from "../data/portfolioData";

export default function Navbar({
  activeSection,
  currentRoute,
  onNavigateHomeSection,
  onNavigateProjects,
  onNavigateHobbies,
}) {
  const isProjectsRoute = currentRoute.startsWith("/projects");
  const isHobbiesRoute = currentRoute.startsWith("/hobbies");
  const isOnSubpage = isProjectsRoute || isHobbiesRoute;

  const handleNavClick = (s) => {
    if (s.id === "projects") {
      onNavigateProjects();
    } else if (s.id === "hobbies") {
      onNavigateHobbies();
    } else {
      onNavigateHomeSection(s.id);
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#050d24]/85 pt-[env(safe-area-inset-top)] backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center gap-4 px-5 py-3">
        <button
          type="button"
          onClick={() => onNavigateHomeSection("top")}
          className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-xl bg-sky-400 text-sm font-extrabold text-slate-950 transition hover:opacity-90"
        >
          {me.initials}
        </button>

        <nav
          aria-label="Sections"
          className="-mr-5 flex flex-1 justify-end gap-1 overflow-x-auto pr-5 text-sm font-semibold [scrollbar-width:none]"
        >
          {sections.map((s) => {
            const isActive =
              s.id === "projects"
                ? isProjectsRoute
                : s.id === "hobbies"
                  ? isHobbiesRoute
                  : !isOnSubpage && activeSection === s.id;

            return (
              <button
                key={s.id}
                type="button"
                onClick={() => handleNavClick(s)}
                aria-current={isActive ? "page" : undefined}
                className={`cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 transition ${
                  isActive
                    ? "bg-sky-400/20 text-sky-300"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}