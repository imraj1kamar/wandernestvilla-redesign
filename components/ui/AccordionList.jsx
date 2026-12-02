"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function AccordionList({ title, items = [] }) {
  const [openId, setOpenId] = useState(items[0]?.id || null);

  if (items.length === 0) return null;

  return (
    <div>
      {title && (
        <h3 className="font-serif text-2xl text-charcoal mb-4">{title}</h3>
      )}
      <div className="space-y-3">
        {items.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="rounded-2xl bg-white border border-sand overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <span className="text-sm sm:text-base font-semibold text-charcoal">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-olive shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-charcoal" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-4 text-xs sm:text-sm text-charcoal/80 leading-relaxed border-t border-sand/60 pt-3">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}