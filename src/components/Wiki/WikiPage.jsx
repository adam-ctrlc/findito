"use client";

import Sidebar from "@/components/Landing/Sidebar";
import SearchBar from "@/components/SearchBar";
import { Github, Menu, ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";

export default function WikiPage({ children, tocItems = [] }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("");

  // Simple ScrollSpy to highlight active TOC item
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "0px 0px -80% 0px" }
    );

    tocItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [tocItems]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex min-h-screen bg-[#0f0f0f] text-zinc-300 font-sans selection:bg-cyan-500/30">
      {/* 1. Left Sidebar (Global Nav) */}
      <Sidebar
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-h-0 min-w-0">
        {/* Mobile Header / Top Search Bar */}
        <header className="sticky top-0 z-40 bg-[#0f0f0f]/95 backdrop-blur-sm border-b border-zinc-800/50 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-1 text-zinc-400 hover:text-white"
            >
              <Menu className="w-5 h-5" />
            </button>
            <SearchBar />
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/adam-ctrlc"
              className="text-zinc-500 hover:text-white transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </header>

        <div className="flex-1 flex flex-col md:flex-row relative">
          {/* 2. Main Content Center */}
          <main className="flex-1 min-w-0 px-6 py-8 md:px-12 md:py-12 max-w-4xl mx-auto w-full">
            {children}
          </main>

          {/* 3. Right Sidebar (Table of Contents) */}
          <aside className="hidden xl:block w-64 shrink-0 px-6 py-12 sticky top-[73px] h-[calc(100vh-73px)] overflow-y-auto border-l border-zinc-800/30">
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider">
                On This Page
              </h4>
              <ul className="space-y-2 text-sm border-l border-zinc-800">
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`block pl-4 py-1 border-l-2 -ml-[1px] transition-colors ${
                        activeId === item.id
                          ? "border-cyan-400 text-cyan-400 font-medium"
                          : "border-transparent text-zinc-500 hover:text-zinc-300 hover:border-zinc-700"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>

              <button
                onClick={scrollToTop}
                className="flex items-center gap-2 text-xs text-zinc-500 hover:text-cyan-400 pt-4 transition-colors"
              >
                <ArrowUp className="w-3 h-3" />
                Back to Top
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
