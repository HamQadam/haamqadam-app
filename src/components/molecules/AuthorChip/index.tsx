// src/components/molecules/AuthorChip/index.tsx (New Component)

/**
 * @file AuthorChip Component
 * @description A small component to display an author's avatar, name, and post metadata.
 * @version 1.0.0
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import UserAvatar from '@/components/atoms/UserAvatar';
import { AuthorChipProps } from '@/types/blog';

const AuthorChip = ({ author, date, readingTime }: AuthorChipProps) => {
    const { state: { language } } = useAppContext();

    const formattedDate = new Date(date).toLocaleDateString(language === 'fa' ? 'fa-IR' : 'en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    return (
        <div className="flex items-center gap-3">
            <UserAvatar user={author} size="sm" />
            <div>
                <p className="font-bold text-sm text-foreground">{author.fullName[language]}</p>
                <p className="text-xs text-muted-foreground">
                    <span>{formattedDate}</span>
                    {readingTime && <span> • {readingTime} دقیقه مطالعه</span>}
                </p>
            </div>
        </div>
    );
};

export default AuthorChip;