'use server'

import { auth } from "@/lib/auth";
import { db } from "@/db";
import { posts } from "@/db/schema";
import { insertPostSchema } from "@/db/zod";
import { and, desc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from 'zod';

interface PostData {
    title: string,
    content: string,
    slug: string,
}

// Get all posts (sorted by newest first)
export async function getAllPosts() {
    try {
        const allPosts = await db
            .select()
            .from(posts)
            .orderBy(desc(posts.createdAt));

        return { success: true, data: allPosts };
    } catch (err) {
        console.error('Error fetching posts:', err);
        return { success: false, error: 'Failed to fetch posts' };
    }
};

// Get a single post by its URL slug
export async function getPostBySlug(slug: string) {
    try {
        const [post] = await db
            .select()
            .from(posts)
            .where(eq(posts.slug, slug))
            .limit(1);

        if (!post) {
            return { success: false, error: 'Post not found' };
        }

        return { success: true, data: post };
    } catch (err) {
        console.error('Error fetching post by slug:', err);
        return { success: false, error: 'Failed to fetch post' };
    }
};

// Create new post
export async function createPost(formData: FormData) {
    const session = await auth();

    if (!session?.user?.id) {
        return { success: false, error: 'You must be logged in to create a post.' };
    }

    const rawData = {
        title: formData.get('title')?.toString() || '',
        slug: formData.get('slug')?.toString() || '',
        content: formData.get('content')?.toString() || '',
        // userId: formData.get('userId')?.toString() || '', // pass a temporary user ID
        userId: session?.user?.id
    };

    // Validate input with Zod using safeParse
    const validationResult = insertPostSchema.safeParse(rawData);

    // If validation fails, retrun error back to the UI
    if (!validationResult.success) {
        console.error('❌ Zod Validation Failed:', validationResult.error.flatten())
        const flattened = z.flattenError(validationResult.error);

        return {
            success: false,
            errors: flattened.fieldErrors,
        };
    }
    // Database Insertion 
    try {
        await db.insert(posts).values(validationResult.data);

        // Refresh the home page cache
        try {
            revalidatePath('/');
        } catch (err) {
            // Safe to ignore when running via standalone terminal test scripts
        }

        return { success: true };

    } catch (error) {
        console.error('Error creating post:', error);
        return { success: false, error: 'Database insert failed' };
    }
};

// Update an exisiting post
export async function updatePost(id: string, data: PostData) {
    const session = await auth();
    if (!session?.user?.id) {
        return { success: false, error: 'You must be logged in to edit a post.' };
    }

    try {
        await db
            .update(posts)
            .set({
                title: data.title,
                content: data.content,
                slug: data.slug,
                updatedAt: new Date(),
            })
            .where(and(eq(posts.id, id), eq(posts.userId, session.user.id)))
            .returning({ id: posts.id });

        revalidatePath('/'); // Clears the cache for your root URL
        revalidatePath(`/posts/${data.content}`); // Clears the cache for that specific post's dedicated page 

        return { success: true };

    } catch (error) {
        console.error('Error updating post:', error);
        return { success: false, error: 'Failed to update post' };
    }
};

export async function deletePost(id: string) {
    const session = await auth();

    if (!session?.user?.id) {
        return { success: false, error: 'You must be logged in to delete a post.' };
    }
    try {
        const deleted = await db
            .delete(posts)
            .where(and(eq(posts.id, id), eq(posts.userId, session.user.id)))
            .returning({ id: posts.id });

        if (deleted.length === 0) {
            return { success: false, error: 'Post not found or unauthorized' };
        }

        try {
            revalidatePath('/');
        } catch (e) {
            // Safe fallback for standalone scripts
        }
        return { success: true };
    } catch (error) {
        console.error('Error deleting post:', error);
        return { success: false, error: 'Failed to delete post' };
    }
};