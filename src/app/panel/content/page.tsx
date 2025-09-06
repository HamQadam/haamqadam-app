// src/app/panel/content/page.tsx (The Final Container)

/**
 * @file Content Management System Page - Container
 * @description Manages state and logic for the CMS page.
 * @version 5.0.0
 */
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Post } from '@/types';
import ContentPage from './ContentPage.presentational';

// --- MOCK DATA (will be replaced by a hook) ---
const MOCK_POSTS: Post[] = [
    { id: '1', title: { fa: 'معرفی قابلیت‌های جدید پلتفرم' }, status: 'PUBLISHED', createdAt: new Date().toISOString(), author: { id: 'user-1', fullName: { fa: 'سارا رضایی' } } } as any,
    { id: '2', title: { fa: 'راهنمای کامل استفاده از بورد تسک‌ها' }, status: 'DRAFT', createdAt: new Date().toISOString(), author: { id: 'user-2', fullName: { fa: 'علی محمدی' } } } as any,
    { id: '3', title: { fa: 'چرا کار تیمی در همقدم موثرتر است؟' }, status: 'PUBLISHED', createdAt: new Date().toISOString(), author: { id: 'user-1', fullName: { fa: 'سارا رضایی' } } } as any,
];

const ContentPageContainer = () => {
    const router = useRouter();

    // --- STATE MANAGEMENT ---
    const [posts, setPosts] = useState<Post[]>(MOCK_POSTS);
    const [isLoading, setIsLoading] = useState(false);

    // --- EVENT HANDLERS ---
    const handleNewPost = () => {
        router.push('/panel/content/editor/new');
    };

    const handleEditPost = (postId: string) => {
        router.push(`/panel/content/editor/${postId}`);
    };

    const handleDeletePost = (postId: string) => {
        // In a real app, this would show a confirmation modal first.
        if (window.confirm("Are you sure you want to delete this post?")) {
            console.log(`Deleting post ${postId}`);
            // Optimistically update the UI
            setPosts(currentPosts => currentPosts.filter(p => p.id !== postId));
            // Then, call the API: await apiClient.delete(`/posts/${postId}`);
        }
    };

    return (
        <ContentPage
            posts={posts}
            isLoading={isLoading}
            onNewPost={handleNewPost}
            onEditPost={handleEditPost}
            onDeletePost={handleDeletePost}
        />
    );
};

export default ContentPageContainer;