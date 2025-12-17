"use client";

import {
  Github,
  Coffee,
  BookOpen,
  Utensils,
  Heart,
  MapPin,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import SearchBar from "@/components/SearchBar";

export default function Home() {
  // Quick Links Mock Data mimicking FMHY categories
  const categories = [
    {
      name: "Coffee Shops",
      icon: <Coffee className="w-6 h-6" />,
      href: "/guide/coffee-shops",
      color: "text-amber-400",
      bg: "bg-amber-400/10",
    },
    {
      name: "Tea Houses",
      icon: <Utensils className="w-6 h-6" />,
      href: "/guide/tea-houses",
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
    },
    {
      name: "Fast Food",
      icon: <MapPin className="w-6 h-6" />,
      href: "/guide/fast-food",
      color: "text-orange-400",
      bg: "bg-orange-400/10",
    },
    {
      name: "Date Spots",
      icon: <Heart className="w-6 h-6" />,
      href: "/guide/date-spots",
      color: "text-rose-400",
      bg: "bg-rose-400/10",
    },
    {
      name: "Libraries",
      icon: <BookOpen className="w-6 h-6" />,
      href: "/guide/libraries",
      color: "text-blue-400",
      bg: "bg-blue-400/10",
    },
    {
      name: "Beginner's Guide",
      icon: <ExternalLink className="w-6 h-6" />,
      href: "/guide",
      color: "text-cyan-400",
      bg: "bg-cyan-400/10",
    },
  ];

  return (
    <div className="bg-[#0f0f0f] min-h-screen text-zinc-100 font-sans selection:bg-cyan-500/30">
      {/* Navbar */}
      <header className="fixed top-0 w-full z-40 bg-[#0f0f0f]/80 backdrop-blur-md border-b border-zinc-800/50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight hover:opacity-80 transition-opacity"
          >
            FinDito
          </Link>

          <div className="flex items-center gap-6 text-sm font-medium text-zinc-400">
            <Link
              href="/news"
              className="hover:text-cyan-400 transition-colors"
            >
              Changelog
            </Link>
            <Link
              href="/guide"
              className="hover:text-cyan-400 transition-colors"
            >
              Guide
            </Link>

            <div className="h-4 w-[1px] bg-zinc-800"></div>

            <a
              href="https://github.com/adam-ctrlc"
              target="_blank"
              className="hover:text-white transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-20 px-6 max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            The largest collection of <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              local gems
            </span>
            .
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-10">
            Discover the best coffee shops, study spots, and hidden corners in
            your city. Curated by the community, for the community.
          </p>

          {/* Big Search Bar */}
          <SearchBar variant="hero" />

          {/* Quick Actions */}
          <div className="flex justify-center gap-4 mt-8">
            <Link
              href="/guide"
              className="px-6 py-2 bg-white text-black font-semibold rounded-full hover:bg-zinc-200 transition-colors"
            >
              Browse Guide
            </Link>
            <a
              href="https://github.com/adam-ctrlc"
              target="_blank"
              className="px-6 py-2 bg-zinc-800 text-white font-semibold rounded-full hover:bg-zinc-700 transition-colors"
            >
              Contribute
            </a>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-8 text-center">
            Browse Categories
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat) => (
              <Link
                href={cat.href}
                key={cat.name}
                className="group relative p-6 bg-[#161616] border border-zinc-800 hover:border-zinc-700 rounded-xl transition-all hover:translate-y-[-2px] overflow-hidden"
              >
                {/* Hover Glow */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${cat.bg} to-transparent pointer-events-none`}
                ></div>

                <div className="relative flex items-center gap-4">
                  <div
                    className={`p-3 rounded-lg bg-[#202020] border border-zinc-800 ${cat.color} group-hover:text-white transition-colors`}
                  >
                    {cat.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-zinc-200 group-hover:text-white transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-sm text-zinc-500 group-hover:text-zinc-400">
                      Explore curated list
                    </p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-zinc-600 absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-zinc-800/50 pt-12 text-center text-zinc-500 text-sm">
          <p className="mb-4">
            © 2025 FinDito. Open source and community driven.
          </p>
          <div className="flex justify-center gap-6">
            <Link href="/news" className="hover:text-zinc-300">
              Changelog
            </Link>
            <a
              href="https://github.com/adam-ctrlc"
              className="hover:text-zinc-300"
            >
              GitHub
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
