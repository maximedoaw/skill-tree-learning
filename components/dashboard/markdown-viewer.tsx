"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.min.css";

interface MarkdownViewerProps {
    content: string;
}

export function MarkdownViewer({ content }: MarkdownViewerProps) {
    return (
        <article className="prose prose-lg prose-slate max-w-none
            prose-headings:font-black prose-headings:tracking-tight prose-headings:text-gray-900
            prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4 prose-h2:pb-3 prose-h2:border-b prose-h2:border-gray-100
            prose-h3:text-lg prose-h3:mt-8 prose-h3:mb-3 prose-h3:text-blue-900
            prose-p:text-gray-600 prose-p:leading-relaxed prose-p:font-medium
            prose-strong:text-gray-900 prose-strong:font-black
            prose-em:text-blue-700 prose-em:font-semibold prose-em:not-italic
            prose-a:text-blue-600 prose-a:no-underline prose-a:font-bold hover:prose-a:underline
            prose-blockquote:border-l-4 prose-blockquote:border-blue-500 prose-blockquote:bg-blue-50/50 prose-blockquote:rounded-r-2xl prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:not-italic prose-blockquote:text-blue-900 prose-blockquote:font-medium
            prose-code:bg-slate-100 prose-code:text-blue-700 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-lg prose-code:text-sm prose-code:font-bold prose-code:before:content-none prose-code:after:content-none
            prose-pre:bg-slate-900 prose-pre:rounded-2xl prose-pre:shadow-xl prose-pre:border prose-pre:border-slate-700/50
            prose-li:text-gray-600 prose-li:font-medium prose-li:marker:text-blue-500
            prose-table:border-collapse prose-th:bg-slate-50 prose-th:text-left prose-th:font-black prose-th:text-gray-900 prose-td:border-t prose-td:border-gray-100
            prose-img:rounded-2xl prose-img:shadow-lg
        ">
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeHighlight]}
            >
                {content}
            </ReactMarkdown>
        </article>
    );
}
