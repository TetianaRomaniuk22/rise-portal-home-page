import React from "react";
import {
  ArrowUpRight,
  Users,
  BookOpen,
} from "lucide-react";
import { WAYS_TO_ENGAGE, RISE_LINKS } from "@/data/riseData";

export default function PlatformHubSection({ onNavigateExternal }) {
  return (
    <section
      id="platform"
      aria-labelledby="platform-heading"
      className="py-20 lg:py-28 bg-[#F8FAFC] border-b border-slate-200"
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-5 space-y-20">
        {/* Navigating Rise — Ways to Engage */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2
                id="platform-heading"
                className="font-heading font-bold text-2xl sm:text-3xl text-[#1A1C1E]"
              >
                Navigating RISE: Ways to Get Involved
              </h2>
              <p className="text-base text-slate-700 mt-1">
                Choose the format that fits your timetable — from 30-minute self-study packs to
                full placements.
              </p>
            </div>
            <a
              href={RISE_LINKS.careers}
              onClick={() => onNavigateExternal("Careers Category", RISE_LINKS.careers)}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#003B5C] hover:underline"
            >
              <BookOpen className="w-4 h-4 text-[#00A3E0]" aria-hidden="true" />
              <span>Explore Careers & Development Resources</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {WAYS_TO_ENGAGE.map((way) => (
              <a
                key={way.title}
                href={way.url}
                onClick={() => onNavigateExternal(way.title, way.url)}
                className="group bg-white rounded-2xl border border-slate-200 hover:border-[#003B5C] p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-slate-100 text-slate-700 group-hover:bg-[#003B5C] group-hover:text-white transition-colors">
                    {way.tag}
                  </span>
                  <h4 className="font-heading font-bold text-lg text-[#1A1C1E] group-hover:text-[#003B5C]">
                    {way.title}
                  </h4>
                  <p className="text-xs font-semibold text-[#0369A1]">{way.subtitle}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{way.description}</p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#003B5C]">
                  <span>Open on RISE</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Connect & Support Banner */}
        <div className="rounded-2xl bg-[#003B5C] text-white p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00B4FF]">
              <Users className="w-4 h-4" aria-hidden="true" />
              <span>Need Guidance or Have a Question?</span>
            </div>
            <h3 className="font-heading font-bold text-2xl sm:text-3xl">
              Connect with the RISE Team at Manchester Met
            </h3>
            <p className="text-sky-100 text-base">
              Whether you need help claiming independent points, choosing activities for your badge
              tier, or understanding Co-Curricular Credit, the RISE team is here to support you.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={RISE_LINKS.connect}
              onClick={() => onNavigateExternal("Connect with Rise", RISE_LINKS.connect)}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#00A3E0] hover:bg-[#00B4FF] text-slate-950 font-bold text-sm transition-colors"
            >
              <span>Connect with RISE</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={RISE_LINKS.aboutRise}
              onClick={() => onNavigateExternal("About Rise", RISE_LINKS.aboutRise)}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-colors"
            >
              <span>Read About RISE</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}