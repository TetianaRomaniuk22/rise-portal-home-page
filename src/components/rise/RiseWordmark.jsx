import React from "react";

/**
 * Renders the signature RISE wordmark with the coloured 'E' stripe motif,
 * plus an optional kinetic E-Stripe bar for section dividers.
 */
export function RiseWordmark({ className = "", size = "md", showUniversity = true }) {
  const textSizes = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-3xl",
  };

  const stripeHeights = {
    sm: "h-[3px] w-3.5",
    md: "h-[4px] w-4",
    lg: "h-[5px] w-5",
  };

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div className="flex items-center font-heading font-black tracking-tight text-[#1A1C1E]">
        <span className={textSizes[size]}>RIS</span>
        {/* Signature coloured E-stripe motif representing the themes */}
        <span
          className="inline-flex flex-col justify-between ml-0.5 py-[3px]"
          aria-hidden="true"
        >
          <span className={`${stripeHeights[size]} rounded-r-sm bg-[#00A3E0] block`} />
          <span
            className={`${stripeHeights[size]} rounded-r-sm bg-[#7C3AED] block my-[2.5px]`}
          />
          <span className={`${stripeHeights[size]} rounded-r-sm bg-[#D97706] block`} />
        </span>
        <span className="sr-only">E</span>
      </div>

      {showUniversity && (
        <div className="flex items-center gap-2.5 pl-3 border-l border-slate-300">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-700 leading-tight">
            Manchester Met
            <span className="block text-[11px] font-medium text-slate-600 normal-case tracking-normal">
              Co-Curricular Portal
            </span>
          </span>
        </div>
      )}
    </div>
  );
}

export function EStripeBar({ className = "" }) {
  return (
    <div
      className={`grid grid-cols-6 h-1.5 w-full overflow-hidden rounded-full ${className}`}
      aria-hidden="true"
    >
      <div className="bg-[#0284C7]" title="Community" />
      <div className="bg-[#7C3AED]" title="Digital" />
      <div className="bg-[#D97706]" title="Enterprise" />
      <div className="bg-[#E11D48]" title="Internationalisation" />
      <div className="bg-[#0D9488]" title="Self Effectiveness" />
      <div className="bg-[#166534]" title="Sustainability" />
    </div>
  );
}

export default RiseWordmark;