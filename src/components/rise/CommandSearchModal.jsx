import React, { useState, useEffect, useRef } from "react";
import {
  Search,
  X,
  ArrowUpRight,
  Calendar,
  Award,
  Layers,
  GraduationCap,
  CheckCircle2,
} from "lucide-react";
import {
  SIX_THEMES,
  FACULTIES,
  PLATFORM_TOOLS,
  WAYS_TO_ENGAGE,
  RISE_LINKS,
} from "@/data/riseData";

export default function CommandSearchModal({ isOpen, onClose, onNavigateExternal }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) onClose();
      } else if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const allItems = [
    ...SIX_THEMES.map((t) => ({
      category: "Themes & Badges",
      title: `${t.title} Theme Courses`,
      subtitle: t.description,
      url: t.courseUrl,
      icon: Layers,
    })),
    ...SIX_THEMES.map((t) => ({
      category: "Theme Events",
      title: `${t.title} Events`,
      subtitle: `Upcoming live workshops and talks in ${t.title}`,
      url: t.eventsUrl,
      icon: Calendar,
    })),
    ...FACULTIES.map((f) => ({
      category: "Find Your Faculty",
      title: `${f.name} Hub`,
      subtitle: f.description,
      url: f.tagUrl,
      icon: GraduationCap,
    })),
    ...FACULTIES.map((f) => ({
      category: "Faculty Training & Support",
      title: `${f.name} — Training & Support`,
      subtitle: `Dedicated faculty development resources for ${f.name}`,
      url: f.trainingUrl,
      icon: GraduationCap,
    })),
    ...PLATFORM_TOOLS.map((p) => ({
      category: "Your Rise Platform",
      title: p.title,
      subtitle: p.description,
      url: p.url,
      icon: Award,
    })),
    ...WAYS_TO_ENGAGE.map((w) => ({
      category: "Navigating Rise",
      title: w.title,
      subtitle: w.description,
      url: w.url,
      icon: CheckCircle2,
    })),
    {
      category: "Core Pages",
      title: "About Rise",
      subtitle: "What is Rise, Experiential Learning, Rise Points and Badges",
      url: RISE_LINKS.aboutRise,
      icon: Award,
    },
    {
      category: "Core Pages",
      title: "Connect with Rise",
      subtitle: "Get in touch with the Rise team at Manchester Met",
      url: RISE_LINKS.connect,
      icon: Award,
    },
    {
      category: "Core Pages",
      title: "Careers & Development Resources",
      subtitle: "Careers category and development packs on Rise",
      url: RISE_LINKS.careers,
      icon: GraduationCap,
    },
  ];

  const trimmed = query.trim().toLowerCase();
  const filtered = trimmed
    ? allItems.filter(
        (item) =>
          item.title.toLowerCase().includes(trimmed) ||
          item.subtitle.toLowerCase().includes(trimmed) ||
          item.category.toLowerCase().includes(trimmed)
      )
    : allItems.slice(0, 10);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 backdrop-blur-sm p-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-labelledby="command-search-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 bg-slate-50/70">
          <Search className="w-5 h-5 text-[#00A3E0] shrink-0" aria-hidden="true" />
          <label htmlFor="rise-quick-search" id="command-search-title" className="sr-only">
            Search RISE themes, faculties, events, and tools
          </label>
          <input
            id="rise-quick-search"
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search themes, faculties, Self-Claim Points, Portfolio, events..."
            className="w-full bg-transparent text-base text-[#1A1C1E] placeholder:text-slate-500 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-xs font-medium text-slate-600 hover:text-slate-900 px-2 py-1 rounded"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick search"
            className="p-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-200/70"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-slate-100">
          {filtered.length === 0 ? (
            <div className="py-12 px-6 text-center">
              <p className="text-base font-semibold text-slate-900">
                No matching RISE destinations found for "{query}"
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Try searching for a theme (e.g. Digital, Sustainability), your faculty, or Self-Claim Points.
              </p>
              <a
                href={RISE_LINKS.allCategories}
                onClick={() => onNavigateExternal("All Categories", RISE_LINKS.allCategories)}
                className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#003B5C] text-white text-sm font-semibold hover:bg-[#002840]"
              >
                Browse All Categories on rise.mmu.ac.uk
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              return (
                <a
                  key={`${item.title}-${idx}`}
                  href={item.url}
                  onClick={() => {
                    onNavigateExternal(item.title, item.url);
                    onClose();
                  }}
                  className="flex items-start justify-between gap-4 px-5 py-3.5 hover:bg-sky-50/70 transition-colors group"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="mt-0.5 p-2 rounded-lg bg-slate-100 text-[#003B5C] group-hover:bg-[#00A3E0] group-hover:text-white transition-colors">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#0369A1]">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-base font-bold text-[#1A1C1E] group-hover:text-[#003B5C] truncate">
                        {item.title}
                      </p>
                      <p className="text-sm text-slate-600 line-clamp-1">{item.subtitle}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#003B5C] shrink-0 mt-2 group-hover:translate-x-0.5 transition-transform">
                    Open
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </a>
              );
            })
          )}
        </div>

        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <span>
            Replacing the 40+ link menu with instant search — every item opens the verified{" "}
            <strong className="text-slate-900">rise.mmu.ac.uk</strong> page.
          </span>
          <span className="font-mono text-[11px] bg-white px-2 py-0.5 rounded border border-slate-200">
            ESC to close
          </span>
        </div>
      </div>
    </div>
  );
}