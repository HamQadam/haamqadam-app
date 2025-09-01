/**
 * @file Content Management System Page.
 * @description A full-featured CMS interface for admins to manage content like blog posts.
 * @version 3.0.0
 */
"use client";

import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { Post } from '@/types';
import Icon from '@/components/atoms/Icon';
import LoadingComponent from '@/components/organisms/LoadingComponent';
import SectionCard from "@/components/organisms/SectionCard";

const ContentPage = () => {
    const { t, state: { language: currentLang } } = useAppContext();
    const router = useRouter();
    const [posts, setPosts] = useState<Post[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Mock data
        const mockData: Post[] = [
            { id: '1', title: { fa: 'معرفی قابلیت‌های جدید پلتفرم' }, status: 'PUBLISHED', createdAt: new Date().toISOString(), author: { fullName: {fa: 'سارا رضایی'} } } as any,
            { id: '2', title: { fa: 'راهنمای کامل استفاده از بورد تسک‌ها' }, status: 'DRAFT', createdAt: new Date().toISOString(), author: { fullName: {fa: 'علی محمدی'} } } as any,
        ];
        setPosts(mockData);
        setIsLoading(false);
    }, []);

    const getStatusBadge = (status: string) => {
        const styles: Record<string, string> = {
            DRAFT: 'role-tag-warning',
            PUBLISHED: 'role-tag-success',
        };
        return <div className={`role-tag ${styles[status]}`}>{status}</div>;
    };

    if (isLoading) return <LoadingComponent />;

    return (
        <div>
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.content')}</h1>
                <button
                    onClick={() => router.push('/panel/content/editor/new')}
                    className="btn-special flex items-center gap-2"
                >
                    <Icon name="Plus" className="w-5 h-5" />
                    پست جدید
                </button>
            </header>

            <SectionCard className="!p-0">
                <div className="overflow-x-auto">
                    <table className="w-full text-start">
                        <thead>
                        <tr className="border-b border-border text-sm text-muted-foreground">
                            <th className="p-4">عنوان</th>
                            <th className="p-4">نویسنده</th>
                            <th className="p-4">وضعیت</th>
                            <th className="p-4 text-end">اقدامات</th>
                        </tr>
                        </thead>
                        <tbody>
                        <AnimatePresence>
                            {posts.map(post => (
                                <motion.tr
                                    key={post.id}
                                    layout
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0, x: -50 }}
                                    className="border-b border-border last:border-b-0 hover:bg-muted/50"
                                >
                                    <td className="p-4 font-bold text-foreground">{post.title[currentLang]}</td>
                                    <td className="p-4">{post.author.fullName.fa}</td>
                                    <td className="p-4">{getStatusBadge(post.status)}</td>
                                    <td className="p-4">
                                        <div className="flex gap-2 justify-end">
                                            <button onClick={() => router.push(`/panel/content/editor/${post.id}`)} className="btn-secondary !p-2">
                                                <Icon name="Pen" className="w-4 h-4" />
                                            </button>
                                            <button className="btn bg-destructive/10 text-destructive hover:bg-destructive/20 !p-2">
                                                <Icon name="Trash2" className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </AnimatePresence>
                        </tbody>
                    </table>
                </div>
            </SectionCard>
        </div>
    );
};

export default ContentPage;