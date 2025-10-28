// src/types/blog.ts (New File)

import { I18nString, Post as CorePost, UserSummary } from '@/types';

/**
 * @file Type definitions for the Blog feature.
 * @description These types extend the core application types with additional
 * properties specific to the blog's presentation layer.
 */

/**
 * @interface Tag
 * @description Represents a single tag or category for a blog post.
 */
export interface Tag {
    id: string;
    name: I18nString;
    slug: string; // URL-friendly version of the name
}

/**
 * @interface EnrichedPost
 * @description Extends the core Post entity with additional fields needed for the UI,
 * such as a cover image, tags, and an excerpt.
 */
export interface EnrichedPost extends CorePost {
    coverImageUrl?: string;
    tags: Tag[];
    excerpt: I18nString;
    readingTimeMinutes?: number;
}

/**
 * @interface AuthorChipProps
 * @description Props for the AuthorChip component.
 */
export interface AuthorChipProps {
    author: UserSummary;
    date: string; // ISO date string
    readingTime?: number;
}

/**
 * @interface PostCardProps
 * @description Props for the PostCard component, which displays a summary of a post.
 */
export interface PostCardProps {
    post: EnrichedPost;
}


/**
 * @interface BlogListPageProps
 * @description Props for the pure blog listing page component.
 */
export interface BlogListPageProps {
    featuredPost?: EnrichedPost;
    posts: EnrichedPost[];
    isLoading: boolean;
    // We can add props for pagination and filtering later
    // currentPage: number;
    // totalPages: number;
    // onPageChange: (page: number) => void;
}

/**
 * @interface SinglePostPageProps
 * @description Props for the pure component that displays a single blog post.
 */
export interface SinglePostPageProps {
    post: EnrichedPost;
    relatedPosts: EnrichedPost[];
    isLoading: boolean;
}

/**
 * @interface BlogHomePageProps
 * @description Props for the pure blog homepage component.
 */
export interface BlogHomePageProps {
    ownerName: string;
    featuredPost: EnrichedPost | null;
    latestPosts: EnrichedPost[];
    isLoading: boolean;
}