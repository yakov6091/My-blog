import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { posts, users } from "@/db/schema";

type PostPageProps = {
    params: Promise<{ slug: string }>;
};

export default async function PostDetailPage({ params }: PostPageProps) {
    const { slug } = await params;

    const [post] = await db
        .select({
            id: posts.id,
            title: posts.title,
            slug: posts.slug,
            content: posts.content,
            createdAt: posts.createdAt,
            authorName: users.name
        })
        .from(posts)
        .leftJoin(users, eq(posts.userId, users.id))
        .where(eq(posts.slug, slug))
        .limit(1);

    if (!post) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-slate-100 py-10 px-4">
            <article className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
                <Link
                    href="/"
                    className="inline-block text-sm font-medium text-slate-600 hover:text-slate-900 mb-6">
                    ← Back to Feed
                </Link>

                <header className="border-b-2 border-slate-200 pb-4 mb-6">
                    <h1 className="text-3xl font-bold tracking-tight text-slate-800">{post.title}</h1>
                    <div className="mt-2 flex items-center justify-start gap-2 text-sm text-slate-500">
                        <span>By {post.authorName ?? "Unknown Auther"}</span>
                        {post.createdAt && (
                            <>
                                <span>•</span>
                                <time dateTime={post.createdAt.toISOString()}>
                                    {post.createdAt.toLocaleDateString()}
                                </time>
                            </>
                        )}
                    </div>
                </header>

                <div className="text-slate-800 leading-relaxed whitespace-pre-wrap">
                    {post.content}
                </div>
            </article>
        </div>
    );
}