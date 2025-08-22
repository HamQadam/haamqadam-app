/**
 * @file Content Management System Page.
 * @description A full-featured CMS interface for admins to manage content like blog posts,
 * with search, filtering, and full CRUD functionality.
 * @version 2.0.0
 */

"use client";

import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation'; // Use Next.js App Router's navigation
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { Post } from '@/types';
import Icon from '@/components/atoms/Icon';
import LoadingComponent from '@/components/organisms/LoadingComponent';

const ContentPage = () => {
    const { t, apiClient, state: { language: currentLang } } = useAppContext();
    const router = useRouter();

    const [posts, setPosts] = useState<Post[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    // State for the delete confirmation modal
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [postToDelete, setPostToDelete] = useState<Post | null>(null);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                setIsLoading(true);
                // const fetchedData = await apiClient.get('/posts') as Post[];
                const mockData: Post[] = [
                    { id: '1', title: { fa: 'معرفی قابلیت‌های جدید پلتفرم', en: 'Introducing New Platform Features', ar: 'تقديم ميزات المنصة الجديدة' }, status: 'PUBLISHED', createdAt: new Date().toISOString(), author: { fullName: {fa: 'سارا رضایی', en: 'Sara Rezaei', ar: 'سارة رضائي'} } } as Post,
                    { id: '2', title: { fa: 'راهنمای کامل استفاده از بورد تسک‌ها', en: 'Complete Guide to Using the Task Board', ar: 'الدليل الكامل لاستخدام لوحة المهام' }, status: 'DRAFT', createdAt: new Date().toISOString(), author: { fullName: {fa: 'علی محمدی', en: 'Ali Mohammadi', ar: 'علي محمدي'} } } as Post,
                ];
                setPosts(mockData);
            } catch (error) {
                console.error("Failed to fetch posts:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchPosts();
    }, [apiClient]);

    const handleDeleteClick = (post: Post) => {
        setPostToDelete(post);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = async () => {
        if (!postToDelete) return;
        try {
            // await apiClient.delete(`/posts/${postToDelete.id}`);
            setPosts(posts.filter(p => p.id !== postToDelete.id));
            setIsDeleteModalOpen(false);
            setPostToDelete(null);
            // notifier.show(t('content.deleteSuccess'), 'success');
        } catch (error) {
            console.error("Failed to delete post:", error);
            // notifier.show(t('content.deleteError'), 'error');
        }
    };

    const filteredPosts = useMemo(() => {
        if (!searchQuery) return posts;
        return posts.filter(post =>
            post.title[currentLang]?.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [posts, searchQuery, currentLang]);

    const getStatusBadge = (status: string) => {
        const styles: Record<string, string> = {
            DRAFT: 'role-tag-warning',
            PUBLISHED: 'role-tag-success',
            ARCHIVED: 'role-tag-special',
        };
        return <div className={`role-tag ${styles[status]}`}>{t(`content.status.${status}`)}</div>;
    };

    if (isLoading) return <LoadingComponent message={t('content.loading')} />;

    return (
        <div>
            {/* Header */}
            <div className="flex flex-wrap justify-between items-center mb-8 gap-4">
                <h1 className="text-4xl font-black">{t('sidebar.content')}</h1>
                <button
                    onClick={() => router.push('/panel/content/editor/new')}
                    className="btn-special flex items-center gap-2"
                >
                    <Icon name="Plus" className="w-5 h-5" />
                    {t('content.newPost')}
                </button>
            </div>

            {/* Search and Filters */}
            <div className="mb-6">
                <div className="relative">
                    <Icon name="Search" className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder={t('content.searchPlaceholder')}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="form-input pl-12"
                    />
                </div>
            </div>

            {/* Content List */}
            <div className="section-card !p-0">
                <div className="space-y-2 p-4">
                    <AnimatePresence>
                        {filteredPosts.map(post => (
                            <motion.div
                                key={post.id}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: -50, transition: { duration: 0.3 } }}
                                className="grid grid-cols-12 items-center gap-4 p-3 rounded-lg hover:bg-muted transition-colors"
                            >
                                <div className="col-span-12 md:col-span-6">
                                    <p className="font-bold text-foreground">{post.title[currentLang]}</p>
                                    <p className="text-sm text-muted-foreground">{post.author.fullName[currentLang]}</p>
                                </div>
                                <div className="col-span-6 md:col-span-3 flex justify-center">{getStatusBadge(post.status)}</div>
                                <div className="col-span-6 md:col-span-3 flex gap-2 justify-end">
                                    <button onClick={() => router.push(`/panel/content/editor/${post.id}`)} className="btn-secondary !p-2">
                                        <Icon name="Pen" className="w-5 h-5" />
                                    </button>
                                    <button onClick={() => handleDeleteClick(post)} className="btn bg-destructive/10 text-destructive hover:bg-destructive/20 !p-2">
                                        <Icon name="Trash2" className="w-5 h-5" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            {/* Delete Confirmation Modal */}
            <AnimatePresence>
                {isDeleteModalOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="section-card max-w-md w-full"
                        >
                            <h2 className="text-2xl font-bold mb-4">{t('content.deleteConfirm.title')}</h2>
                            <p className="text-muted-foreground mb-6">
                                {t('content.deleteConfirm.message')} <strong className="text-foreground">&#34;{postToDelete?.title[currentLang]}&#34;</strong>?
                            </p>
                            <div className="flex justify-end gap-4">
                                <button onClick={() => setIsDeleteModalOpen(false)} className="btn-secondary">{t('actions.cancel')}</button>
                                <button onClick={confirmDelete} className="btn bg-destructive text-destructive-foreground hover:bg-destructive/90">{t('actions.delete')}</button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ContentPage;