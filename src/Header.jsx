import { useEffect, useState } from "react";
import { Search, Sun, Moon, Menu, X } from "lucide-react";

// same anchors we'll be building out over the next few days -
// foods/calculator/compare/alternatives/plate/tips/faq don't exist yet,
// so clicking them just does nothing for now. that's fine.
const NAV_LINKS = [
  ["about", "About"],
  ["foods", "Foods"],
  ["calculator", "Calculator"],
  ["compare", "Compare"],
  ["alternatives", "Swaps"],
  ["plate", "My Plate"],
  ["tips", "Tips"],
  ["faq", "FAQ"],
];

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);

  // toggling a class on <html> instead of context/props - tailwind's
  // darkMode: "class" reads off this directly, no extra wiring needed
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
        <a
          href="#top"
          className="flex items-center gap-2"
          onClick={(e) =>{
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <span className="text-2xl">🍲</span>
          <span className="font-display text-lg font-semibold">Comfort Food Companion</span>
        </a>

        <nav className="hidden gap-1 md:flex" aria-label="Primary">
          {NAV_LINKS.map(([id, label]) => (
            <button
              key={id}
              onClick={() => scrollToId(id)}
              className="rounded-full px-3 py-2 text-sm text-inkSoft transition hover:bg-creamDeep hover:text-ink"
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* not hooked up to anything yet - the food list lands day 2,
              this is just here so the header layout doesn't shift later */}
          <div className="hidden items-center gap-2 rounded-full border border-line bg-card px-3 py-1.5 text-inkSoft md:flex">
            <Search size={15} />
            <input
              type="search"
              placeholder="Search a food…"
              disabled
              className="w-32 bg-transparent text-sm text-ink outline-none placeholder:text-inkSoft/70"
              aria-label="Search foods (coming soon)"
            />
          </div>

          <button
            onClick={()=> setDark((d) => !d)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-card hover:bg-creamDeep"
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-card md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="flex flex-col border-t border-line px-4 pb-4 md:hidden">
          {NAV_LINKS.map(([id, label]) => (
            <button
              key={id}
              onClick={() => {
                scrollToId(id);
                setMenuOpen(false);
              }}
              className="rounded-lg px-3 py-3 text-left text-[15px] hover:bg-creamDeep"
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
