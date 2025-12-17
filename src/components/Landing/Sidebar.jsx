"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronRight, ChevronDown, X } from "lucide-react";

const Section = ({ title, items, isOpenDefault = true }) => {
  const [isOpen, setIsOpen] = useState(isOpenDefault);

  return (
    <div className="mb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 w-full text-left text-zinc-400 hover:text-white mb-2 transition-colors font-medium px-2"
      >
        {isOpen ? (
          <ChevronDown className="w-4 h-4" />
        ) : (
          <ChevronRight className="w-4 h-4" />
        )}
        {title}
      </button>

      {isOpen && (
        <div className="flex flex-col space-y-1 ml-2 border-l border-zinc-800 pl-3">
          {items.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm text-zinc-500 hover:text-cyan-400 py-1 transition-colors block"
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default function Sidebar({ isOpen, onClose }) {
  const categories = [
    {
      title: "General",
      items: [
        { name: "Introduction", href: "/" },
        { name: "Beginner's Guide", href: "/guide" },
        { name: "News / Changelog", href: "/news" },
      ],
    },
    {
      title: "Discovery",
      items: [
        { name: "Coffee Shops", href: "/guide/coffee-shops" },
        { name: "Tea Houses", href: "/guide/tea-houses" },
        { name: "Fast Food / Quick Bites", href: "/guide/fast-food" },
        { name: "Libraries & Study Spots", href: "/guide/libraries" },
        { name: "Date Spots", href: "/guide/date-spots" },
        { name: "Chill / Relaxation Spots", href: "/guide/chill" },
        { name: "Sea / Beach", href: "/guide/sea" },
        { name: "Bars", href: "/guide/bars" },
        { name: "Schools", href: "/guide/schools" },
      ].sort((a, b) => a.name.localeCompare(b.name)),
    },
    {
      title: "Contributions",
      items: [
        { name: "Submit a Place", href: "https://github.com/adam-ctrlc" },
      ],
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`
        fixed md:sticky top-0 h-screen z-50 md:z-auto
        w-64 bg-[#111111] text-zinc-100 border-r border-zinc-800/50
        transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        overflow-y-auto scrollbar-thin scrollbar-thumb-zinc-800
      `}
      >
        <div className="p-6">
          <div className="flex justify-between items-center mb-8">
            <Link href="/">
              <h1 className="text-xl font-bold text-cyan-400 tracking-wider">
                FinDito
                <span className="text-white text-xs font-normal ml-2 opacity-50">
                  Wiki
                </span>
              </h1>
            </Link>
            {/* Close button for mobile */}
            <button
              onClick={onClose}
              className="md:hidden text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav>
            {categories.map((cat) => (
              <Section key={cat.title} title={cat.title} items={cat.items} />
            ))}
          </nav>
        </div>

        <div className="p-6 mt-auto">
          <div className="text-xs text-zinc-600">
            FinDito is a community-run project.
            <a href="#" className="underline hover:text-zinc-400 ml-1">
              Donate
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
