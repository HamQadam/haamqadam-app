// src/app/panel/leaderboard/page.tsx (The Final Container)

/**
 * @file Leaderboard Page - Container
 * @description Manages state and data fetching for the leaderboard.
 * @version 5.0.0
 */
"use client";

import { useEffect, useState } from "react";
import LeaderboardPage from './components/LeaderboardPage.presentational';
import { LeaderboardUser } from "@/types/leaderboard";

// MOCK DATA (to be replaced by API call from a hook)
const loadMockData = (): LeaderboardUser[] => [
    { id: "1", user: { id: 'u1', fullName: { fa: "سارا رضایی" }, profilePictureUrl: null }, points: 12500, rank: 1, badges: [{ nameKey: "leaderboard.badges.pioneer", icon: "Rocket" }, { nameKey: "leaderboard.badges.contributor", icon: "Award" }] },
    { id: "2", user: { id: 'u2', fullName: { fa: "علی محمدی" }, profilePictureUrl: null }, points: 11800, rank: 2, badges: [{ nameKey: "leaderboard.badges.bugSlayer", icon: "Bug" }] },
    { id: "3", user: { id: 'u3', fullName: { fa: "مریم حسینی" }, profilePictureUrl: null }, points: 9500, rank: 3, badges: [] },
    { id: "4", user: { id: 'u4', fullName: { fa: "رضا امینی" }, profilePictureUrl: null }, points: 8700, rank: 4, badges: [] },
    { id: "5", user: { id: 'u5', fullName: { fa: "زهرا قاسمی" }, profilePictureUrl: null }, points: 8250, rank: 5, badges: [] },
];


const LeaderboardContainer = () => {
    const [users, setUsers] = useState<LeaderboardUser[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate API call
        setTimeout(() => {
            setUsers(loadMockData());
            setIsLoading(false);
        }, 500);
    }, []);

    return (
        <LeaderboardPage users={users} isLoading={isLoading} />
    );
};

export default LeaderboardContainer;