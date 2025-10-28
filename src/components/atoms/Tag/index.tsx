// src/components/atoms/Tag/index.tsx (New Component)

/**
 * @file Tag Component
 * @description A simple, styled component for displaying post tags.
 * @version 1.0.0
 */
"use client";

import Link from 'next/link';

interface TagProps {
    name: string;
    slug: string;
}

const Tag = ({ name, slug }: TagProps) => {
    return (
        <Link href={`/blog/tags/${slug}`} className="block bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full hover:bg-primary/20 transition-colors">
            {name}
        </Link>
    );
};

export default Tag;