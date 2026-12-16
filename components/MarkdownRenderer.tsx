import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type MarkdownRendererProps = {
    content: string,
};

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
    return (
        <div className="space-y-4 text-slate-700 leading-relaxed break-words">
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                    h1: ({ children }) => (
                        <h1 className="text-2xl font-bold text-slate-800 mt-6 mb-3">{children}</h1>
                    ),
                    h2: ({ children }) => (
                        <h2 className="text-xl font-bold text-slate-800 mt-6 mb-2">{children}</h2>
                    ),
                    h3: ({ children }) => (
                        <h3 className="text-lg font-semibold text-slate-800 mt-5 mb-2">{children}</h3>
                    ),
                    p: ({ children }) => <p className="my-3 leading-7">{children}</p>,
                    ul: ({ children }) => (
                        <ul className="list-disc pl-6 my-3 space-y-1.5">{children}</ul>
                    ),
                    ol: ({ children }) => (
                        <ol className="list-decimal pl-6 my-3 space-y-1.5">{children}</ol>
                    ),
                    li: ({ children }) => <li className="leading-7">{children}</li>,
                    blockquote: ({ children }) => (
                        <blockquote className="border-l-4 border-blue-500 bg-slate-50 pl-4 py-1 my-4 italic text-slate-600">
                            {children}
                        </blockquote>
                    ),
                    code: ({ className, children }) => {
                        const isBlock = Boolean(className);
                        if (!isBlock) {
                            return (
                                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-sm text-rose-600">
                                    {children}
                                </code>
                            );
                        }
                        return (
                            <code className="block overflow-x-auto rounded-lg bg-slate-800 p-4 font-mono text-sm text-slate-100 my-4">
                                {children}
                            </code>
                        );
                    },
                    a: ({ href, children }) => (
                        <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 underline hover:text-blue-800"
                        >
                            {children}
                        </a>
                    ),
                }}
            >
                {content}
            </ReactMarkdown>
        </div>
    );
}