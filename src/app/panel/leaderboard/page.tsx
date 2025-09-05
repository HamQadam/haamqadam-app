/**
 * @file Leaderboard Page.
 * @description A gamified, animated, and visually rich leaderboard with a podium for top players.
 * Now fully standardized with global CSS classes and i18n.
 * @version 4.0.0
 */
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useAppContext } from "@/context/AppContext";
import { UserScore, UserSummary } from "@/types";
import LoadingComponent from "@/components/organisms/LoadingComponent";
import SectionCard from "@/components/organisms/SectionCard";
import UserAvatar from "@/components/atoms/UserAvatar";
import Icon from "@/components/atoms/Icon";

type LeaderboardUser = UserScore & { rank: number; user: UserSummary; badges: { nameKey: string; icon: React.ComponentProps<typeof Icon>["name"] }[]; };

const loadMockData = (): LeaderboardUser[] => [
    { id: "1", user: { fullName: { fa: "سارا رضایی" } }, points: 12500, rank: 1, badges: [{ nameKey: "leaderboard.badges.pioneer", icon: "Rocket" }, { nameKey: "leaderboard.badges.contributor", icon: "Award" }] } as any,
    { id: "2", user: { fullName: { fa: "علی محمدی" } }, points: 11800, rank: 2, badges: [{ nameKey: "leaderboard.badges.bugSlayer", icon: "Bug" }] } as any,
    { id: "3", user: { fullName: { fa: "مریم حسینی" } }, points: 9500, rank: 3, badges: [] } as any,
    { id: "4", user: { fullName: { fa: "رضا امینی" } }, points: 8700, rank: 4, badges: [] } as any,
];

const Podium = ({ topThree }: { topThree: LeaderboardUser[] }) => {
    const rankIcons: Record<1 | 2 | 3, string> = { 1: "🥇", 2: "🥈", 3: "🥉" };
    const order: (1 | 2 | 3)[] = [2, 1, 3];

    return (
        <div className="podium-container mb-12">
            {order.map(rank => {
                const user = topThree.find((u) => u.rank === rank);
                if (!user) return null;
                return (
                    <motion.div key={rank} initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 * rank }} className={`podium-card podium-rank-${user.rank}`}>
                        <div className="podium-rank-icon">{rankIcons[rank]}</div>
                        <UserAvatar user={user.user} size="lg" className="!w-24 !h-24" />
                        <h3 className="text-xl font-bold mt-3 text-foreground">{user.user.fullName.fa}</h3>
                        <p className="podium-points">{user.points.toLocaleString("fa-IR")}</p>
                    </motion.div>
                );
            })}
        </div>
    );
};

const LeaderboardPage = () => {
    const { t } = useAppContext();
    const [users, setUsers] = useState<LeaderboardUser[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setUsers(loadMockData());
        setIsLoading(false);
    }, []);

    if (isLoading) return <LoadingComponent />;

    const maxPoints = users[0]?.points || 1;

    return (
        <div>
            <header className="text-center mb-8">
                <h1 className="text-4xl font-black">{t("sidebar.leaderboard")}</h1>
                <p className="text-lg text-muted-foreground mt-2">{t('leaderboard.description')}</p>
            </header>

            <Podium topThree={users.slice(0, 3)} />

            <SectionCard>
                <motion.div layout className="flex flex-col" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { staggerChildren: 0.05 } }}>
                    {users.slice(3).map((user) => (
                        <motion.div key={user.id} layout variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }} initial="hidden" animate="visible" className="list-row leaderboard-list-row">
                            <div className="col-span-1 text-center font-bold text-lg text-muted-foreground">{user.rank}</div>
                            <div className="col-span-6 md:col-span-5 flex items-center gap-4">
                                <UserAvatar user={user.user} />
                                <span className="font-bold text-foreground">{user.user.fullName.fa}</span>
                            </div>
                            <div className="points-cell">
                                <div className="points-bar-bg">
                                    <motion.div className="points-bar-fg" initial={{ width: 0 }} animate={{ width: `${(user.points / maxPoints) * 100}%` }} transition={{ duration: 0.8, ease: 'easeOut' }} />
                                </div>
                            </div>
                            <div className="badges-cell">
                                {user.badges.map((badge, i) => (
                                    <div key={i} title={t(badge.nameKey) as string}>
                                        <Icon name={badge.icon} className="badge-icon" />
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </SectionCard>
        </div>
    );
};

export default LeaderboardPage;