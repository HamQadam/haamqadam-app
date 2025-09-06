// src/app/blog/[entityType]/[handleOrId]/blog/posts/page.tsx (The Final Container)

/**
 * @file Blog List Page - Container
 * @description Manages state and data fetching for the blog list page.
 * @version 1.0.0
 */
"use client";

import { useState, useEffect } from 'react';
import { EnrichedPost } from '@/types/blog';
import BlogListPage from './BlogListPage.presentational';

// MOCK DATA (This will be replaced by an API call)
const MOCK_POSTS: EnrichedPost[] = [
    {
        id: 'post-1', title: { fa: 'همقدم: انقلابی در همکاری تیمی' },
        author: { id: 'user-1', fullName: { fa: 'سارا رضایی' } },
        createdAt: new Date(2025, 8, 5).toISOString(),
        coverImageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1600',
        tags: [{ id: 'tag-1', name: { fa: 'معرفی' }, slug: 'introduction' }],
        excerpt: { fa: 'در این پست، به معرفی فلسفه و اهداف اصلی پلتفرم همقدم می‌پردازیم و نشان می‌دهیم چگونه می‌تواند به تیم شما کمک کند...' },
        readingTimeMinutes: 5
    } as any,
    {
        id: 'post-2', title: { fa: 'راهنمای جامع تایم‌لاین‌ها' },
        author: { id: 'user-2', fullName: { fa: 'علی محمدی' } },
        createdAt: new Date(2025, 8, 2).toISOString(),
        coverImageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1600',
        tags: [{ id: 'tag-2', name: { fa: 'آموزش' }, slug: 'tutorial' }],
        excerpt: { fa: 'تایم‌لاین‌ها یکی از قدرتمندترین ابزارهای همقدم هستند. در این راهنما، تمام قابلیت‌های آن را با هم مرور می‌کنیم.' },
        readingTimeMinutes: 8
    } as any,
    // Add more mock posts here...
];

const BlogListContainer = () => {
    const [posts, setPosts] = useState<EnrichedPost[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate fetching data from an API
        setTimeout(() => {
            setPosts(MOCK_POSTS);
            setIsLoading(false);
        }, 500);
    }, []);

    const featuredPost = posts.length > 0 ? posts[0] : undefined;
    const otherPosts = posts.length > 1 ? posts.slice(1) : [];

    return (
        <BlogListPage
            featuredPost={featuredPost}
            posts={otherPosts}
            isLoading={isLoading}
        />
    );
};

export default BlogListContainer;