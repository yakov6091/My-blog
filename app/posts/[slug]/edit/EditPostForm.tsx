'use client'

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updatePost } from "@/actions/post";

type PostData = {
    id: string,
    title: string,
    slug: string,
    content: string,
}

type FormState = {
    isSubmitting: boolean,
    error: string,
}

export default function EditPostForm({ post }: { post: PostData }) {
    const router = useRouter();
    const [title, setTitle] = useState(post.title);
    const [slug, setSlug] = useState(post.slug);
    const [content, setContent] = useState(post.content);
    const [formState, setFormState] = useState<FormState>({
        isSubmitting: false,
        error: ''
    });

    function formatSlug(value: string) {
        return value
            .toLowerCase()
            .trim()
            .replace(/\s+/g, '-')         // spaces -> hyphens
            .replace(/[^a-z0-9-]/g, '')   // strip invalid URL characters
            .replace(/-+/g, '-')         // collapse multiple hyphens
            .replace(/^-+|-+$/g, '');     // trim leading/trailing hyphens
    }

    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        setFormState({ isSubmitting: true, error: '' });

        const cleanSlug = formatSlug(slug);

        const result = await updatePost(post.id, {
            title: title.trim(),
            slug: cleanSlug,
            content: content.trim(),
        });

        if (!result.success) {
            setFormState({
                isSubmitting: false,
                error: result.error || 'Failed to update post.'
            });
            return;
        }

        router.push(`/posts/${cleanSlug}`);
        router.refresh();
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-5"
        >
            {formState.error && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    {formState.error}
                </div>
            )}

            <div>
                <label htmlFor="title" className="block text-sm font-medium text-slate-700 mb-1">
                    Title
                </label>
                <input
                    id="title"
                    name="title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                />
            </div>

            <div>
                <label htmlFor="slug" className="block text-sm font-medium text-slate-700 mb-1">
                    Slug (URL path)
                </label>
                <input
                    id="slug"
                    name="slug"
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    required
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 font-mono text-sm focus:border-blue-500 focus:outline-none"
                />
            </div>

            <div>
                <label htmlFor="content" className="block text-sm font-medium text-slate-700 mb-1">
                    Content
                </label>
                <textarea
                    id="content"
                    name="content"
                    rows={8}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    required
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                />
            </div>

            <div className="flex justify-end pt-2">
                <button
                    type="submit"
                    disabled={formState.isSubmitting}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
                >
                    {formState.isSubmitting ? 'Saving...' : 'Save Changes'}
                </button>
            </div>
        </form>
    );
}