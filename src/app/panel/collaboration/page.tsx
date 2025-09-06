// src/app/panel/collaboration/page.tsx

/**
 * @file Collaboration Hub Page - Container Component
 * @description Manages state and logic for the Collaboration Hub, including feed data,
 * loading states, and user interactions. Will be powered by `useCollaborationFeed` hook.
 * @version 8.0.0
 */
"use client";

import { useState, useEffect } from 'react';
import CollaborationHubPage from './CollaborationHubPage.presentational';
import {FeedItem, Kudos, Post, UserSummary, Event} from '@/types';
import {Task} from "@/types/tasks";
import {FeedFilter} from "@/types/collaboration"; // Using the central types file

// Mock data, to be replaced by API call from the hook
// --- MOCK DATA (Should be outside the component) ---
// This data will eventually come from the `useCollaborationFeed` hook.
const MOCK_FEED_ITEMS: FeedItem[] = [
    // Note: I'm cleaning up the mock data to better align with the central types
    { type: 'TASK_COMPLETED', data: { id: 'task-5', title: { fa: 'رفع باگ‌های گزارش شده' }, assignee: { id: 'user2', fullName: { fa: 'علی محمدی' } } } as unknown as Task },
    { type: 'NEW_POST', data: { id: 'post1', title: { fa: 'چگونه بهترین استفاده را از تایم‌لاین ببریم؟' }, author: { id: 'user1', fullName: { fa: 'سارا رضایی' } } } as unknown as Post },
    { type: 'NEW_KUDOS', data: { id: 'kudos1', giver: { id: 'user1', fullName: { fa: 'سارا رضایی' } }, receiver: { id: 'user2', fullName: { fa: 'علی محمدی' } }, message: 'برای کمک در حل باگ دیتابیس، ممنونم!' } as unknown as Kudos },
    { type: 'NEW_MEMBER', data: { teamName: {fa: 'تیم فنی'}, newMember: { fullName: { fa: 'مریم حسینی' } } } as any },
];

const MOCK_UPCOMING_EVENTS: Event[] = [
    { id: 'e1', title: { fa: 'دموی هفتگی محصول' }, startTime: new Date().toISOString() } as any,
    { id: 'e2', title: { fa: 'جلسه با مشتری' }, startTime: new Date(Date.now() + 86400000).toISOString() } as any,
];
const MOCK_LEADERBOARD: (UserSummary & { points: number })[] = [
    { id: 'user-1', fullName: { fa: 'سارا رضایی' }, profilePictureUrl: null, points: 12500 },
    { id: 'user-2', fullName: { fa: 'علی محمدی' }, profilePictureUrl: null, points: 11800 },
    { id: 'user-3', fullName: { fa: 'مریم حسینی' }, profilePictureUrl: null, points: 9500 },
];

const CollaborationHubContainer = () => {
    // --- STATE MANAGEMENT ---
    // This will be replaced by: const { feedItems, isLoading, error, ...handlers } = useCollaborationFeed();
    const [feedItems, setFeedItems] = useState<FeedItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeFilter, setActiveFilter] = useState<FeedFilter>('all');

    // In a real hook, this useEffect would re-fetch data when `activeFilter` changes.
    useEffect(() => {
        setIsLoading(true);
        console.log(`Fetching data for filter: ${activeFilter}`);
        setTimeout(() => {
            // Here you would filter MOCK_FEED_ITEMS or make a different API call
            setFeedItems(MOCK_FEED_ITEMS);
            setIsLoading(false);
        }, 500);
    }, [activeFilter]);


    // --- EVENT HANDLERS ---
    const handleFilterChange = (filter: FeedFilter) => {
        setActiveFilter(filter);
    };

    // These will be provided by the hook
    const handleComment = (itemId: string, itemType: FeedItem['type']) => {
        console.log(`User wants to comment on ${itemType} with ID: ${itemId}`);
        // Logic to open a comment modal or navigate to a comment section
    };

    const handleGiveKudos = (receiverId: string) => {
        console.log(`User wants to give kudos to user with ID: ${receiverId}`);
        // Logic to open a kudos modal
    };

    return (
        <CollaborationHubPage
            feedItems={feedItems}
            upcomingEvents={MOCK_UPCOMING_EVENTS}
            leaderboard={MOCK_LEADERBOARD}
            activeFilter={activeFilter}
            isLoading={isLoading}
            error={error}
            onFilterChange={handleFilterChange}
            onComment={handleComment}
            onGiveKudos={handleGiveKudos}
        />
    );
};

export default CollaborationHubContainer;