/**
 * @file Blog Posts List Page.
 * Displays a paginated list of all published posts for a specific entity.
 * @version 1.0.0
 */

"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useAppContext } from "@/context/AppContext";
import { Post } from '@/types';
import LoadingComponent from "@/components/organisms/LoadingComponent";
// import Icon from "@/components/atoms/Icon";
import Link from "next/link";

const PostListPage = () => {
    const { apiClient } = useAppContext();
    const params = useParams();
    const { entityType, handleOrId } = params;
    const [posts, setPosts] = useState<Post[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // const fetchAllPosts = async () => {
        //     if (!entityType || !handleOrId) return;
        //     try {
        //         setIsLoading(true);
        //         const allPosts = await apiClient.getPosts({
        //             parentEntityType: entityType,
        //             parentEntityId: handleOrId,
        //         }) as Post[];
        //         setPosts(allPosts);
        //     } catch (error) {
        //         console.error("Failed to fetch all posts:", error);
        //     } finally {
        //         setIsLoading(false);
        //     }
        // };
        // fetchAllPosts();
        setPosts([
            { id: '1', title: { fa: 'معرفی قابلیت‌های جدید پلتفرم', en: '', ar: '' }, contentBody: '...', author: { fullName: { fa: 'سارا رضایی' } }, createdAt: new Date().toISOString() } as Post,
            { id: '2', title: { fa: 'راهنمای کامل استفاده از بورد تسک‌ها', en: '', ar: '' }, contentBody: '...', author: { fullName: { fa: 'علی محمدی' } }, createdAt: new Date().toISOString() } as Post,
        ]);
        setIsLoading(false);

    }, [apiClient, entityType, handleOrId]);

    if (isLoading) return <LoadingComponent />;

    return (
        <div>
            <h1 className="text-4xl font-black mb-8">تمام پست‌های بلاگ</h1>
            <div className="space-y-6">
                {posts.map(post => (
                    <div key={post.id} className="bg-bg-secondary p-6 rounded-2xl border border-border-color">
                        <h2 className="text-2xl font-bold mb-2">{post.title.fa}</h2>
                        <div className="text-sm text-text-secondary mb-4">
                            <span>توسط {post.author.fullName.fa}</span> | <span>{new Date(post.createdAt).toLocaleDateString('fa-IR')}</span>
                        </div>
                        <p className="text-text-secondary">{post.contentBody.substring(0, 200)}...</p>
                        <Link href={`/${entityType}/${handleOrId}/blog/${post.id}`} className="text-primary font-bold mt-4 inline-block">
                            ادامه مطلب...
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PostListPage;