// src/components/organisms/Podium/index.tsx (Refined)

/**
 * @file Podium Component
 * @description Renders a gamified podium for the top three users on the leaderboard.
 * @version 2.0.0
 */
"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import { useAppContext } from "@/context/AppContext";
import UserAvatar from "@/components/atoms/UserAvatar";
import { LeaderboardUser } from "@/types/leaderboard"; // Import the centralized type

interface PodiumProps {
    topThree: LeaderboardUser[];
}

const Podium = ({ topThree }: PodiumProps) => {
    const { state: { language } } = useAppContext();
    const rankIcons: Record<number, string> = { 1: "🥇", 2: "🥈", 3: "🥉" };

    // The visual order of the podium: 2nd, 1st, 3rd
    const displayOrder: (1 | 2 | 3)[] = [2, 1, 3];

    // Create a Map for efficient and safe user lookup by rank.
    // This is slightly more robust than using .find() repeatedly.
    const userMap = useMemo(() =>
            new Map(topThree.map(user => [user.rank, user])),
        [topThree]
    );

    return (
        <div className="podium-container mb-12">
            {displayOrder.map(rank => {
                const user = userMap.get(rank);
                if (!user) {
                    // Render a placeholder or null if a rank is missing
                    return <div key={rank} />;
                }

                return (
                    <motion.div
                        key={rank}
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 * rank }}
                        className={`podium-card podium-rank-${user.rank}`}
                    >
                        <div className="podium-rank-icon">{rankIcons[rank]}</div>
                        <UserAvatar user={user.user} size="lg" className="!w-24 !h-24" />
                        <h3 className="text-xl font-bold mt-3 text-foreground">{user.user.fullName?.[language]}</h3>
                        <p className="podium-points">
                            {user.points.toLocaleString(language === 'fa' ? 'fa-IR' : 'en-US')}
                        </p>
                    </motion.div>
                );
            })}
        </div>
    );
};

export default Podium;