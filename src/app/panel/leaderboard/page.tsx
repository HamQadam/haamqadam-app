/**
 * @file Leaderboard Page.
 * @description A gamified, animated, and visually rich leaderboard with a podium for top players.
 * @version 3.0.0
 */
"use client";

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { UserScore, UserSummary } from '@/types';
import LoadingComponent from '@/components/organisms/LoadingComponent';
import SectionCard from '@/components/organisms/SectionCard';
import UserAvatar from '@/components/atoms/UserAvatar';
import Icon from '@/components/atoms/Icon';
import './leaderboard.css';

type LeaderboardUser = UserScore & {
    rank: number;
    user: UserSummary;
    badges: { name: string; icon: React.ComponentProps<typeof Icon>['name'] }[];
};

// --- Sub-components ---

const PodiumCard = ({ user }: { user: LeaderboardUser }) => {
    const rankIcons = { 1: '🥇', 2: '🥈', 3: '🥉' };
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 * user.rank, ease: 'easeOut' }}
            className={`podium-card podium-rank-${user.rank}`}
        >
            <div className="podium-rank-icon">{rankIcons[user.rank as 1|2|3]}</div>
            <UserAvatar user={user.user} size="lg" className="!w-24 !h-24" />
            <h3 className="text-xl font-bold mt-3 text-foreground">{user.user.fullName.fa}</h3>
            <p className="podium-points">{user.points.toLocaleString('fa-IR')}</p>
        </motion.div>
    );
};

const LeaderboardRow = ({ user, maxPoints }: { user: LeaderboardUser, maxPoints: number }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="leaderboard-list-row"
        >
            <div className="rank-cell">{user.rank}</div>
            <div className="user-cell">
                <UserAvatar user={user.user} size="md" />
                <span className="font-bold text-foreground">{user.user.fullName.fa}</span>
            </div>
            <div className="points-cell">
                <div className="points-bar-bg">
                    <div className="points-bar-fg" style={{ width: `${(user.points / maxPoints) * 100}%` }} />
                </div>
                <p className="text-sm text-end mt-1 font-mono text-muted-foreground">{user.points.toLocaleString('fa-IR')}</p>
            </div>
            <div className="badges-cell">
                {user.badges.map((badge, i) => (
                    <div key={i} title={badge.name}>
                        <Icon name={badge.icon} className="badge-icon" />
                    </div>
                ))}
            </div>
        </motion.div>
    );
};

const LeaderboardPage = () => {
    const { t } = useAppContext();
    const [users, setUsers] = useState<LeaderboardUser[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Mock data with badges
        const mockData: LeaderboardUser[] = [
            { id: '1', scopeType: 'TEAM', scopeId: '', user: { fullName: { fa: 'سارا رضایی' } } as UserSummary, points: 12500, rank: 1, badges: [{name: 'پیشگام', icon: 'Rocket'}, {name: 'مشارکت‌کننده برتر', icon: 'Award'}] },
            { id: '2', scopeType: 'TEAM', scopeId: '', user: { fullName: { fa: 'علی محمدی' } } as UserSummary, points: 11800, rank: 2, badges: [{name: 'اشکال‌زدا', icon: 'Bug'}] },
            { id: '3', scopeType: 'TEAM', scopeId: '', user: { fullName: { fa: 'مریم حسینی' } } as UserSummary, points: 9500, rank: 3, badges: [] },
            { id: '4', scopeType: 'TEAM', scopeId: '', user: { fullName: { fa: 'رضا امینی' } } as UserSummary, points: 8700, rank: 4, badges: [] },
            { id: '5', scopeType: 'TEAM', scopeId: '', user: { fullName: { fa: 'امید امینی' } } as UserSummary, points: 7200, rank: 5, badges: [{name: 'خوش‌فکر', icon: 'Lightbulb'}] },
        ];
        setUsers(mockData);
        setIsLoading(false);
    }, []);

    if (isLoading) return <LoadingComponent />;
    if (users.length === 0) return <SectionCard><p>لیدربورد خالی است.</p></SectionCard>;

    const topThree = users.slice(0, 3);
    const restOfUsers = users.slice(3);
    const maxPoints = users[0]?.points || 1;

    return (
        <div>
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.leaderboard')}</h1>
            </header>

            {/* Podium Section */}
            <div className="podium-container mb-12">
                {topThree.find(u => u.rank === 2) && <PodiumCard user={topThree.find(u => u.rank === 2)!} />}
                {topThree.find(u => u.rank === 1) && <PodiumCard user={topThree.find(u => u.rank === 1)!} />}
                {topThree.find(u => u.rank === 3) && <PodiumCard user={topThree.find(u => u.rank === 3)!} />}
            </div>

            {/* Rest of the Leaderboard */}
            <SectionCard>
                <div className="flex flex-col">
                    {restOfUsers.map((user) => (
                        <LeaderboardRow key={user.id} user={user} maxPoints={maxPoints} />
                    ))}
                </div>
            </SectionCard>
        </div>
    );
};

export default LeaderboardPage;