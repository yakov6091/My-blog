import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { posts } from "@/db/schema";
import { auth } from "@/lib/auth";
import EditPostForm from "./EditPostForm";

type EditPostPageProps = {
    params: Promise<{ slug: string }>,
};

export default async function EditPostPage({ params }: EditPostPageProps) {
    const session = await auth();
    if (!session?.user?.id) {
        redirect('/login');
    }

    const { slug } = await params;

    const [post] = await db
        .select({
            id: posts.id,
            title: posts.title,
            slug: posts.slug,
            content: posts.content,
            userId: posts.userId,
        })
        .from(posts)
        .where(eq(posts.slug, slug))
        .limit(1);

    if (!post) {
        notFound();
    }

    if (post.userId !== session.user.id) {
        redirect(`/posts/${post.slug}`);
    }

    return (
        <div className="min-h-screen bg-slate-100 py-10 px-4">
            <div className="max-w-2xl mx-auto">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">Edit Post</h1>
                        <p className="text-sm text-slate-600 mt-1">Update your post details.</p>
                    </div>
                    <Link
                        href={`/posts/${post.slug}`}
                        className="text-sm font-medium text-slate-600 hover:text-slate-900"
                    >
                        ← Back to Post
                    </Link>
                </div>

                <EditPostForm post={post} />
            </div>
        </div>
    )
}