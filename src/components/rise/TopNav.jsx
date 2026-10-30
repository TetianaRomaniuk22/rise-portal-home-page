import React, { useState } from "react";
import {
  Search,
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  LogIn,
  GraduationCap,
  Compass,
} from "lucide-react";
import { RISE_LINKS, SIX_THEMES, FACULTIES, WAYS_TO_ENGAGE } from "@/data/riseData";
import { RiseWordmark, EStripeBar } from "./RiseWordmark";

const FACULTY_DISPLAY_NAMES = {
  "arts-humanities": "Arts & Humanities",
  "business-law": "Business & Law",
  "health-education": "Health & Education",
  "science-engineering": "Science & Engineering",
};

const MY_RISE_ITEMS = [
  {
    label: "Portfolio",
    subtitle: "View your badges & earned points",
    url: RISE_LINKS.yourPortfolio,
  },
  {
    label: "Points Claim",
    subtitle: "Log independent activities & hours",
    url: RISE_LINKS.selfClaimPoints,
  },
  {
    label: "Future Me Plan",
    subtitle: "Personal development pathway",
    url: RISE_LINKS.futureMePlan,
  },
  {
    label: "Credit Tracker",
    subtitle: "300pt co-curricular transcript credit",
    url: RISE_LINKS.coCurricularCredit,
  },
];

export default function TopNav({ onOpenSearch, onNavigateExternal, activeSection }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#E5E7EB] shadow-2xs">
      <EStripeBar />

      {/* Main White Navbar */}
      <nav
        aria-label="Primary RISE Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4"
      >
        {/* Left: MMU Logo + RISE Logo + Navigation Links */}
        <div className="flex items-center gap-6 xl:gap-8">
          <a
            href="#top"
            className="flex items-center gap-3 rounded-lg py-1 pr-2 shrink-0"
            aria-label="RISE at Manchester Metropolitan University — Back to top"
          >
            <img
              src={RISE_LINKS.mmuLogo}
              alt="Manchester Metropolitan University"
              className="h-9 w-auto object-contain hidden sm:block"
            />
            <RiseWordmark size="md" showUniversity={false} />
          </a>

          {/* Desktop Navigation Links aligned to the left */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            {/* Home */}
            <a
              href="#top"
              onClick={closeMenus}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                activeSection === "top"
                  ? "bg-sky-50 text-[#0B1E36]"
                  : "text-[#1A1C1E] hover:bg-slate-100 hover:text-[#0B1E36]"
              }`}
            >
              Home
            </a>

            {/* Opportunities Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("opportunities")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <a
                href="#discovery"
                onClick={() => setOpenDropdown(null)}
                aria-expanded={openDropdown === "opportunities"}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors inline-flex items-center gap-1.5 ${
                  activeSection === "discovery"
                    ? "bg-sky-50 text-[#0B1E36]"
                    : "text-[#1A1C1E] hover:bg-slate-100 hover:text-[#0B1E36]"
                }`}
              >
                <span>Opportunities</span>
                <ChevronDown className="w-4 h-4 text-slate-500" aria-hidden="true" />
              </a>

              {openDropdown === "opportunities" && (
                <div className="absolute left-0 top-full pt-1.5 w-76 z-50">
                  <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-xl p-2.5 space-y-0.5">
                    <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
                      <span>Ways to Engage</span>
                      <a
                        href="#discovery"
                        onClick={closeMenus}
                        className="text-[#0284C7] hover:underline normal-case font-semibold"
                      >
                        Browse all
                      </a>
                    </div>
                    {WAYS_TO_ENGAGE.map((item) => (
                      <a
                        key={item.title}
                        href={item.url}
                        onClick={() => {
                          onNavigateExternal(item.title, item.url);
                          closeMenus();
                        }}
                        className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-50 group"
                      >
                        <div className="flex items-start gap-2.5">
                          <Compass
                            className="w-4 h-4 text-[#00A3E0] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <div>
                            <span className="block text-sm font-semibold text-[#1A1C1E] group-hover:text-[#0B1E36]">
                              {item.title}
                            </span>
                            <span className="block text-xs text-slate-500">{item.subtitle}</span>
                          </div>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0B1E36] shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Themes & Badges Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("themes")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <a
              href="#themes"
              onClick={() => setOpenDropdown(null)}
              aria-expanded={openDropdown === "themes"}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors inline-flex items-center gap-1.5 ${
                activeSection === "themes"
                  ? "bg-sky-50 text-[#0B1E36]"
                  : "text-[#1A1C1E] hover:bg-slate-100 hover:text-[#0B1E36]"
              }`}
            >
              <span>Themes & Badges</span>
              <ChevronDown className="w-4 h-4 text-slate-500" aria-hidden="true" />
            </a>

            {openDropdown === "themes" && (
              <div className="absolute left-0 top-full pt-1.5 w-76 z-50">
                <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-xl p-2.5 grid grid-cols-1 gap-0.5">
                  <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
                    <span>6 RISE Themes</span>
                    <a
                      href="#themes"
                      onClick={closeMenus}
                      className="text-[#0284C7] hover:underline normal-case font-semibold"
                    >
                      View all
                    </a>
                  </div>
                  {SIX_THEMES.map((theme) => (
                    <a
                      key={theme.id}
                      href={theme.courseUrl}
                      onClick={() => {
                        onNavigateExternal(theme.title, theme.courseUrl);
                        closeMenus();
                      }}
                      className="flex items-center justify-between px-3 py-2 rounded-lg text-sm font-semibold text-[#1A1C1E] hover:bg-slate-50 group"
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: theme.colorHex }}
                          aria-hidden="true"
                        />
                        <span>{theme.title}</span>
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0B1E36]" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 2. Faculties Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("faculties")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <a
              href="#faculties"
              onClick={() => setOpenDropdown(null)}
              aria-expanded={openDropdown === "faculties"}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors inline-flex items-center gap-1.5 ${
                activeSection === "faculties"
                  ? "bg-sky-50 text-[#0B1E36]"
                  : "text-[#1A1C1E] hover:bg-slate-100 hover:text-[#0B1E36]"
              }`}
            >
              <span>Faculties</span>
              <ChevronDown className="w-4 h-4 text-slate-500" aria-hidden="true" />
            </a>

            {openDropdown === "faculties" && (
              <div className="absolute left-0 top-full pt-1.5 w-72 z-50">
                <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-xl p-2.5 space-y-0.5">
                  <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
                    <span>MMU Faculties</span>
                    <a
                      href="#faculties"
                      onClick={closeMenus}
                      className="text-[#0284C7] hover:underline normal-case font-semibold"
                    >
                      Pathways
                    </a>
                  </div>
                  {FACULTIES.map((faculty) => {
                    const displayLabel = FACULTY_DISPLAY_NAMES[faculty.id] || faculty.name;
                    return (
                      <a
                        key={faculty.id}
                        href={faculty.tagUrl}
                        onClick={() => {
                          onNavigateExternal(displayLabel, faculty.tagUrl);
                          closeMenus();
                        }}
                        className="flex items-center justify-between px-3 py-2 rounded-lg text-sm font-semibold text-[#1A1C1E] hover:bg-slate-50 group"
                      >
                        <span className="flex items-center gap-2.5">
                          <GraduationCap
                            className="w-4 h-4 text-[#00A3E0] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{displayLabel}</span>
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0B1E36]" />
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 3. My RISE Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("my-rise")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <a
              href="#platform"
              onClick={() => setOpenDropdown(null)}
              aria-expanded={openDropdown === "my-rise"}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors inline-flex items-center gap-1.5 ${
                activeSection === "platform"
                  ? "bg-sky-50 text-[#0B1E36]"
                  : "text-[#1A1C1E] hover:bg-slate-100 hover:text-[#0B1E36]"
              }`}
            >
              <span>My RISE</span>
              <ChevronDown className="w-4 h-4 text-slate-500" aria-hidden="true" />
            </a>

            {openDropdown === "my-rise" && (
              <div className="absolute left-0 top-full pt-1.5 w-72 z-50">
                <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-xl p-2.5 space-y-0.5">
                  {MY_RISE_ITEMS.map((item) => (
                    <a
                      key={item.label}
                      href={item.url}
                      onClick={() => {
                        onNavigateExternal(item.label, item.url);
                        closeMenus();
                      }}
                      className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-50 group"
                    >
                      <div>
                        <span className="block text-sm font-semibold text-[#1A1C1E] group-hover:text-[#0B1E36]">
                          {item.label}
                        </span>
                        <span className="block text-xs text-slate-500">{item.subtitle}</span>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0B1E36] shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

            {/* About */}
            <a
              href={RISE_LINKS.aboutRise}
              onClick={() => onNavigateExternal("About", RISE_LINKS.aboutRise)}
              className="px-3 py-2 rounded-lg text-sm font-semibold text-[#1A1C1E] hover:bg-slate-100 hover:text-[#0B1E36] transition-colors"
            >
              About
            </a>
          </div>
        </div>

        {/* Right Actions: Minimalist Search Icon + ⌘K Badge ONLY, plus Log In CTA */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center justify-start px-3.5 h-10 w-[104px] rounded-xl border border-[#E5E7EB] bg-slate-50 hover:bg-slate-100 text-slate-700 transition-colors"
            aria-label="Open search palette"
            title="Search"
          >
            <Search className="w-4 h-4 text-[#00A3E0]" aria-hidden="true" />
          </button>

          <a
            href={RISE_LINKS.login}
            onClick={() => onNavigateExternal("Moodle Log In", RISE_LINKS.login)}
            className="inline-flex items-center justify-center gap-2 h-10 w-[104px] rounded-xl bg-[#0B1E36] hover:bg-[#003B5C] text-white text-sm font-bold shadow-2xs transition-colors"
          >
            <LogIn className="w-4 h-4 text-[#00A3E0]" aria-hidden="true" />
            <span>Log In</span>
          </a>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden p-2.5 rounded-xl border border-[#E5E7EB] text-[#1A1C1E] hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-[#E5E7EB] bg-white px-4 pt-4 pb-6 space-y-5 max-h-[82vh] overflow-y-auto shadow-xl"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1 mb-2">
              Opportunities
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {WAYS_TO_ENGAGE.map((item) => (
                <a
                  key={item.title}
                  href={item.url}
                  onClick={() => {
                    onNavigateExternal(item.title, item.url);
                    closeMenus();
                  }}
                  className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 text-sm font-semibold text-[#1A1C1E]"
                >
                  <span className="truncate">{item.title}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={RISE_LINKS.selfClaimPoints}
              onClick={() => {
                onNavigateExternal("Claim Points", RISE_LINKS.selfClaimPoints);
                closeMenus();
              }}
              className="flex items-center justify-between p-3 rounded-xl bg-sky-50 border border-sky-200 text-sm font-bold text-[#0B1E36]"
            >
              <span>Claim Points</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={RISE_LINKS.yourPortfolio}
              onClick={() => {
                onNavigateExternal("My Portfolio", RISE_LINKS.yourPortfolio);
                closeMenus();
              }}
              className="flex items-center justify-between p-3 rounded-xl bg-slate-100 border border-[#E5E7EB] text-sm font-bold text-[#1A1C1E]"
            >
              <span>My Portfolio</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1 mb-2">
              Themes & Badges
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {SIX_THEMES.map((theme) => (
                <a
                  key={theme.id}
                  href={theme.courseUrl}
                  onClick={() => {
                    onNavigateExternal(theme.title, theme.courseUrl);
                    closeMenus();
                  }}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-50 text-sm font-semibold text-[#1A1C1E]"
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: theme.colorHex }}
                    aria-hidden="true"
                  />
                  <span className="truncate">{theme.title}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1 mb-2">
              Faculties
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {FACULTIES.map((f) => {
                const displayLabel = FACULTY_DISPLAY_NAMES[f.id] || f.name;
                return (
                  <a
                    key={f.id}
                    href={f.tagUrl}
                    onClick={() => {
                      onNavigateExternal(displayLabel, f.tagUrl);
                      closeMenus();
                    }}
                    className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-slate-50 text-sm font-semibold text-[#1A1C1E]"
                  >
                    <span>{displayLabel}</span>
                    <ArrowUpRight className="w-4 h-4 text-slate-500" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1 mb-2">
              My RISE & About
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {MY_RISE_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.url}
                  onClick={() => {
                    onNavigateExternal(item.label, item.url);
                    closeMenus();
                  }}
                  className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 text-sm font-semibold text-[#1A1C1E]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
                </a>
              ))}
              <a
                href={RISE_LINKS.aboutRise}
                onClick={() => {
                  onNavigateExternal("About", RISE_LINKS.aboutRise);
                  closeMenus();
                }}
                className="col-span-2 flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 text-sm font-semibold text-[#1A1C1E]"
              >
                <span>About RISE</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}