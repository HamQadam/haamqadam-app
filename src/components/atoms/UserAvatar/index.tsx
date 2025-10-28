/**
 * @file UserAvatar Component
 * @version 2.1.0
 * @description Renders a user's avatar image or their initials as a fallback.
 * It is now fully theme-aware and uses standard design tokens.
 */

import { User, UserSummary } from '@/types';
import { useMemo } from 'react';
import Icon from '../Icon';

type UserAvatarProps = {
    user?: User | UserSummary | null;
    size?: 'sm' | 'md' | 'lg';
    className?: string;
};

const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-16 h-16 text-xl',
};

const UserAvatar = ({ user, size = 'md', className }: UserAvatarProps) => {
    const initials = useMemo(() => {
        if (!user || !user.fullName) return '';
        const names = user.fullName.fa?.split(' ');
        if (names?.length > 1) {
            return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
        }
        return names?.[0].substring(0, 2).toUpperCase();
    }, [user]);

    // CHANGED: Replaced non-standard tokens with 'bg-muted' and 'text-muted-foreground'
    // for a consistent, theme-aware fallback appearance.
    const containerClass = `relative flex items-center justify-center rounded-full bg-muted text-muted-foreground font-bold shrink-0 ${sizeClasses[size]} ${className || ''}`;

    if (!user) {
        return (
            <div className={containerClass}>
                <Icon name="User" className="w-2/3 h-2/3" />
            </div>
        )
    }

    if (user.profilePictureUrl) {
        return (
            <img
                src={user.profilePictureUrl}
                alt={user.fullName?.en || ''}
                className={`object-cover rounded-full ${sizeClasses[size]} ${className || ''}`}
            />
        );
    }

    return (
        <div className={containerClass} title={user.fullName?.en || ''}>
            {initials}
        </div>
    );
};

export default UserAvatar;