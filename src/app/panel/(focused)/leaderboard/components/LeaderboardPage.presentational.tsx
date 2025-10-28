// src/app/panel/leaderboard/LeaderboardPage.presentational.tsx (New Component)

/**
 * @file Leaderboard Page - Presentational
 * @description Renders the UI for the gamified leaderboard.
 * @version 5.0.0
 */
"use client";

import { motion } from "framer-motion";
import { useAppContext } from "@/context/AppContext";
import LoadingComponent from "../../../../../components/organisms/share/LoadingComponent";
import SectionCard from "../../../../../components/organisms/cards/SectionCard";
import UserAvatar from "@/components/atoms/UserAvatar";
import Icon from "@/components/atoms/Icon";
import Podium from "./Podium";
import { LeaderboardPageProps } from '@/types/leaderboard';
import {useTranslator} from "@/lib/useTranslator";

const LeaderboardPage = ({ users, isLoading }: LeaderboardPageProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);

    if (isLoading) {
        return <LoadingComponent />;
    }

    const topThree = users.slice(0, 3);
    const restOfUsers = users.slice(3);
    const maxPoints = users[0]?.points || 1; // Used for calculating progress bar width

    return (
        <div>
            <header className="text-center mb-8">
                <h1 className="text-4xl font-black">{t("sidebar.leaderboard")}</h1>
                <p className="text-lg text-muted-foreground mt-2">{t('leaderboard.description')}</p>
            </header>

            <Podium topThree={topThree} />

            <SectionCard className="mt-8">
                <motion.div
                    layout
                    className="flex flex-col"
                    initial="hidden"
                    animate="visible"
                    variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
                >
                    {restOfUsers.map((user) => (
                        <motion.div
                            key={user.id}
                            layout
                            variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
                            className="list-row leaderboard-list-row"
                        >
                            <div className="col-span-1 text-center font-bold text-lg text-muted-foreground">{user.rank}</div>
                            <div className="col-span-6 md:col-span-5 flex items-center gap-4">
                                <UserAvatar user={user.user} />
                                <span className="font-bold text-foreground">{user.user.fullName.fa}</span>
                            </div>
                            <div className="points-cell">
                                <div className="points-bar-bg">
                                    <motion.div
                                        className="points-bar-fg"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${(user.points / maxPoints) * 100}%` }}
                                        transition={{ duration: 0.8, ease: 'easeOut' }}
                                    />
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