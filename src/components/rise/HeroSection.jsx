import React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Calendar,
  CheckCircle2,
  FileCheck2,
  Briefcase,
  Sparkles,
} from "lucide-react";
import { Image } from "@/components/ui/image";
import { RISE_LINKS, SIX_THEMES } from "@/data/riseData";

export default function HeroSection({ onNavigateExternal }) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-white to-white pt-10 pb-20 lg:pt-16 lg:pb-28 border-b border-slate-200"
    >
      {/* Subtle architectural grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgb(203 213 225 / 0.65) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column (7 cols): Immediate Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-[#003B5C] text-xs sm:text-sm font-bold tracking-wide uppercase">
              <Sparkles className="w-4 h-4 text-[#00A3E0]" aria-hidden="true" />
              <span>Manchester Met’s Co-Curricular Offer</span>
            </div>

            <h1
              id="hero-heading"
              className="font-heading font-extrabold text-[#1A1C1E] tracking-tight text-4xl sm:text-5xl lg:text-[4.25rem] leading-[1.08]"
            >
              Beyond Your Degree.{" "}
              <span className="text-[#003B5C] underline decoration-[#00A3E0] decoration-4 underline-offset-8">
                Earn Points,
              </span>{" "}
              Collect Badges.
            </h1>

            <p className="text-lg sm:text-xl text-slate-700 leading-relaxed max-w-2xl font-normal">
              <strong className="font-bold text-[#1A1C1E]">RISE</strong> gives every Manchester
              Metropolitan student the opportunity to take part in experiential learning — from
              workshops, certifications, and self-study packs to volunteering and placements.
              Accumulate <strong className="font-semibold text-[#1A1C1E]">Rise Points</strong>,
              unlock themed <strong className="font-semibold text-[#1A1C1E]">Digital Badges</strong>{" "}
              for LinkedIn, and earn up to{" "}
              <strong className="font-semibold text-[#003B5C]">
                official university transcript credit
              </strong>
              .
            </p>

            {/* Three fast facts for first-time cognitive clarity */}
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1" aria-label="Key benefits of RISE">
              <li className="flex items-center gap-2.5 bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
                <CheckCircle2 className="w-5 h-5 text-[#0284C7] shrink-0" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#1A1C1E]">
                  Work at your own pace, all year
                </span>
              </li>
              <li className="flex items-center gap-2.5 bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
                <CheckCircle2 className="w-5 h-5 text-[#7C3AED] shrink-0" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#1A1C1E]">
                  6 themed Bronze, Silver & Gold badges
                </span>
              </li>
              <li className="flex items-center gap-2.5 bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
                <CheckCircle2 className="w-5 h-5 text-[#166534] shrink-0" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#1A1C1E]">
                  300 pts = Co-Curricular Credit
                </span>
              </li>
            </ul>

            {/* Primary & Secondary Action-Oriented CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <a
                href="#themes"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#003B5C] hover:bg-[#002840] text-white font-bold text-base sm:text-lg shadow-md hover:shadow-lg transition-all"
              >
                <span>Explore the 6 Themes</span>
                <ArrowRight className="w-5 h-5 text-[#00B4FF]" aria-hidden="true" />
              </a>

              <a
                href={RISE_LINKS.eventsAll}
                onClick={() => onNavigateExternal("Browse Live Events", RISE_LINKS.eventsAll)}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white hover:bg-slate-50 text-[#1A1C1E] border-2 border-slate-300 hover:border-[#003B5C] font-bold text-base sm:text-lg transition-colors"
              >
                <Calendar className="w-5 h-5 text-[#00A3E0]" aria-hidden="true" />
                <span>Browse Upcoming Events</span>
                <ArrowUpRight className="w-4 h-4 text-slate-500" aria-hidden="true" />
              </a>
            </div>

            {/* Returning Student Fast-Track Bar */}
            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <span className="font-bold text-slate-700 uppercase tracking-wider text-xs">
                Returning Student Shortcuts:
              </span>
              <a
                href={RISE_LINKS.selfClaimPoints}
                onClick={() => onNavigateExternal("Self-Claim Points", RISE_LINKS.selfClaimPoints)}
                className="inline-flex items-center gap-1.5 font-bold text-[#003B5C] hover:underline"
              >
                <FileCheck2 className="w-4 h-4 text-[#00A3E0]" aria-hidden="true" />
                Self-Claim Independent Points
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={RISE_LINKS.yourPortfolio}
                onClick={() => onNavigateExternal("Your Portfolio", RISE_LINKS.yourPortfolio)}
                className="inline-flex items-center gap-1.5 font-bold text-[#003B5C] hover:underline"
              >
                <Briefcase className="w-4 h-4 text-[#00A3E0]" aria-hidden="true" />
                View Your Portfolio
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-[#1A1C1E] hover:underline"
              >
                New to RISE? See how points work ↓
              </a>
            </div>
          </div>

          {/* Right Column (5 cols): Static Visual + Dynamic Badge Stack Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-white border border-slate-200 shadow-xl overflow-hidden">
              {/* Campus Photography with Cinematic Naturalism */}
              <div className="relative h-64 sm:h-72 w-full bg-slate-900 overflow-hidden">
                <Image
                  src={RISE_LINKS.heroImage}
                  alt="Manchester Metropolitan University students collaborating in a modern learning studio"
                  className="w-full h-full object-cover"
                  fittingType="fill"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2 text-white">
                  <div>
                    <span className="inline-block text-xs font-bold uppercase tracking-wider bg-[#00A3E0] text-slate-950 px-2.5 py-0.5 rounded-md mb-1">
                      Experiential Learning
                    </span>
                    <p className="text-base font-bold leading-snug">
                      Build your portfolio across 6 career-ready themes
                    </p>
                  </div>
                </div>
              </div>

              {/* Interactive Badge Stack Overview */}
              <div className="p-5 sm:p-6 space-y-4 bg-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-bold text-[#1A1C1E] flex items-center gap-2">
                      <Award className="w-5 h-5 text-[#00A3E0]" aria-hidden="true" />
                      The RISE Point-to-Badge Ladder
                    </h2>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Group points in any theme to unlock verifiable digital badges
                    </p>
                  </div>
                  <a
                    href={RISE_LINKS.themesAndBadgesLearnMore}
                    onClick={() =>
                      onNavigateExternal(
                        "Badges Guide",
                        RISE_LINKS.themesAndBadgesLearnMore
                      )
                    }
                    className="text-xs font-bold text-[#003B5C] hover:underline inline-flex items-center gap-1"
                  >
                    Badge Rules
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Milestone progress visual */}
                <div className="grid grid-cols-3 gap-2.5 pt-1">
                  <div className="p-3 rounded-xl bg-amber-50/90 border border-amber-200">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-900 block">
                      Bronze Tier
                    </span>
                    <span className="text-2xl font-heading font-extrabold text-amber-950">
                      75 <span className="text-xs font-semibold">pts</span>
                    </span>
                    <span className="block text-[11px] text-amber-900 mt-1 leading-tight">
                      Any theme activity or self-study
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-100 border border-slate-300">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
                      Silver Tier
                    </span>
                    <span className="text-2xl font-heading font-extrabold text-slate-900">
                      150 <span className="text-xs font-semibold">pts</span>
                    </span>
                    <span className="block text-[11px] text-slate-700 mt-1 leading-tight">
                      Includes 50 interactive pts
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-yellow-50 border-2 border-yellow-400">
                    <span className="text-xs font-bold uppercase tracking-wider text-yellow-900 block">
                      Gold + Credit
                    </span>
                    <span className="text-2xl font-heading font-extrabold text-slate-950">
                      300 <span className="text-xs font-semibold">pts</span>
                    </span>
                    <span className="block text-[11px] text-slate-800 mt-1 leading-tight">
                      Includes 100 applied pts
                    </span>
                  </div>
                </div>

                {/* Direct Theme Pills */}
                <div className="pt-2">
                  <p className="text-xs font-semibold text-slate-600 mb-2">
                    Jump directly to a live theme category on rise.mmu.ac.uk:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {SIX_THEMES.map((theme) => (
                      <a
                        key={theme.id}
                        href={theme.courseUrl}
                        onClick={() => onNavigateExternal(theme.title, theme.courseUrl)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 hover:bg-slate-200 text-[#1A1C1E] transition-colors"
                      >
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: theme.colorHex }}
                          aria-hidden="true"
                        />
                        {theme.title}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}