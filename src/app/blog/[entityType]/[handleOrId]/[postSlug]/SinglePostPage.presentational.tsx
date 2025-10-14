// src/app/blog/[entityType]/[handleOrId]/blog/[postSlug]/SinglePostPage.presentational.tsx (New Component)

/**
 * @file Single Post Page - Presentational
 * @description Renders the full content of a single blog post.
 * @version 1.0.0
 */
"use client";

import { motion } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { SinglePostPageProps } from '@/types/blog';
import LoadingComponent from '../../../../../components/organisms/share/LoadingComponent';
import AuthorChip from '@/components/molecules/AuthorChip';
import Tag from '@/components/atoms/Tag';
import PostCard from '../../../../../components/organisms/cards/PostCard';
import Image from 'next/image';
import '@/app/blog/blog.css';
import {useTranslator} from "@/lib/useTranslator";

const SinglePostPage = ({ post, relatedPosts, isLoading }: SinglePostPageProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);

    if (isLoading || !post) {
        return <LoadingComponent message={t('blog.loadingPost')} />;
    }

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto">
            {/* Post Header */}
            <header className="post-header">
                <div className="flex items-center justify-center gap-2 mb-4">
                    {post.tags?.map(tag => (
                        <Tag key={tag.id} name={tag.name[language] || ''} slug={tag.slug} />
                    ))}
                </div>
                <h1 className="text-4xl md:text-6xl font-black text-foreground leading-tight mb-6">
                    {post.title[language]}
                </h1>
                <AuthorChip author={post.author} date={post.createdAt} readingTime={post.readingTimeMinutes} />
            </header>

            {/* Cover Image */}
            {post.coverImageUrl && (
                <div className="relative h-64 md:h-96 w-full rounded-2xl overflow-hidden mb-12 shadow-lg">
                    <Image
                        src={post.coverImageUrl}
                        alt={post.title[language] || ''}
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
            )}

            {/* Post Content */}
            <article
                className="post-content"
                dangerouslySetInnerHTML={{ __html: post.contentBody || '' }}
            />

            {/* Divider and Related Posts */}
            {relatedPosts.length > 0 && (
                <div className="mt-16 pt-12 border-t border-border">
                    <h3 className="text-3xl font-bold text-center mb-8">{t('blog.relatedPosts')}</h3>
                    <div className="blog-grid">
                        {relatedPosts.map(relatedPost => (
                            <PostCard key={relatedPost.id} post={relatedPost} />
                        ))}
                    </div>
                </div>
            )}
        </motion.div>
    );
};

export default SinglePostPage;