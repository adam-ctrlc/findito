import Link from "next/link";
import fs from "fs";
import path from "path";
import { Search, ArrowLeft } from "lucide-react";

// Read all markdown files and build searchable content
function getSearchableContent() {
  const contentDir = path.join(process.cwd(), "src/content");
  const files = fs
    .readdirSync(contentDir)
    .filter((file) => file.endsWith(".md"));

  const content = [];

  files.forEach((file) => {
    const filePath = path.join(contentDir, file);
    const fileContent = fs.readFileSync(filePath, "utf8");
    const slug = file.replace(".md", "").toLowerCase();

    // Get the title from the first H1
    const titleMatch = fileContent.match(/^#\s+(.+)$/m);
    const title = titleMatch ? titleMatch[1] : slug;

    // Get category from filename
    const category =
      slug === "guide" ? "General" : slug === "news" ? "General" : "Discovery";

    // Determine the href
    const href =
      slug === "guide"
        ? "/guide"
        : slug === "news"
        ? "/news"
        : `/guide/${slug}`;

    // Add the main page entry
    content.push({
      title,
      description: `Browse ${title}`,
      href,
      category,
      content: fileContent.toLowerCase(),
    });

    // Parse list items as individual entries
    const listItemRegex = /^\*?\s*-?\s*\[([^\]]+)\]\([^)]+\)\s*-?\s*(.*)$/gm;
    let match;
    while ((match = listItemRegex.exec(fileContent)) !== null) {
      content.push({
        title: match[1],
        description: match[2].trim() || `Listed in ${title}`,
        href,
        category: title,
        content: `${match[1]} ${match[2]}`.toLowerCase(),
      });
    }
  });

  return content;
}

export default async function SearchPage({ searchParams }) {
  const params = await searchParams;
  const query = params.q || "";
  const searchableContent = getSearchableContent();

  const results = query
    ? searchableContent.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.description.toLowerCase().includes(query.toLowerCase()) ||
          item.content.includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-zinc-100 px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-zinc-500 hover:text-cyan-400 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <h1 className="text-3xl font-bold mb-2">Search Results</h1>
        <p className="text-zinc-500 mb-8">
          {query ? `Showing results for "${query}"` : "Enter a search term"}
        </p>

        {results.length > 0 ? (
          <div className="space-y-4">
            {results.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className="block p-4 bg-[#161616] border border-zinc-800 rounded-lg hover:border-zinc-700 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-zinc-400">{item.description}</p>
                  </div>
                  <span className="text-xs px-2 py-1 bg-zinc-800 text-zinc-400 rounded shrink-0 ml-4">
                    {item.category}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : query ? (
          <div className="text-center py-12">
            <Search className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
            <p className="text-zinc-500">No results found for "{query}"</p>
            <p className="text-sm text-zinc-600 mt-2">
              Try searching for coffee, library, or date spots
            </p>
          </div>
        ) : (
          <div className="text-center py-12">
            <Search className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
            <p className="text-zinc-500">Enter a search term to find places</p>
          </div>
        )}
      </div>
    </div>
  );
}
