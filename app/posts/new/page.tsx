import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/auth";
import CreatePostForm from "./CreatePostForm";

export default async function NewPostPage() {
    const session = await auth();

    if (!session?.user) {
        redirect('/login');
    }

    return (
        <div className="min-h-screen bg-slate-100 py-10 px-4">
            <div className="max-w-2xl mx-auto">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-700">Create New Post</h1>
                        <p className="text-sm text-slate-500 mt-1">Publish a new article to your blog.</p>
                    </div>
                    <Link
                        href={"/"}
                        className="text-sm font-medium text-slate-600 hover:text-slate-700"
                    >
                        ← Back to Feed
                    </Link>
                </div>

                <CreatePostForm />
            </div>
        </div>
    );
}