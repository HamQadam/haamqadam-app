// src/app/panel/content/ContentPage.presentational.tsx (New Component)

/**
 * @file Content Management System Page - Presentational
 * @description Renders the list of posts in a table. It's a pure component.
 * @version 5.0.0
 */
"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { Post } from '@/types';
import Icon from '@/components/atoms/Icon';
import SectionCard from "../../../../../components/organisms/cards/SectionCard";
import Button from '@/components/atoms/Button';
import PostStatusBadge from '@/components/molecules/PostStatusBadge';
import LoadingComponent from '../../../../../components/organisms/share/LoadingComponent';
import {useTranslator} from "@/lib/useTranslator";

// --- Component Prop Types ---
interface ContentPageProps {
    posts: Post[];
    isLoading: boolean;
    onNewPost: () => void;
    onEditPost: (postId: string) => void;
    onDeletePost: (postId: string) => void;
}

const ContentPage = ({ posts, isLoading, onNewPost, onEditPost, onDeletePost }: ContentPageProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);

    return (
        <div>
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.content')}</h1>
                <Button variant="special" iconName="Plus" onClick={onNewPost}>
                    {t('content.newPost')}
                </Button>
            </header>

            <SectionCard className="!p-0">
                {isLoading ? (
                    <LoadingComponent />
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-start">
                            <thead>
                            <tr className="border-b border-border text-sm text-muted-foreground">
                                <th className="p-4 font-semibold">{t('content.table.title')}</th>
                                <th className="p-4 font-semibold">{t('content.table.author')}</th>
                                <th className="p-4 font-semibold">{t('content.table.status')}</th>
                                <th className="p-4 font-semibold text-end">{t('content.table.actions')}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <AnimatePresence>
                                {posts.map(post => (
                                    <motion.tr
                                        key={post.id}
                                        layout
                                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: -50 }}
                                        className="border-b border-border last:border-b-0 hover:bg-muted/50"
                                    >
                                        <td className="p-4 font-bold text-foreground">{post.title.fa}</td>
                                        <td className="p-4">{post.author.fullName.fa}</td>
                                        <td className="p-4"><PostStatusBadge status={post.status} /></td>
                                        <td className="p-4">
                                            <div className="flex gap-2 justify-end">
                                                <Button variant="ghost" size="icon" onClick={() => onEditPost(post.id)}>
                                                    <Icon name="Pen" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10 hover:text-destructive" onClick={() => onDeletePost(post.id)}>
                                                    <Icon name="Trash2" />
                                                </Button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </AnimatePresence>
                            </tbody>
                        </table>
                    </div>
                )}
            </SectionCard>
        </div>
    );
};

export default ContentPage;