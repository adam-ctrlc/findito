import WikiPage from "@/components/Wiki/WikiPage";
import MarkdownRenderer from "@/components/Wiki/MarkdownRenderer";
import WikiFooter from "@/components/Wiki/WikiFooter";
import fs from "fs";
import path from "path";

export default async function GuidePage() {
  const filePath = path.join(process.cwd(), "src/content/GUIDE.md");
  const content = fs.readFileSync(filePath, "utf8");

  // Extract H2 headings for TOC
  const tocItems = [];
  const lines = content.split("\n");
  lines.forEach((line) => {
    const match = line.match(/^##\s+(.+)$/);
    if (match) {
      const label = match[1].trim();
      const id = label
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-") // Simple slugify to match rehype-slug default
        .replace(/^-|-$/g, "");
      tocItems.push({ label, id });
    }
  });

  return (
    <WikiPage tocItems={tocItems}>
      <div
        className="prose prose-invert prose-zinc max-w-none 
          prose-headings:scroll-mt-24 prose-headings:font-bold prose-headings:text-white
          prose-h1:text-4xl prose-h1:mb-8 prose-h1:tracking-tight
          prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4 prose-h2:flex prose-h2:items-center prose-h2:gap-2
          prose-a:text-cyan-400 prose-a:no-underline hover:prose-a:underline
          prose-ul:space-y-1 prose-li:my-0 prose-li:leading-relaxed prose-li:text-zinc-400
          text-zinc-400"
      >
        <MarkdownRenderer content={content} />
        <WikiFooter />
      </div>
    </WikiPage>
  );
}
