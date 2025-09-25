// src/app/blog/[entityType]/[handleOrId]/BlogHeader.tsx (New Component)

/**
 * @file Blog Header Component
 * @description A shared header for a specific entity's blog, displaying its name and avatar.
 * @version 1.0.0
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import { Team, Project, User } from '@/types'; // Assuming you have these base types
import UserAvatar from '@/components/atoms/UserAvatar';
import {useTranslator} from "@/lib/useTranslator";

type BlogOwner = (Team | Project | User) & { type: 'TEAM' | 'PROJECT' | 'USER' };

interface BlogHeaderProps {
    owner: BlogOwner;
}

const BlogHeader = ({ owner }: BlogHeaderProps) => {
    const { state: { language } } = useAppContext();
    const t = useTranslator(language);

    const getOwnerName = () => {
        if (!owner) return '';
        if ('fullName' in owner) return owner.fullName[language]; // It's a User
        return owner.name[language]; // It's a Team or Project
    };

    return (
        <header className="mb-12">
            <div className="flex items-center gap-4">
                <UserAvatar user={owner as any} size="lg" className="!w-16 !h-16" />
                <div>
                    <p className="text-sm text-muted-foreground">{t('blog.blogOf')}</p>
                    <h1 className="text-4xl font-black text-foreground">{getOwnerName()}</h1>
                </div>
            </div>
            <div className="mt-6 border-b border-border" />
        </header>
    );
};

export default BlogHeader;