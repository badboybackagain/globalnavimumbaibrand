"use client";

import React from "react";
import { useLeadModal } from "./LeadContext";

export function MobileCtaBar() {
  const { openModal } = useLeadModal();

  return (
    <div
      role="region"
      aria-label="Quick Enquiry"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-sm border-t border-[#cecfd1] px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(0,0,0,0.06)]"
    >
      <div className="max-w-md mx-auto">
        <button
          type="button"
          onClick={() => openModal()}
          className="w-full min-h-[44px] py-3 px-4 bg-[#f6851f] hover:bg-[#d43f27] text-white font-futura-medium uppercase text-xs tracking-[0.16em] text-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6851f]"
        >
          Enquire Now
        </button>
      </div>
    </div>
  );
}
