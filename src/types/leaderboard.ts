// src/types/leaderboard.ts (New File)

import { UserSummary } from '@/types';
import { IconName } from '@/components/atoms/Icon';

/**
 * @file Type definitions for the Leaderboard feature.
 */

/**
 * @interface Badge
 * @description Represents a badge earned by a user.
 */
export interface Badge {
    nameKey: string; // Translation key for the badge name (e.g., "leaderboard.badges.pioneer")
    icon: IconName;
}

/**
 * @interface LeaderboardUser
 * @description Extends UserSummary with gamification data for the leaderboard.
 */
export interface LeaderboardUser {
    id: string;
    user: UserSummary;
    points: number;
    rank: number;
    badges: Badge[];
}

/**

 * @interface LeaderboardPageProps
 * @description Defines props for the pure LeaderboardPage presentational component.
 */
export interface LeaderboardPageProps {
    users: LeaderboardUser[];
    isLoading: boolean;
}