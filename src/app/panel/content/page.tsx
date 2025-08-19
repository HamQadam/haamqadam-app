/**
 * @file Content Management System Page.
 * Allows admins to view, create, edit, and delete content like blog posts.
 * @version 1.0.0
 */

"use client";

import { useEffect, useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import { Post } from '@/types';
import Icon from '@/components/atoms/Icon';
import LoadingComponent from '@/components/organisms/LoadingComponent';

const ContentPage = () => {
    const { t, apiClient } = useAppContext();
    const [posts, setPosts] = useState<Post[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // const fetchPosts = async () => {
        //     try {
        //         setIsLoading(true);
        //         // Fetch all posts regardless of context for a CMS view
        //         const fetchedData = await apiClient.getPosts({ postType: 'ARTICLE' }) as Post[];
        //         setPosts(fetchedData);
        //     } catch (error) {
        //         console.error("Failed to fetch posts:", error);
        //     } finally {
        //         setIsLoading(false);
        //     }
        // };
        // fetchPosts();
        // Using mock data for now
        setPosts([
            { id: '1', title: { fa: 'معرفی قابلیت‌های جدید پلتفرم', en: '', ar: '' }, status: 'PUBLISHED', createdAt: new Date().toISOString(), author: { fullName: {fa: 'سارا رضایی'} } } as Post,
            { id: '2', title: { fa: 'راهنمای کامل استفاده از بورد تسک‌ها', en: '', ar: '' }, status: 'DRAFT', createdAt: new Date().toISOString(), author: { fullName: {fa: 'علی محمدی'} } } as Post,
        ]);
        setIsLoading(false);
    }, [apiClient]);

    if (isLoading) {
        return <LoadingComponent />;
    }

    const getStatusBadge = (status: Post['status']) => {
        const styles = {
            DRAFT: 'bg-yellow-500/10 text-yellow-400',
            PUBLISHED: 'bg-green-500/10 text-green-400',
            ARCHIVED: 'bg-gray-500/10 text-gray-400',
        };
        return <span className={`px-3 py-1 text-xs font-semibold rounded-full ${styles[status]}`}>{status}</span>;
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.content')}</h1>
                <button className="special-button flex items-center gap-2">
                    <Icon name="Plus" className="w-5 h-5" />
                    نوشتن پست جدید
                </button>
            </div>

            <div className="bg-bg-secondary rounded-2xl p-4">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="border-b border-border-color text-sm text-text-secondary">
                        <tr>
                            <th className="p-4">عنوان پست</th>
                            <th className="p-4">نویسنده</th>
                            <th className="p-4 text-center">وضعیت</th>
                            <th className="p-4 text-right">اقدامات</th>
                        </tr>
                        </thead>
                        <tbody>
                        {posts.map(post => (
                            <tr key={post.id} className="border-b border-border-color hover:bg-bg-tertiary/50 transition-colors">
                                <td className="p-4 font-bold">{post.title.fa}</td>
                                <td className="p-4 text-text-secondary">{post.author.fullName.fa}</td>
                                <td className="p-4 text-center">{getStatusBadge(post.status)}</td>
                                <td className="p-4 text-right">
                                    <div className="flex gap-2 justify-end">
                                        <button className="p-2 rounded-md hover:bg-bg-tertiary"><Icon name="Pen" className="w-5 h-5" /></button>
                                        <button className="p-2 rounded-md text-red-500 hover:bg-red-500/10"><Icon name="Trash2" className="w-5 h-5" /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ContentPage;