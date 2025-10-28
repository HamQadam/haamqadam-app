// src/components/molecules/PostStatusBadge/index.tsx (New Component)

/**
 * @file PostStatusBadge Component
 * @description A small, reusable component to display the status of a post.
 * @version 1.0.0
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import { Post } from "@/types";
import {useTranslator} from "@/lib/useTranslator";

interface PostStatusBadgeProps {
    status: Post['status'];
}

const PostStatusBadge = ({ status }: PostStatusBadgeProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)

    const statusMap = {
        PUBLISHED: {
            className: 'role-tag-success',
            textKey: 'content.published',
        },
        DRAFT: {
            className: 'role-tag-warning',
            textKey: 'content.draft',
        },
        ARCHIVED: {
            className: 'role-tag-info',
            textKey: 'content.archived',
        }
    };

    const currentStatus = statusMap[status] || statusMap.DRAFT;

    return (
        <div className={`role-tag ${currentStatus.className}`}>
            {t(currentStatus.textKey)}
        </div>
    );
};

export default PostStatusBadge;