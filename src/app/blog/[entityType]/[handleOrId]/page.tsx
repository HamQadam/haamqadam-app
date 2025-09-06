// src/app/blog/[entityType]/[handleOrId]/page.tsx (The Final Container)

/**
 * @file Public Blog Homepage - Container
 * @description Manages state and data for an entity's blog homepage.
 * @version 3.0.0
 */
"use client";

import { useEffect, useState } from "react";
import { EnrichedPost } from '@/types/blog';
import BlogHomePage from './BlogHomePage.presentational';

// MOCK DATA (will be replaced by an API call)
const MOCK_POSTS: EnrichedPost[] = [
    { id: '1', title: { fa: 'معرفی قابلیت‌های جدید پلتفرم همقدم' }, contentBody: 'در این پست به بررسی آخرین ویژگی‌های اضافه شده به پلتفرم از جمله تایم‌لاین‌های تعاملی و مرکز همکاری جدید می‌پردازیم...', author: { fullName: { fa: 'سارا رضایی' } }, createdAt: new Date().toISOString() } as any,
    { id: '2', title: { fa: 'راهنمای کامل استفاده از بورد تسک‌ها' }, contentBody: 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ...', author: { fullName: { fa: 'علی محمدی' } }, createdAt: new Date().toISOString() } as any,
    { id: '3', title: { fa: 'چرا کار تیمی در همقدم متفاوت است؟' }, contentBody: 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ...', author: { fullName: { fa: 'سارا رضایی' } }, createdAt: new Date().toISOString() } as any,
];
const MOCK_OWNER_NAME = "پروژه آلفا"; // This would be fetched based on URL params

const BlogHomeContainer = () => {
    const [featuredPost, setFeaturedPost] = useState<EnrichedPost | null>(null);
    const [latestPosts, setLatestPosts] = useState<EnrichedPost[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate fetching data
        setTimeout(() => {
            setFeaturedPost(MOCK_POSTS[0] || null);
            setLatestPosts(MOCK_POSTS.slice(1));
            setIsLoading(false);
        }, 500);
    }, []);

    return (
        <BlogHomePage
            ownerName={MOCK_OWNER_NAME}
            featuredPost={featuredPost}
            latestPosts={latestPosts}
            isLoading={isLoading}
        />
    );
};

export default BlogHomeContainer;