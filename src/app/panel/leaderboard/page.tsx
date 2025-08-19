/**
 * @file Leaderboard Page.
 * Displays a ranked list of users based on their scores within the active context.
 * @version 2.0.0
 */

"use client";

import { useEffect, useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import { UserScore } from '@/types'; // Assuming UserScore is defined in types
// import Icon from '@/components/atoms/Icon';
import LoadingComponent from '@/components/organisms/LoadingComponent';
import SectionCard from '@/components/organisms/SectionCard';
import Image from "next/image";

// Leaderboard-specific user type, including rank and badges
type LeaderboardUser = UserScore & {
    rank: number;
    badges: { name: string; iconUrl: string }[];
};

const LeaderboardPage = () => {
    const { t, apiClient, state } = useAppContext();
    const [users, setUsers] = useState<LeaderboardUser[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // const fetchLeaderboard = async () => {
        //     if (!state.activeContext.id) {
        //         setIsLoading(false);
        //         return;
        //     }
        //     try {
        //         setIsLoading(true);
        //         const leaderboardData = await apiClient.getLeaderboard({
        //             scopeType: state.activeContext.type,
        //             scopeId: state.activeContext.id,
        //         }) as UserScore[];
        //
        //         // Add rank and mock badges for display
        //         const rankedUsers = leaderboardData
        //             .sort((a, b) => b.points - a.points)
        //             .map((user, index) => ({
        //                 ...user,
        //                 rank: index + 1,
        //                 badges: [], // In a real app, you'd fetch this data
        //             }));
        //
        //         setUsers(rankedUsers);
        //     } catch (error) {
        //         console.error("Failed to fetch leaderboard:", error);
        //     } finally {
        //         setIsLoading(false);
        //     }
        // };

        // For now, using a mock as the API might not be ready
        // fetchLeaderboard();
        setUsers([
            { id: '1', user: { fullName: { fa: 'سارا رضایی', en: 'S Rezai', ar: '' } }, points: 12500, rank: 1, badges: [] } as LeaderboardUser,
            { id: '2', user: { fullName: { fa: 'علی محمدی', en: 'A Mohammadi', ar: '' } }, points: 11800, rank: 2, badges: [] } as LeaderboardUser,
            { id: '3', user: { fullName: { fa: 'مریم حسینی', en: 'M Hosseini', ar: '' } }, points: 9500, rank: 3, badges: [] } as LeaderboardUser,
        ]);
        setIsLoading(false);


    }, [state.activeContext, apiClient]);

    const getAvatar = (user: UserScore['user']) => {
        if (user.profilePictureUrl) return user.profilePictureUrl;
        const firstLetter = user.fullName?.fa?.charAt(0) || '?';
        return `https://placehold.co/80x80/161b22/8b5cf6?text=${encodeURIComponent(firstLetter)}`;
    };

    if (isLoading) return <LoadingComponent />;

    return (
        <div>
            <h1 className="text-4xl font-black mb-8">{t('sidebar.leaderboard')}</h1>

            <SectionCard>
                <div className="flex flex-col">
                    {/* Header */}
                    <div className="grid grid-cols-12 gap-4 px-4 py-2 text-text-secondary font-bold border-b border-border-color">
                        <div className="col-span-1 text-center">#</div>
                        <div className="col-span-7 md:col-span-5">کاربر</div>
                        <div className="col-span-4 md:col-span-3 text-center">امتیاز</div>
                        <div className="hidden md:col-span-3 md:block text-center">نشان‌ها</div>
                    </div>

                    {/* Rows */}
                    {users.map((user) => (
                        <div key={user.id} className={`grid grid-cols-12 gap-4 px-4 py-3 items-center rounded-lg transition-colors hover:bg-bg-tertiary/60 ${user.rank < 4 ? 'font-bold' : ''}`}>
                            {/* Rank */}
                            <div className="col-span-1 text-center text-xl">
                                {user.rank === 1 && '🥇'}
                                {user.rank === 2 && '🥈'}
                                {user.rank === 3 && '🥉'}
                                {user.rank > 3 && user.rank}
                            </div>

                            {/* User Info */}
                            <div className="col-span-7 md:col-span-5 flex items-center gap-4">
                                <img
                                    src={getAvatar(user.user)}
                                    alt={user.user.fullName?.fa || ''}
                                    className="w-12 h-12 rounded-full border-2 border-border-color"
                                />
                                <span className="text-foreground">{user.user.fullName?.fa}</span>
                            </div>

                            {/* Points */}
                            <div className="col-span-4 md:col-span-3 text-center text-lg text-primary font-mono">
                                {(user.points || 0).toLocaleString('fa-IR')}
                            </div>

                            {/* Badges */}
                            <div className="hidden md:col-span-3 md:flex justify-center items-center gap-2">
                                {user.badges?.length > 0 ? (
                                    user.badges.map(badge => (
                                        <div key={badge.name} className="tooltip" data-tip={badge.name}>
                                            <Image src={badge.iconUrl} alt={badge.name} width={24} height={24} />
                                        </div>
                                    ))
                                ) : (
                                    <span className="text-text-secondary/50 text-xs">بدون نشان</span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </SectionCard>
        </div>
    );
};

export default LeaderboardPage;