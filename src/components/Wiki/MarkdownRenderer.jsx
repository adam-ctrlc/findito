"use client";

import ReactMarkdown from "react-markdown";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

export default function MarkdownRenderer({ content }) {
  return (
    <div className="prose prose-invert prose-zinc max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug]}
        components={{
          // H1: Large, bold, white
          h1: ({ node, ...props }) => (
            <h1
              className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-8 pb-4 border-b border-zinc-800"
              {...props}
            />
          ),

          // H2: Section Headers with Cyan Hash
          h2: ({ node, ...props }) => (
            <h2
              className="text-2xl md:text-3xl font-bold text-white mt-6 mb-4 flex items-center gap-2 group cursor-pointer"
              {...props}
            >
              <span className="text-cyan-400 opacity-80 group-hover:opacity-100 transition-opacity">
                #
              </span>
              {props.children}
            </h2>
          ),

          // H3: Sub-sections
          h3: ({ node, ...props }) => (
            <h3
              className="text-xl font-semibold text-zinc-100 mt-8 mb-3"
              {...props}
            />
          ),

          // Paragraphs: Ensure spacing
          p: ({ node, ...props }) => (
            <p className="text-zinc-400 leading-relaxed" {...props} />
          ),

          // Lists: Standard bullet points
          ul: ({ node, ...props }) => (
            <ul
              className="space-y-1 mt-2 mb-6 list-disc pl-6 marker:text-zinc-500"
              {...props}
            />
          ),

          // List Items: Simple and clean
          li: ({ node, ...props }) => (
            <li className="text-zinc-300 pl-1 leading-relaxed" {...props} />
          ),

          // Bold: White for emphasis
          strong: ({ node, ...props }) => (
            <strong className="text-white font-bold" {...props} />
          ),

          // Links: FMHY specific blue
          a: ({ node, ...props }) => (
            <a
              className="text-blue-400 no-underline hover:underline font-medium transition-colors"
              {...props}
            />
          ),

          // Blockquotes: Admonition style (Emerald/Teal) - Centered
          blockquote: ({ node, ...props }) => (
            <blockquote
              className="my-4 border-[0.5px] border-emerald-400 rounded-md bg-emerald-500/10 px-6 py-3 text-zinc-200 w-fit mx-auto"
              {...props}
            />
          ),

          // Code: Inline code styling
          code: ({ node, inline, ...props }) =>
            inline ? (
              <code
                className="bg-zinc-800 px-1.5 py-0.5 rounded text-sm text-zinc-200 font-mono"
                {...props}
              />
            ) : (
              <code
                className="block bg-[#161616] p-4 rounded-lg overflow-x-auto text-sm my-4 border border-zinc-800"
                {...props}
              />
            ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
