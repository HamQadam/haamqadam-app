// src/app/blog/[entityType]/[handleOrId]/BlogHomePage.presentational.tsx (New Component)

/**
 * @file Public Blog Homepage - Presentational
 * @description Renders the beautiful, modern landing page for an entity's blog.
 * @version 3.0.0
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import LoadingComponent from "../../../../components/organisms/share/LoadingComponent";
import Link from "next/link";
import Image from "next/image";
import Button from "@/components/atoms/Button";
import PostCard from "../../../../components/organisms/cards/PostCard"; // <-- Reusing our standard component
import { BlogHomePageProps } from '@/types/blog';
import {useTranslator} from "@/lib/useTranslator";

const BlogHomePage = ({ ownerName, featuredPost, latestPosts, isLoading }: BlogHomePageProps) => {
    const { state: { language } } = useAppContext();
    const t = useTranslator(language);

    if (isLoading) {
        return <LoadingComponent />;
    }

    return (
        <div className="max-w-6xl mx-auto">
            <header className="text-center my-12">
                <h1 className="text-5xl md:text-7xl font-black gradient-text p-2">
                    {t('blog.title', { name: ownerName })}
                </h1>
                <p className="text-xl mt-4 text-muted-foreground">{t('blog.description')}</p>
            </header>

            {/* Featured Post */}
            {featuredPost && (
                <article className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-16">
                    <Link href={`/blog/posts/${featuredPost.id}`} className="block rounded-2xl overflow-hidden shadow-2xl group relative aspect-video lg:aspect-auto lg:h-full min-h-[300px]">
                        <Image
                            src={featuredPost.coverImageUrl || '/placeholder.jpg'}
                            alt={featuredPost.title[language] || ''}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    </Link>
                    <div>
                        <p className="font-semibold text-primary mb-2">{t('blog.featuredPost')}</p>
                        <h2 className="text-4xl font-bold text-foreground mb-4">{featuredPost.title[language]}</h2>
                        <p className="text-lg text-muted-foreground mb-6">{featuredPost.excerpt?.[language]}</p>
                        <Link href={`/blog/posts/${featuredPost.id}`}>
                            <Button variant="primary">{t('blog.readMore')}</Button>
                        </Link>
                    </div>
                </article>
            )}

            {/* Latest Posts */}
            <h3 className="text-3xl font-bold border-b border-border pb-4 mb-8">{t('blog.latestPosts')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {latestPosts.map(post => (
                    <PostCard key={post.id} post={post} />
                ))}
            </div>
        </div>
    );
};

export default BlogHomePage;