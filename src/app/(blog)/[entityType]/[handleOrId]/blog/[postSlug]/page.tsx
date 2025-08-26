/**
 * @file Single Blog Post Page.
 * Displays the full content of a specific blog post, including author details and a comment section.
 * @version 1.0.0
 */

"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useAppContext } from "@/context/AppContext";
import { Post } from '@/types';
import LoadingComponent from "@/components/organisms/LoadingComponent";
// import Icon from "@/components/atoms/Icon";
import SectionCard from "@/components/organisms/SectionCard";

const SinglePostPage = () => {
    const { apiClient } = useAppContext();
    const params = useParams();
    const { postSlug } = params;

    const [post, setPost] = useState<Post | null>(null);
    // const [comments, setComments] = useState<Comment[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // const fetchPostData = async () => {
        //     if (!postSlug) return;
        //     try {
        //         setIsLoading(true);
        //         const postData = await apiClient.getPost(postSlug) as Post;
        //         setPost(postData);
        //         // const postComments = await apiClient.getComments({ parentEntityType: 'POST', parentEntityId: postSlug });
        //         // setComments(postComments);
        //     } catch (error) {
        //         console.error("Failed to fetch post data:", error);
        //     } finally {
        //         setIsLoading(false);
        //     }
        // };
        // fetchPostData();
        // Mocking for now
        setPost({ id: '1', title: { fa: 'معرفی قابلیت‌های جدید پلتفرم', en: '', ar: '' }, contentBody: '<h2>این یک عنوان تستی است</h2><p>اینجا محتوای کامل مقاله قرار می‌گیرد. این محتوا می‌تواند شامل تگ‌های HTML مختلفی باشد که از یک ویرایشگر متن غنی (Rich Text Editor) تولید شده است.</p>', author: { fullName: { fa: 'سارا رضایی' } }, createdAt: new Date().toISOString() } as Post);
        setIsLoading(false);


    }, [apiClient, postSlug]);

    if (isLoading) return <LoadingComponent />;
    if (!post) return <div>پست مورد نظر یافت نشد.</div>;

    return (
        <article className="max-w-4xl mx-auto">
            {/* Post Header */}
            <div className="mb-8">
                <h1 className="text-5xl font-black leading-tight mb-4">{post.title.fa}</h1>
                <div className="flex items-center gap-4 text-text-secondary">
                    <img src="https://i.pravatar.cc/150?u=sara" alt={post.author.fullName.fa} className="w-12 h-12 rounded-full"/>
                    <div>
                        <p className="font-bold text-text-primary">{post.author.fullName.fa}</p>
                        <p>{new Date(post.createdAt).toLocaleDateString('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    </div>
                </div>
            </div>

            {/* Post Content */}
            <div
                className="prose prose-lg dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: post.contentBody }} // Use with sanitized HTML
            />

            {/* Comments Section */}
            <SectionCard>
                <h2 className="text-2xl font-bold mb-6">نظرات</h2>
                <div className="space-y-4">
                    {/* Map through comments here */}
                    <p className="text-text-secondary">بخش نظرات در اینجا پیاده‌سازی خواهد شد.</p>
                </div>
                <form className="mt-8 border-t border-border-color pt-6">
                    <textarea className="form-input h-28" placeholder="نظر خود را بنویسید..."></textarea>
                    <button type="submit" className="primary-button mt-4">ارسال نظر</button>
                </form>
            </SectionCard>
        </article>
    );
};

export default SinglePostPage;