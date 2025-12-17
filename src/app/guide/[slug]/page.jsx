import WikiPage from "@/components/Wiki/WikiPage";
import MarkdownRenderer from "@/components/Wiki/MarkdownRenderer";
import WikiFooter from "@/components/Wiki/WikiFooter";
import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return [
    { slug: "coffee-shops" },
    { slug: "tea-houses" },
    { slug: "fast-food" },
    { slug: "libraries" },
    { slug: "date-spots" },
  ];
}

export default async function DynamicGuidePage({ params }) {
  const { slug } = await params;

  const filePath = path.join(process.cwd(), `src/content/${slug}.md`);

  if (!fs.existsSync(filePath)) {
    notFound();
  }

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
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      tocItems.push({ label, id });
    }
  });

  return (
    <WikiPage tocItems={tocItems}>
      <MarkdownRenderer content={content} />
      <WikiFooter />
    </WikiPage>
  );
}
