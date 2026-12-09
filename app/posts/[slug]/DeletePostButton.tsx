'use client'

import { useState } from "react";
import { useRouter } from "next/navigation";
import { deletePost } from "@/actions/post";

export default function DeletePostButton({ postId }: { postId: string }) {
    const router = useRouter();
    const [isDeleting, setIsDeleting] = useState(false);
    const [error, setError] = useState('');

    async function handleDelete() {
        setIsDeleting(true);
        setError('');

        const result = await deletePost(postId);

        if (!result.success) {
            setError(result.error || 'Failed to delete post.');
            setIsDeleting(false);
            return;
        }

        router.push('/');
        router.refresh();
    }

    return (
        <div className="inline-flex flex-col items-end">
            <button
                type="button"
                onClick={handleDelete}
                disabled={isDeleting}
                className="rounded-lg border border-red-200 bg-red-100 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-300 hover:text-black disabled:opacity-50 cursor-pointer"

            >
                {isDeleting ? 'Deleting...' : 'Delete'}
            </button>
            {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
        </div>
    );

}