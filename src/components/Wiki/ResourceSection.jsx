"use client";

import { Star } from "lucide-react";

export default function ResourceSection({
  title,
  id,
  items,
  color = "text-cyan-400",
}) {
  return (
    <section id={id} className="mb-12 scroll-mt-24">
      <h2 className="flex items-center gap-2 text-2xl font-bold text-white mb-4 group cursor-pointer">
        <span
          className={`${color} opacity-80 group-hover:opacity-100 transition-opacity`}
        >
          #
        </span>
        {title}
      </h2>

      <ul className="space-y-2">
        {items.map((item, idx) => (
          <li key={idx} className="text-zinc-400 leading-relaxed text-[15px]">
            <span className="inline-flex items-center gap-2">
              {/* Star for recommended items */}
              {item.recommended && (
                <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
              )}

              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:text-cyan-300 hover:underline font-medium"
              >
                {item.label}
              </a>
            </span>

            {/* FMHY Style: " - Description" */}
            <span className="text-zinc-500 mx-1">-</span>
            <span>{item.description}</span>

            {/* Optional Tags */}
            {item.tags && item.tags.length > 0 && (
              <span className="ml-2 gap-1 inline-flex">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-1.5 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded bg-zinc-800 text-zinc-400 border border-zinc-700/50"
                  >
                    {tag}
                  </span>
                ))}
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
