/**
 * @file Public Blog Homepage for a specific entity.
 * This page serves as the main landing area for an entity's blog, showcasing featured posts.
 * @version 1.0.0
 */

"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useAppContext } from "@/context/AppContext";
import { Post } from '@/types';
import LoadingComponent from "@/components/organisms/LoadingComponent";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";
// import SectionCard from "@/components/organisms/SectionCard";

const BlogHomePage = () => {
    const { apiClient } = useAppContext();
    const params = useParams();
    const { entityType, handleOrId } = params;
    const [featuredPosts, setFeaturedPosts] = useState<Post[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // const fetchBlogData = async () => {
        //     if (!entityType || !handleOrId) return;
        //     try {
        //         setIsLoading(true);
        //         // Fetch latest or featured posts for the blog's main page
        //         const posts = await apiClient.getPosts({
        //             parentEntityType: entityType,
        //             parentEntityId: handleOrId,
        //             limit: 3 // Example: fetch only 3 featured posts
        //         }) as Post[];
        //         setFeaturedPosts(posts);
        //     } catch (error) {
        //         console.error("Failed to fetch blog data:", error);
        //     } finally {
        //         setIsLoading(false);
        //     }
        // };

        // Mocking for now
        setFeaturedPosts([
            { id: '1', title: { fa: 'معرفی قابلیت‌های جدید پلتفرم', en: '', ar: '' }, contentBody: 'در این پست به بررسی آخرین ویژگی‌های اضافه شده به پلتفرم می‌پردازیم...', author: { fullName: { fa: 'سارا رضایی' } } } as Post,
        ]);
        setIsLoading(false);
        // fetchBlogData();

    }, [apiClient, entityType, handleOrId]);

    if (isLoading) return <LoadingComponent />;

    return (
        <div>
            <div className="text-center mb-12">
                <h1 className="text-5xl font-black gradient-text">بلاگ پروژه آلفا</h1>
                <p className="text-xl mt-4 text-text-secondary">آخرین اخبار، آموزش‌ها و به‌روزرسانی‌ها</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredPosts.map(post => (
                    <Link key={post.id} href={`/${entityType}/${handleOrId}/blog/${post.id}`} className="section-card !p-6 flex flex-col hover:border-primary transition-colors hover:-translate-y-2">
                        <h3 className="text-2xl font-bold mb-3">{post.title.fa}</h3>
                        <p className="text-text-secondary mb-4 flex-grow">{post.contentBody.substring(0, 100)}...</p>
                        <div className="flex items-center justify-between text-sm text-text-secondary mt-auto">
                            <span>نویسنده: {post.author.fullName.fa}</span>
                            <span className="flex items-center gap-1">ادامه مطلب <Icon name="ArrowLeft" className="w-4 h-4 rtl:rotate-180"/></span>
                        </div>
                    </Link>
                ))}
            </div>
            <div className="text-center mt-12">
                <Link href={`/${entityType}/${handleOrId}/blog/posts`} className="special-button">
                    مشاهده تمام پست‌ها
                </Link>
            </div>
        </div>
    );
};

export default BlogHomePage;