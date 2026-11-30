import React, { useState } from "react";
import { ArrowUpRight, Calendar, BookOpen, Compass, Filter } from "lucide-react";
import { SIX_THEMES, RISE_LINKS } from "@/data/riseData";

export default function SpectrumThemesGrid({ onNavigateExternal }) {
  const [selectedSkillFilter, setSelectedSkillFilter] = useState("ALL");

  const filterOptions = [
    { label: "All 6 Themes", value: "ALL" },
    { label: "Digital & Tech", value: "digital" },
    { label: "Sustainability & Community", value: "impact" },
    { label: "Enterprise & Leadership", value: "leadership" },
    { label: "Global & Personal Growth", value: "growth" },
  ];

  const displayedThemes = SIX_THEMES.filter((theme) => {
    if (selectedSkillFilter === "ALL") return true;
    if (selectedSkillFilter === "digital") return theme.id === "digital";
    if (selectedSkillFilter === "impact")
      return theme.id === "sustainability" || theme.id === "community";
    if (selectedSkillFilter === "leadership") return theme.id === "enterprise";
    if (selectedSkillFilter === "growth")
      return theme.id === "internationalisation" || theme.id === "self-effectiveness";
    return true;
  });

  return (
    <section
      id="themes"
      aria-labelledby="themes-heading"
      className="pt-10 lg:pt-12 pb-20 lg:pb-28 bg-[#F8FAFC] border-b border-slate-200"
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-5 space-y-12">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#003B5C]">
              <span className="w-8 h-1 bg-[#00A3E0] rounded-full" aria-hidden="true" />
              <span>The Spectrum Grid · 6 Core Themes</span>
            </div>
            <h2
              id="themes-heading"
              className="font-heading font-bold text-3xl sm:text-4xl text-[#1A1C1E] tracking-tight"
            >
              Choose a Theme to Start Earning Points
            </h2>
            <p className="text-lg text-slate-700">
              Every RISE activity is organised into six core themes. Pick any theme below to browse
              its self-study courses, live events, or upcoming calendar on{" "}
              <strong>rise.mmu.ac.uk</strong>.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={RISE_LINKS.allCategories}
              onClick={() => onNavigateExternal("All Categories", RISE_LINKS.allCategories)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-300 hover:border-[#003B5C] text-sm font-bold text-[#1A1C1E] shadow-2xs transition-colors"
            >
              <Compass className="w-4 h-4 text-[#00A3E0]" aria-hidden="true" />
              <span>View All Categories</span>
              <ArrowUpRight className="w-4 h-4 text-slate-500" />
            </a>
          </div>
        </div>

        {/* Accessible Filter Bar */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter themes by area of interest"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 mr-2">
            <Filter className="w-3.5 h-3.5 text-[#00A3E0]" aria-hidden="true" />
            Filter by Interest:
          </span>
          {filterOptions.map((opt) => {
            const active = selectedSkillFilter === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setSelectedSkillFilter(opt.value)}
                aria-pressed={active}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  active
                    ? "bg-[#003B5C] text-white shadow-xs"
                    : "bg-white text-slate-700 border border-slate-300 hover:border-[#003B5C]"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* 2x3 Spectrum Grid of Feature Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {displayedThemes.map((theme) => (
            <article
              key={theme.id}
              className="group bg-white rounded-2xl border border-slate-200 hover:border-slate-400 shadow-xs hover:shadow-lg transition-all overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Chromatic Top Bar (Color + Text label inside card for color independence) */}
                <div className={`h-2 w-full ${theme.topStripe}`} aria-hidden="true" />

                <div className="p-6 sm:p-7 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold ${theme.badgeBg} ${theme.badgeText}`}
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: theme.colorHex }}
                        aria-hidden="true"
                      />
                      Theme · Category #{theme.categoryId}
                    </span>
                    <span className="font-mono text-xs font-semibold text-slate-500">
                      {theme.code}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-2xl text-[#1A1C1E] group-hover:text-[#003B5C] transition-colors">
                    {theme.title}
                  </h3>

                  <p className="text-base text-slate-700 leading-relaxed">{theme.description}</p>

                  {/* Skills chips */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {theme.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-semibold"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer with Primary Course Link + Events Subcategory Link */}
              <div className="px-6 sm:px-7 pb-6 pt-4 bg-slate-50/70 border-t border-slate-100 space-y-2.5">
                <a
                  href={theme.courseUrl}
                  onClick={() => onNavigateExternal(`${theme.title} Courses`, theme.courseUrl)}
                  className="w-full inline-flex items-center justify-between px-4 py-3 rounded-xl bg-[#003B5C] hover:bg-[#002840] text-white text-sm font-bold transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#00B4FF]" aria-hidden="true" />
                    Explore {theme.title} Activities
                  </span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={theme.eventsUrl}
                    onClick={() => onNavigateExternal(`${theme.title} Events`, theme.eventsUrl)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-slate-300 hover:border-[#003B5C] text-xs font-bold text-[#1A1C1E] transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#00A3E0]" aria-hidden="true" />
                    <span>{theme.title} Events</span>
                  </a>
                  <a
                    href={theme.calendarUrl}
                    onClick={() =>
                      onNavigateExternal(`${theme.title} Upcoming Calendar`, theme.calendarUrl)
                    }
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-slate-300 hover:border-[#003B5C] text-xs font-bold text-[#1A1C1E] transition-colors"
                  >
                    <span>Upcoming Calendar</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}