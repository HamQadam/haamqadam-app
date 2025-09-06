// src/app/blog/[entityType]/[handleOrId]/blog/[postSlug]/page.tsx (The Final Container)

/**
 * @file Single Post Page - Container
 * @description Manages state and data fetching for a single blog post.
 * @version 1.0.0
 */
"use client";

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { EnrichedPost } from '@/types/blog';
import SinglePostPage from './SinglePostPage.presentational';

// MOCK DATA - In a real app, this would be an API call
const MOCK_POSTS: EnrichedPost[] = [
    { id: '1', title: { fa: 'معرفی قابلیت‌های جدید پلتفرم همقدم' }, contentBody: 'در این پست به بررسی آخرین ویژگی‌های اضافه شده به پلتفرم از جمله تایم‌لاین‌های تعاملی و مرکز همکاری جدید می‌پردازیم...', author: { fullName: { fa: 'سارا رضایی' } }, createdAt: new Date().toISOString() } as any,
    { id: '2', title: { fa: 'راهنمای کامل استفاده از بورد تسک‌ها' }, contentBody: 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ...', author: { fullName: { fa: 'علی محمدی' } }, createdAt: new Date().toISOString() } as any,
    { id: '3', title: { fa: 'چرا کار تیمی در همقدم متفاوت است؟' }, contentBody: 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ...', author: { fullName: { fa: 'سارا رضایی' } }, createdAt: new Date().toISOString() } as any,
];

const SinglePostContainer = () => {
    const params = useParams();
    const postSlug = params.postSlug as string; // Or post ID

    const [post, setPost] = useState<EnrichedPost | null>(null);
    const [relatedPosts, setRelatedPosts] = useState<EnrichedPost[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (postSlug) {
            // Simulate fetching the main post and related posts
            setTimeout(() => {
                const foundPost = MOCK_POSTS.find(p => p.id === postSlug); // Or match by slug
                if (foundPost) {
                    setPost(foundPost);
                    // Filter out the current post to find related ones (simple logic for now)
                    setRelatedPosts(MOCK_POSTS.filter(p => p.id !== postSlug).slice(0, 3));
                }
                setIsLoading(false);
            }, 500);
        }
    }, [postSlug]);

    return (
        <SinglePostPage
            post={post as EnrichedPost}
            relatedPosts={relatedPosts}
            isLoading={isLoading}
        />
    );
};

export default SinglePostContainer;