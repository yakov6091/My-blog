'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createPost } from '@/actions/post';

type FieldErrors = {
    title?: string[];
    slug?: string[];
    content?: string[];
};

type FormState = {
    isSubmitting: boolean;
    fieldErrors: FieldErrors;
    generalError: string;
};

const INITIAL_FORM_STATE: FormState = {
    isSubmitting: false,
    fieldErrors: {},
    generalError: '',
};

function generateSlug(text: string) {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-');
}

export default function CreatePostForm() {
    const router = useRouter();
    const [title, setTitle] = useState('');
    const [slug, setSlug] = useState('');
    const [autoSyncSlug, setAutoSyncSlug] = useState(true);
    const [content, setContent] = useState('');
    const [formState, setFormState] = useState<FormState>(INITIAL_FORM_STATE);

    function handleTitleChange(value: string) {
        setTitle(value);
        if (autoSyncSlug) {
            setSlug(generateSlug(value));
        }
    }

    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        setFormState({
            isSubmitting: true,
            fieldErrors: {},
            generalError: '',
        });

        const formData = new FormData();
        formData.append('title', title);
        formData.append('slug', slug);
        formData.append('content', content);

        const result = await createPost(formData);

        if (!result.success) {
            setFormState({
                isSubmitting: false,
                fieldErrors: 'errors' in result && result.errors ? result.errors : {},
                generalError: 'error' in result && result.error ? result.error : '',
            });
            return;
        }

        router.push('/');
        router.refresh();
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-5"
        >
            {formState.generalError && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    {formState.generalError}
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
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="My Awesome Post"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                />
                {formState.fieldErrors.title?.[0] && (
                    <p className="mt-1 text-xs text-red-600">{formState.fieldErrors.title[0]}</p>
                )}
            </div>

            <div>
                <div className="flex items-center justify-between mb-1">
                    <label htmlFor="slug" className="block text-sm font-medium text-slate-700">
                        Slug (URL path)
                    </label>
                    <button
                        type="button"
                        onClick={() => {
                            const next = !autoSyncSlug;
                            setAutoSyncSlug(next);
                            if (next) {
                                setSlug(generateSlug(title));
                            }
                        }}
                        className="text-xs font-medium text-blue-600 hover:text-blue-700 cursor-pointer"
                    >
                        {autoSyncSlug ? 'Auto-sync: ON' : 'Sync from title'}
                    </button>
                </div>
                <input
                    id="slug"
                    name="slug"
                    type="text"
                    value={slug}
                    onChange={(e) => {
                        setAutoSyncSlug(false);
                        setSlug(e.target.value);
                    }}
                    placeholder="my-awesome-post"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 font-mono text-sm focus:border-blue-500 focus:outline-none"
                />
                {formState.fieldErrors.slug?.[0] && (
                    <p className="mt-1 text-xs text-red-600">{formState.fieldErrors.slug[0]}</p>
                )}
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
                    placeholder="Write your post content here..."
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                />
                {formState.fieldErrors.content?.[0] && (
                    <p className="mt-1 text-xs text-red-600">{formState.fieldErrors.content[0]}</p>
                )}
            </div>

            <div className="flex justify-end gap-3 pt-2">
                <button
                    type="submit"
                    disabled={formState.isSubmitting}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
                >
                    {formState.isSubmitting ? 'Publishing...' : 'Publish Post'}
                </button>
            </div>
        </form>
    );
}