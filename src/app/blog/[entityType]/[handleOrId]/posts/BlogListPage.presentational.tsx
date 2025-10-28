// src/app/blog/[entityType]/[handleOrId]/blog/posts/BlogListPage.presentational.tsx (New Component)

/**
 * @file Blog List Page - Presentational
 * @description Renders the main blog page with a featured post and a grid of other posts.
 * @version 1.0.0
 */
"use client";

import { motion } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { BlogListPageProps } from '@/types/blog';
import LoadingComponent from '../../../../../components/organisms/share/LoadingComponent';
import PostCard from '../../../../../components/organisms/cards/PostCard';
import SectionCard from '../../../../../components/organisms/cards/SectionCard'; // Assuming SectionCard is suitable here
import AuthorChip from '@/components/molecules/AuthorChip';
import Tag from '@/components/atoms/Tag';
import Image from 'next/image';
import Link from 'next/link';
import '@/app/blog/blog.css';
import {useTranslator} from "@/lib/useTranslator";

const BlogListPage = ({ featuredPost, posts, isLoading }: BlogListPageProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);

    if (isLoading) {
        return <LoadingComponent message={t('blog.loadingPosts')} />;
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-12"
        >
            {/* Featured Post Section */}
            {featuredPost && (
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                >
                    <SectionCard className="!p-0 overflow-hidden">
                        <div className="featured-post-card">
                            <Link href={`/blog/posts/${featuredPost.id}`} className="relative h-64 lg:h-full min-h-[300px] block group">
                                <Image
                                    src={featuredPost.coverImageUrl || '/placeholder-image.jpg'}
                                    alt={featuredPost.title[language] || ''}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                            </Link>
                            <div className="p-8 lg:p-12 flex flex-col">
                                <div className="flex items-center gap-2 mb-4">
                                    {featuredPost.tags.slice(0, 1).map(tag => (
                                        <Tag key={tag.id} name={tag.name[language] || ''} slug={tag.slug} />
                                    ))}
                                </div>
                                <h2 className="text-3xl lg:text-4xl font-black text-foreground mb-4 leading-tight">
                                    <Link href={`/blog/posts/${featuredPost.id}`} className="hover:text-primary transition-colors">
                                        {featuredPost.title[language]}
                                    </Link>
                                </h2>
                                <p className="text-muted-foreground flex-grow mb-6">
                                    {featuredPost.excerpt[language]}
                                </p>
                                <AuthorChip author={featuredPost.author} date={featuredPost.createdAt} readingTime={featuredPost.readingTimeMinutes} />
                            </div>
                        </div>
                    </SectionCard>
                </motion.div>
            )}

            {/* Main Blog Grid */}
            <div className="blog-grid">
                {posts.map(post => (
                    <PostCard key={post.id} post={post} />
                ))}
            </div>
        </motion.div>
    );
};

export default BlogListPage;