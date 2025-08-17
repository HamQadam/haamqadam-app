// src/app/(portal)/leaderboard/page.tsx

"use client";

import { useAppContext, User } from "@/context/AppContext";
import SectionCard from "@/components/organisms/SectionCard";
import Image from "next/image";
import {useRouter} from "next/navigation";
import {useEffect, useState} from "react";

// --- Mock Data ---
// A more detailed User type for the leaderboard
type LeaderboardUser = User & {
    points: number;
    rank: number;
    badges: { name: string; iconUrl: string }[];
};

const getAvatar = (url: string | null, name: string) => {
    if (url) return url;
    const firstLetter = name ? name.charAt(0).toUpperCase() : '?';
    return `https://placehold.co/80x80/161b22/8b5cf6?text=${encodeURIComponent(firstLetter)}`;
};

const LeaderboardPage = () => {


    const { t, state, dispatch, apiClient } = useAppContext();
    const router = useRouter();
    const [users, setUsers] = useState<LeaderboardUser[]>([]);

    // Protect the route and fetch data
    useEffect(() => {

        const fetchProfile = async () => {
            try {
                const response = await apiClient.listUsers();
                setUsers((response as {data: {content: LeaderboardUser[]}}).data.content);
            } catch (error) {
                console.error("Failed to fetch profile:", error);
            } finally {
            }
        };

        fetchProfile();
    }, [state.isAuthenticated, router, apiClient, dispatch]);


    return (
        <div>
            <h1 className="text-4xl font-black mb-8">{t('sidebar.leaderboard')}</h1>

            <SectionCard>
                <div className="flex flex-col">
                    {/* Leaderboard Header */}
                    <div className="grid grid-cols-12 gap-4 px-4 py-2 text-text-secondary font-bold border-b border-border">
                        <div className="col-span-1 text-center">#</div>
                        <div className="col-span-5">کاربر</div>
                        <div className="col-span-3 text-center">امتیاز</div>
                        <div className="col-span-3 text-center">نشان‌ها</div>
                    </div>

                    {/* Leaderboard Rows */}
                    {users.map((user, index) => (
                        <div key={user.id} className={`grid grid-cols-12 gap-4 px-4 py-3 items-center rounded-lg transition-colors hover:bg-bg-tertiary/60 ${index < 3 ? 'font-bold' : ''}`}>
                            {/* Rank */}
                            <div className="col-span-1 text-center text-xl">
                                {user.rank === 1 && '🥇'}
                                {user.rank === 2 && '🥈'}
                                {user.rank === 3 && '🥉'}
                                {user.rank > 3 && user.rank}
                            </div>

                            {/* User Info */}
                            <div className="col-span-5 flex items-center gap-4">
                                <img
                                    src={getAvatar(user.avatar, (user.fullName?.en || "?"))}
                                    alt={user.fullName?.en}
                                    className="w-12 h-12 rounded-full border-2 border-border"
                                />
                                <span className="text-foreground">{user.fullName?.fa}</span>
                            </div>

                            {/* Points */}
                            <div className="col-span-3 text-center text-lg text-primary">
                                {(user.points || "0").toLocaleString()}
                            </div>

                            {/* Badges */}
                            <div className="col-span-3 flex justify-center items-center gap-2">
                                {user.badges?.length > 0 ? (
                                    user.badges?.map(badge => (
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