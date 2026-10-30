import React from "react";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { RISE_LINKS, SIX_THEMES, FACULTIES } from "@/data/riseData";
import { RiseWordmark, EStripeBar } from "./RiseWordmark";

export default function FooterSection({ onNavigateExternal }) {
  return (
    <footer className="bg-[#1A1C1E] text-slate-300">
      <EStripeBar />
      <div className="max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-5 py-16 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Col 1: Brand & Purpose */}
          <div className="lg:col-span-2 space-y-4">
            <div className="inline-flex items-center gap-3 bg-white px-3.5 py-2 rounded-xl">
              <RiseWordmark size="sm" showUniversity={true} />
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              RISE is Manchester Metropolitan University’s co-curricular programme, giving every
              student the opportunity to engage in experiential learning, earn Rise Points, collect
              themed digital badges, and enhance their degree.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={RISE_LINKS.login}
                onClick={() => onNavigateExternal("Moodle Log In", RISE_LINKS.login)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#00A3E0] text-slate-950 font-bold text-xs hover:bg-[#00B4FF] transition-colors"
              >
                <span>Log In to rise.mmu.ac.uk</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={RISE_LINKS.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 text-white font-semibold text-xs hover:bg-white/20 transition-colors"
              >
                <span>Mcr Met Rise on LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Col 2: The 6 Themes */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              The 6 RISE Themes
            </h3>
            <ul className="space-y-2 text-sm">
              {SIX_THEMES.map((theme) => (
                <li key={theme.id}>
                  <a
                    href={theme.courseUrl}
                    onClick={() => onNavigateExternal(theme.title, theme.courseUrl)}
                    className="hover:text-white inline-flex items-center gap-2 transition-colors"
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: theme.colorHex }}
                      aria-hidden="true"
                    />
                    <span>{theme.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Your Rise Platform */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Your Rise Platform
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={RISE_LINKS.aboutRise}
                  onClick={() => onNavigateExternal("About Rise", RISE_LINKS.aboutRise)}
                  className="hover:text-white transition-colors"
                >
                  About Rise
                </a>
              </li>
              <li>
                <a
                  href={RISE_LINKS.selfClaimPoints}
                  onClick={() =>
                    onNavigateExternal("Self-Claim Points", RISE_LINKS.selfClaimPoints)
                  }
                  className="hover:text-white transition-colors"
                >
                  Self-Claim Points
                </a>
              </li>
              <li>
                <a
                  href={RISE_LINKS.yourPortfolio}
                  onClick={() => onNavigateExternal("Your Portfolio", RISE_LINKS.yourPortfolio)}
                  className="hover:text-white transition-colors"
                >
                  Your Portfolio
                </a>
              </li>
              <li>
                <a
                  href={RISE_LINKS.coCurricularCredit}
                  onClick={() =>
                    onNavigateExternal("Co-Curricular Credit", RISE_LINKS.coCurricularCredit)
                  }
                  className="hover:text-white transition-colors"
                >
                  Earning Co-Curricular Credit
                </a>
              </li>
              <li>
                <a
                  href={RISE_LINKS.futureMePlan}
                  onClick={() => onNavigateExternal("Future Me Plan", RISE_LINKS.futureMePlan)}
                  className="hover:text-white transition-colors"
                >
                  Future Me Plan
                </a>
              </li>
              <li>
                <a
                  href={RISE_LINKS.connect}
                  onClick={() => onNavigateExternal("Connect", RISE_LINKS.connect)}
                  className="hover:text-white transition-colors"
                >
                  Connect with Rise
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Faculties & Support */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Find Your Faculty
            </h3>
            <ul className="space-y-2 text-sm">
              {FACULTIES.map((f) => (
                <li key={f.id}>
                  <a
                    href={f.tagUrl}
                    onClick={() => onNavigateExternal(f.name, f.tagUrl)}
                    className="hover:text-white transition-colors"
                  >
                    {f.name}
                  </a>
                </li>
              ))}
              <li className="pt-2 border-t border-slate-800">
                <a
                  href={RISE_LINKS.trainingAndSupport}
                  onClick={() =>
                    onNavigateExternal("Training and Support", RISE_LINKS.trainingAndSupport)
                  }
                  className="hover:text-white transition-colors"
                >
                  Training & Support
                </a>
              </li>
              <li>
                <a
                  href={RISE_LINKS.developmentResources}
                  onClick={() =>
                    onNavigateExternal("Development Resources", RISE_LINKS.developmentResources)
                  }
                  className="hover:text-white transition-colors"
                >
                  Development Resources
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © Manchester Metropolitan University · All links route directly to verified{" "}
            <a href={RISE_LINKS.home} className="text-white underline hover:text-[#00A3E0]">
              rise.mmu.ac.uk
            </a>{" "}
            pages.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}