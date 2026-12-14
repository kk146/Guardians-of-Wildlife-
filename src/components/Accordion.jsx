import React, { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <div className="divide-y divide-forest-100 rounded-2xl border border-forest-100 bg-white shadow-sm">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.id || idx} className="p-5">
            <button
              type="button"
              onClick={() => toggle(idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <span className="font-display text-base font-bold text-forest-900">
                {item.question}
              </span>
              <FaChevronDown
                className={`shrink-0 text-forest-600 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.answer}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
