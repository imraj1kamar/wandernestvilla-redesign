"use client";

import { useState } from "react";

export default function SectionTabs({ tabs = [] }) {
  const [activeId, setActiveId] = useState(tabs[0]?.id || "");

  if (tabs.length === 0) return null;

  const handleJump = (id) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="sticky top-20 z-30 bg-cream/95 backdrop-blur-md border-b border-sand mb-8">
      <div className="container-page flex items-center gap-2 sm:gap-6 overflow-x-auto py-3 no-scrollbar">
        {tabs.map((tab) => {
          const isActive = activeId === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleJump(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                isActive
                  ? "bg-forest text-white"
                  : "text-olive hover:text-charcoal hover:bg-sand/60"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}