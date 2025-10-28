// src/app/blog/[entityType]/[handleOrId]/layout.tsx (New Layout)

/**
 * @file Shared Layout for a Specific Blog
 * @description Fetches the blog owner's data (e.g., Team or Project) and provides a
 * consistent header for all pages within that blog.
 * @version 1.0.0
 */
"use client";

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Team, Project, User } from '@/types';
import BlogHeader from './BlogHeader';
import LoadingComponent from '../../../../components/organisms/share/LoadingComponent';

type BlogOwner = (Team | Project | User) & { type: 'TEAM' | 'PROJECT' | 'USER' };

// MOCK API FUNCTION - This simulates fetching the entity (team, project, etc.)
const fetchBlogOwner = async (entityType: string, handleOrId: string): Promise<BlogOwner | null> => {
    console.log(`Fetching ${entityType} with handle/id: ${handleOrId}`);
    // In a real app, you'd have an API call like:
    // const response = await apiClient.get(`/${entityType}/${handleOrId}`);
    // return response.data;
    if (entityType === 'teams') {
        return { id: handleOrId, name: { fa: 'تیم طراحی' }, type: 'TEAM' } as any;
    }
    return null;
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    const params = useParams();
    const { entityType, handleOrId } = params;

    const [owner, setOwner] = useState<BlogOwner | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadOwner = async () => {
            if (typeof entityType === 'string' && typeof handleOrId === 'string') {
                setIsLoading(true);
                const ownerData = await fetchBlogOwner(entityType, handleOrId);
                setOwner(ownerData);
                setIsLoading(false);
            }
        };
        loadOwner();
    }, [entityType, handleOrId]);

    if (isLoading) {
        return <LoadingComponent />;
    }

    // if (!owner) {
    //     return <div>Blog not found.</div>; // Or a proper 404 component
    // }

    return (
        <div className="container mx-auto px-4 py-8">
            <BlogHeader owner={owner} />
            <main>
                {children}
            </main>
        </div>
    );
}