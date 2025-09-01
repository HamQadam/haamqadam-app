/**
 * @file Public Blog Homepage for a specific entity.
 * @version 2.0.0
 * @description A beautiful, modern landing page for an entity's blog.
 */
"use client";

import { useEffect, useState } from "react";
import { Post } from '@/types';
import LoadingComponent from "@/components/organisms/LoadingComponent";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";
import UserAvatar from "@/components/atoms/UserAvatar";

const BlogHomePage = () => {
    const [featuredPost, setFeaturedPost] = useState<Post | null>(null);
    const [latestPosts, setLatestPosts] = useState<Post[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Mock data
        const mockData: Post[] = [
            { id: '1', title: { fa: 'معرفی قابلیت‌های جدید پلتفرم همقدم' }, contentBody: 'در این پست به بررسی آخرین ویژگی‌های اضافه شده به پلتفرم از جمله تایم‌لاین‌های تعاملی و مرکز همکاری جدید می‌پردازیم...', author: { fullName: { fa: 'سارا رضایی' } }, createdAt: new Date().toISOString() } as any,
            { id: '2', title: { fa: 'راهنمای کامل استفاده از بورد تسک‌ها' }, contentBody: 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ...', author: { fullName: { fa: 'علی محمدی' } }, createdAt: new Date().toISOString() } as any,
            { id: '3', title: { fa: 'چرا کار تیمی در همقدم متفاوت است؟' }, contentBody: 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ...', author: { fullName: { fa: 'سارا رضایی' } }, createdAt: new Date().toISOString() } as any,
        ];
        setFeaturedPost(mockData[0]);
        setLatestPosts(mockData.slice(1));
        setIsLoading(false);
    }, []);

    if (isLoading) return <LoadingComponent />;

    return (
        <div className="max-w-6xl mx-auto">
            <header className="text-center my-12">
                <h1 className="text-5xl md:text-7xl font-black gradient-text p-2">بلاگ پروژه آلفا</h1>
                <p className="text-xl mt-4 text-muted-foreground">آخرین اخبار، آموزش‌ها و به‌روزرسانی‌ها</p>
            </header>

            {/* Featured Post */}
            {featuredPost && (
                <article className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-16">
                    <div className="rounded-2xl overflow-hidden shadow-2xl">
                        <img src={`https://picsum.photos/seed/${featuredPost.id}/800/600`} alt={featuredPost.title.fa || ''} className="w-full h-full object-cover" />
                    </div>
                    <div>
                        <p className="font-semibold text-primary mb-2">پست ویژه</p>
                        <h2 className="text-4xl font-bold text-foreground mb-4">{featuredPost.title.fa}</h2>
                        <p className="text-lg text-muted-foreground mb-6">{featuredPost.contentBody}</p>
                        <Link href={`/blog/project/alpha/blog/${featuredPost.id}`} className="btn-primary">
                            ادامه مطلب
                        </Link>
                    </div>
                </article>
            )}

            {/* Latest Posts */}
            <h3 className="text-3xl font-bold border-b border-border pb-4 mb-8">آخرین پست‌ها</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {latestPosts.map(post => (
                    <Link key={post.id} href={`/blog/project/alpha/blog/${post.id}`} className="flex flex-col group">
                        <div className="rounded-2xl overflow-hidden mb-4 shadow-lg transition-transform group-hover:scale-105">
                            <img src={`https://picsum.photos/seed/${post.id}/600/400`} alt={post.title.fa || ''} className="w-full h-full object-cover" />
                        </div>
                        <h4 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">{post.title.fa}</h4>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-auto">
                            <UserAvatar user={post.author} size="sm" />
                            <span>{post.author.fullName.fa}</span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default BlogHomePage;