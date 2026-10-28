import React, { useState } from "react";
import {
  Search,
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  LogIn,
  Calendar,
  Award,
  FileCheck2,
  Briefcase,
  Sparkles,
} from "lucide-react";
import { RISE_LINKS, SIX_THEMES, FACULTIES } from "@/data/riseData";
import { RiseWordmark, EStripeBar } from "./RiseWordmark";

export default function TopNav({ onOpenSearch, onNavigateExternal, activeSection }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <EStripeBar />

      {/* Top institutional utility strip for returning students */}
      <div className="bg-[#003B5C] text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#00B4FF]" aria-hidden="true" />
            <span className="font-medium">
              Manchester Metropolitan University — Official RISE Co-Curricular Portal
            </span>
          </div>
          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href={RISE_LINKS.selfClaimPoints}
              onClick={() => onNavigateExternal("Self-Claim Points", RISE_LINKS.selfClaimPoints)}
              className="hover:underline font-semibold inline-flex items-center gap-1 text-sky-100 hover:text-white"
            >
              <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
              Self-Claim Points
            </a>
            <a
              href={RISE_LINKS.yourPortfolio}
              onClick={() => onNavigateExternal("Your Portfolio", RISE_LINKS.yourPortfolio)}
              className="hover:underline font-semibold inline-flex items-center gap-1 text-sky-100 hover:text-white"
            >
              <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
              Your Portfolio
            </a>
            <a
              href={RISE_LINKS.coCurricularCredit}
              onClick={() =>
                onNavigateExternal("Co-Curricular Credit", RISE_LINKS.coCurricularCredit)
              }
              className="hidden md:inline-flex items-center gap-1 hover:underline font-semibold text-sky-100 hover:text-white"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              300pt Transcript Credit
            </a>
          </div>
        </div>
      </div>

      {/* Main 5-pillar Command Center Navigation */}
      <nav
        aria-label="Primary RISE Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4"
      >
        <div className="flex items-center gap-4">
          <a
            href="#top"
            className="flex items-center gap-3 rounded-lg py-1 pr-2"
            aria-label="RISE at Manchester Metropolitan University — Back to top"
          >
            <img
              src={RISE_LINKS.mmuLogo}
              alt="Manchester Metropolitan University"
              className="h-9 w-auto object-contain hidden sm:block"
            />
            <RiseWordmark size="md" showUniversity={false} />
          </a>
        </div>

        {/* Desktop 5 Pillars (< 8 items as mandated by PRD) */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-2">
          {/* Pillar 1: Events */}
          <a
            href={RISE_LINKS.eventsAll}
            onClick={() => onNavigateExternal("Events", RISE_LINKS.eventsAll)}
            className="px-3.5 py-2 rounded-lg text-sm font-semibold text-[#1A1C1E] hover:bg-slate-100 hover:text-[#003B5C] transition-colors inline-flex items-center gap-1.5"
          >
            <Calendar className="w-4 h-4 text-[#00A3E0]" aria-hidden="true" />
            Events
          </a>

          {/* Pillar 2: Themes & Badges (in-page anchor + quick dropdown) */}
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
                  ? "bg-sky-50 text-[#003B5C]"
                  : "text-[#1A1C1E] hover:bg-slate-100 hover:text-[#003B5C]"
              }`}
            >
              Themes & Badges
              <ChevronDown className="w-4 h-4 text-slate-500" aria-hidden="true" />
            </a>

            {openDropdown === "themes" && (
              <div className="absolute left-0 top-full pt-1 w-80 z-50">
                <div className="bg-white rounded-xl border border-slate-200 shadow-xl p-3 grid grid-cols-1 gap-1">
                  <div className="px-2.5 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
                    <span>The 6 RISE Themes</span>
                    <a
                      href="#themes"
                      onClick={closeMenus}
                      className="text-[#0369A1] hover:underline normal-case font-semibold"
                    >
                      View Grid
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
                        {theme.title}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#003B5C]" />
                    </a>
                  ))}
                  <div className="border-t border-slate-100 mt-1 pt-2 px-2">
                    <a
                      href={RISE_LINKS.themesAndBadgesLearnMore}
                      onClick={() =>
                        onNavigateExternal(
                          "Themes & Badges Guide",
                          RISE_LINKS.themesAndBadgesLearnMore
                        )
                      }
                      className="flex items-center justify-between text-xs font-bold text-[#003B5C] hover:underline py-1"
                    >
                      <span>How Bronze, Silver & Gold Badges Work</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Pillar 3: Find Your Faculty */}
          <a
            href="#faculties"
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
              activeSection === "faculties"
                ? "bg-sky-50 text-[#003B5C]"
                : "text-[#1A1C1E] hover:bg-slate-100 hover:text-[#003B5C]"
            }`}
          >
            Find Your Faculty
          </a>

          {/* Pillar 4: Your Rise Platform */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("platform")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <a
              href="#platform"
              onClick={() => setOpenDropdown(null)}
              aria-expanded={openDropdown === "platform"}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors inline-flex items-center gap-1.5 ${
                activeSection === "platform"
                  ? "bg-sky-50 text-[#003B5C]"
                  : "text-[#1A1C1E] hover:bg-slate-100 hover:text-[#003B5C]"
              }`}
            >
              Your Rise Platform
              <ChevronDown className="w-4 h-4 text-slate-500" aria-hidden="true" />
            </a>

            {openDropdown === "platform" && (
              <div className="absolute left-0 top-full pt-1 w-72 z-50">
                <div className="bg-white rounded-xl border border-slate-200 shadow-xl p-3 space-y-1">
                  <a
                    href={RISE_LINKS.selfClaimPoints}
                    onClick={() =>
                      onNavigateExternal("Self-Claim Points", RISE_LINKS.selfClaimPoints)
                    }
                    className="flex items-center justify-between px-3 py-2 rounded-lg text-sm font-semibold text-[#1A1C1E] hover:bg-slate-50"
                  >
                    <span>Self-Claim Points</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                  <a
                    href={RISE_LINKS.yourPortfolio}
                    onClick={() => onNavigateExternal("Your Portfolio", RISE_LINKS.yourPortfolio)}
                    className="flex items-center justify-between px-3 py-2 rounded-lg text-sm font-semibold text-[#1A1C1E] hover:bg-slate-50"
                  >
                    <span>Your Portfolio</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                  <a
                    href={RISE_LINKS.coCurricularCredit}
                    onClick={() =>
                      onNavigateExternal("Co-Curricular Credit", RISE_LINKS.coCurricularCredit)
                    }
                    className="flex items-center justify-between px-3 py-2 rounded-lg text-sm font-semibold text-[#1A1C1E] hover:bg-slate-50"
                  >
                    <span>Earning Co-Curricular Credit</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                  <a
                    href={RISE_LINKS.futureMePlan}
                    onClick={() => onNavigateExternal("Future Me Plan", RISE_LINKS.futureMePlan)}
                    className="flex items-center justify-between px-3 py-2 rounded-lg text-sm font-semibold text-[#1A1C1E] hover:bg-slate-50"
                  >
                    <span>Future Me Plan</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                  <a
                    href={RISE_LINKS.connect}
                    onClick={() => onNavigateExternal("Connect", RISE_LINKS.connect)}
                    className="flex items-center justify-between px-3 py-2 rounded-lg text-sm font-semibold text-[#1A1C1E] hover:bg-slate-50"
                  >
                    <span>Connect with Rise</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Pillar 5: About Rise */}
          <a
            href={RISE_LINKS.aboutRise}
            onClick={() => onNavigateExternal("About Rise", RISE_LINKS.aboutRise)}
            className="px-3.5 py-2 rounded-lg text-sm font-semibold text-[#1A1C1E] hover:bg-slate-100 hover:text-[#003B5C] transition-colors"
          >
            About Rise
          </a>
        </div>

        {/* Right Actions: Quick Search (Cmd+K) + Log in */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-sm font-medium text-slate-700 transition-colors"
            aria-label="Quick search RISE pages and faculties (Shortcut Command K)"
          >
            <Search className="w-4 h-4 text-[#00A3E0]" aria-hidden="true" />
            <span className="hidden sm:inline">Quick Find</span>
            <kbd className="hidden md:inline-block text-[11px] font-mono font-semibold bg-white px-1.5 py-0.5 rounded border border-slate-200 text-slate-600">
              ⌘K
            </kbd>
          </button>

          <a
            href={RISE_LINKS.login}
            onClick={() => onNavigateExternal("Moodle Log In", RISE_LINKS.login)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#003B5C] hover:bg-[#002840] text-white text-sm font-bold shadow-xs transition-colors"
          >
            <LogIn className="w-4 h-4 text-[#00B4FF]" aria-hidden="true" />
            <span>Log In</span>
          </a>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden p-2.5 rounded-xl border border-slate-300 text-[#1A1C1E] hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-slate-200 bg-white px-4 pt-4 pb-6 space-y-5 max-h-[82vh] overflow-y-auto shadow-xl"
        >
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={RISE_LINKS.selfClaimPoints}
              onClick={() => {
                onNavigateExternal("Self-Claim Points", RISE_LINKS.selfClaimPoints);
                closeMenus();
              }}
              className="flex items-center justify-between p-3 rounded-xl bg-sky-50 border border-sky-200 text-sm font-bold text-[#003B5C]"
            >
              <span>Self-Claim Points</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={RISE_LINKS.yourPortfolio}
              onClick={() => {
                onNavigateExternal("Your Portfolio", RISE_LINKS.yourPortfolio);
                closeMenus();
              }}
              className="flex items-center justify-between p-3 rounded-xl bg-slate-100 border border-slate-200 text-sm font-bold text-[#1A1C1E]"
            >
              <span>Your Portfolio</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1 mb-2">
              Jump to Section
            </p>
            <div className="flex flex-col space-y-1">
              <a
                href="#how-it-works"
                onClick={closeMenus}
                className="px-3 py-2.5 rounded-lg text-base font-semibold text-[#1A1C1E] hover:bg-slate-100"
              >
                How RISE Works (Points & Badges)
              </a>
              <a
                href="#themes"
                onClick={closeMenus}
                className="px-3 py-2.5 rounded-lg text-base font-semibold text-[#1A1C1E] hover:bg-slate-100"
              >
                Explore the 6 Themes
              </a>
              <a
                href="#faculties"
                onClick={closeMenus}
                className="px-3 py-2.5 rounded-lg text-base font-semibold text-[#1A1C1E] hover:bg-slate-100"
              >
                Find Your Faculty
              </a>
              <a
                href="#platform"
                onClick={closeMenus}
                className="px-3 py-2.5 rounded-lg text-base font-semibold text-[#1A1C1E] hover:bg-slate-100"
              >
                Your Rise Platform & Tools
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1 mb-2">
              Direct Links to rise.mmu.ac.uk
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              <a
                href={RISE_LINKS.eventsAll}
                onClick={() => {
                  onNavigateExternal("Events", RISE_LINKS.eventsAll);
                  closeMenus();
                }}
                className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-slate-50 text-sm font-semibold text-[#1A1C1E]"
              >
                <span>All Upcoming Events</span>
                <ArrowUpRight className="w-4 h-4 text-slate-500" />
              </a>
              <a
                href={RISE_LINKS.aboutRise}
                onClick={() => {
                  onNavigateExternal("About Rise", RISE_LINKS.aboutRise);
                  closeMenus();
                }}
                className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-slate-50 text-sm font-semibold text-[#1A1C1E]"
              >
                <span>About Rise</span>
                <ArrowUpRight className="w-4 h-4 text-slate-500" />
              </a>
              {FACULTIES.map((f) => (
                <a
                  key={f.id}
                  href={f.tagUrl}
                  onClick={() => {
                    onNavigateExternal(f.name, f.tagUrl);
                    closeMenus();
                  }}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-slate-50 text-sm font-semibold text-[#1A1C1E]"
                >
                  <span>{f.name}</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-500" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}