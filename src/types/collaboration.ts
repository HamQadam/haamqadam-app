// src/types/collaboration.ts (Updated with sidebar types)

import { FeedItem, Event, UserSummary } from '@/types';

// --- Filter Types ---
export type FeedFilter = 'all' | 'myTeam' | 'mentions' | 'posts';

// --- Page Prop Types ---
export interface CollaborationHubPageProps {
    feedItems: FeedItem[];
    upcomingEvents: Event[];
    leaderboard: (UserSummary & { points: number })[];
    activeFilter: FeedFilter;
    isLoading: boolean;
    error: string | null;
    // --- Event Handlers ---
    onFilterChange: (filter: FeedFilter) => void;
    onComment: (itemId: string, itemType: FeedItem['type']) => void;
    onGiveKudos: (receiverId: string) => void;
}