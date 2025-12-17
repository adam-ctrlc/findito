import WikiPage from "@/components/Wiki/WikiPage";
import MarkdownRenderer from "@/components/Wiki/MarkdownRenderer";
import WikiFooter from "@/components/Wiki/WikiFooter";
import fs from "fs";
import path from "path";

export default async function NewsPage() {
  const filePath = path.join(process.cwd(), "src/content/NEWS.md");
  const content = fs.readFileSync(filePath, "utf8");

  const tocItems = [
    { label: "December 2025", id: "december-2025" },
    { label: "November 2025", id: "november-2025" },
  ];

  return (
    <WikiPage tocItems={tocItems}>
      <MarkdownRenderer content={content} />
      <WikiFooter />
    </WikiPage>
  );
}
