// src/components/organisms/PostCard/index.tsx (New Component)

/**
 * @file PostCard Component
 * @description A beautiful, animated card for displaying a blog post summary.
 * @version 1.0.0
 */
"use client";

import { motion } from 'framer-motion';
import { useAppContext } from '@/context/AppContext';
import { PostCardProps } from '@/types/blog';
import Link from 'next/link';
import Image from 'next/image';
import AuthorChip from '@/components/molecules/AuthorChip';
import Tag from '@/components/atoms/Tag';
import Icon from '@/components/atoms/Icon';

const PostCard = ({ post }: PostCardProps) => {
    const { state: { language } } = useAppContext();
    const postUrl = `/blog/posts/${post.id}`; // Assuming a URL structure

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="group relative flex flex-col bg-card rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300"
        >
            <Link href={postUrl} className="block">
                <div className="relative h-56 w-full">
                    <Image
                        src={post.coverImageUrl || '/placeholder-image.jpg'}
                        alt={post.title[language] || ''}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
            </Link>

            <div className="flex flex-col flex-grow p-6">
                <div className="flex items-center gap-2 mb-3">
                    {post.tags?.slice(0, 2).map(tag => (
                        <Tag key={tag.id} name={tag.name[language] || ''} slug={tag.slug} />
                    ))}
                </div>

                <h2 className="text-2xl font-bold text-foreground mb-3 leading-tight">
                    <Link href={postUrl} className="hover:text-primary transition-colors">
                        {post.title[language]}
                    </Link>
                </h2>

                <p className="text-muted-foreground flex-grow mb-6">
                    {post.excerpt?.[language]}
                </p>

                <div className="flex justify-between items-center mt-auto pt-4 border-t border-border">
                    <AuthorChip author={post.author} date={post.createdAt} readingTime={post.readingTimeMinutes} />
                    <Icon name="ArrowUpRight" className="w-6 h-6 text-muted-foreground transition-transform duration-300 group-hover:text-primary group-hover:rotate-45" />
                </div>
            </div>
        </motion.div>
    );
};

export default PostCard;