// src/components/molecules/StatusBadge/index.tsx (New Component)

/**
 * @file StatusBadge Component
 * @description A reusable badge for displaying various status types.
 * @version 1.0.0
 */
"use client";

import { useAppContext } from '@/context/AppContext';
import {useTranslator} from "@/lib/useTranslator";

type StatusType = 'PENDING' | 'APPROVED' | 'REJECTED' | 'PUBLISHED' | 'DRAFT' | 'TODO' | 'IN_PROGRESS' | 'DONE';
type StatusDomain = 'financials' | 'content' | 'tasks';

interface StatusBadgeProps {
    status: StatusType;
    domain: StatusDomain;
}

const StatusBadge = ({ status, domain }: StatusBadgeProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)

    const styleMap: Record<StatusType, string> = {
        PENDING: 'role-tag-warning',
        APPROVED: 'role-tag-success',
        REJECTED: 'role-tag-destructive',
        PUBLISHED: 'role-tag-success',
        DRAFT: 'role-tag-warning',
        TODO: 'role-tag-info',
        IN_PROGRESS: 'role-tag-special',
        DONE: 'role-tag-success',
    };

    return (
        <div className={`role-tag ${styleMap[status] || 'role-tag-info'}`}>
            {t(`${domain}.status.${status.toLowerCase()}`)}
        </div>
    );
};

export default StatusBadge;