"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar({
  placeholder = "Search FinDito...",
  variant = "default",
}) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  if (variant === "hero") {
    // Large hero-style search bar for homepage
    return (
      <form
        onSubmit={handleSubmit}
        className="max-w-2xl mx-auto relative group"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full"></div>
        <div className="relative flex items-center bg-[#161616] border border-zinc-800 rounded-full px-6 py-4 shadow-2xl focus-within:border-cyan-500/50 focus-within:ring-1 focus-within:ring-cyan-500/50 transition-all">
          <Search className="w-5 h-5 text-zinc-500 mr-4" />
          <input
            type="text"
            id="search"
            name="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for places, categories, or tags..."
            className="bg-transparent border-none outline-none text-lg w-full placeholder:text-zinc-600 text-white"
          />
          <div className="hidden md:flex items-center gap-1 border border-zinc-800 bg-zinc-900 rounded px-2 py-1 text-xs text-zinc-500 font-mono">
            <span>CTRL</span>
            <span>K</span>
          </div>
        </div>
      </form>
    );
  }

  // Default compact search bar for wiki pages
  return (
    <form onSubmit={handleSubmit} className="relative group w-full md:w-96">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search className="h-4 w-4 text-zinc-500 group-focus-within:text-cyan-400 transition-colors" />
      </div>
      <input
        type="text"
        id="search"
        name="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="block w-full pl-10 pr-3 py-1.5 border border-zinc-800 rounded-md leading-5 bg-[#161616] text-zinc-300 placeholder-zinc-600 focus:outline-none focus:bg-[#1a1a1a] focus:ring-1 focus:ring-cyan-500/50 focus:border-cyan-500/50 sm:text-sm transition-all"
        placeholder={placeholder}
      />
    </form>
  );
}
