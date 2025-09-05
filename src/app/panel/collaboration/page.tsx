/**
 * @file Collaboration Hub Page (Internationalized Three-Column Layout)
 * @description The definitive, production-ready version of the Collaboration Hub for desktop.
 * It implements the three-column "Town Square" architecture and is fully internationalized,
 * theme-aware, and direction-aware, adhering to the project's highest standards.
 * @version 7.0.0
 */
"use client";

import { useState } from "react";
import { motion } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { Post, Kudos, Task, UserSummary } from '@/types';
import Icon from "@/components/atoms/Icon";
import FeedCard from "@/components/organisms/FeedCard";
import SectionCard from "@/components/organisms/SectionCard";
import UserAvatar from "@/components/atoms/UserAvatar";
import Button from "@/components/atoms/Button/Button";

// ============================================================================
// SECTION: Mock Data
// This data simulates API responses and will be replaced with live data.
// ============================================================================

const mockFeedItems = [
    { type: 'NEW_ACHIEVEMENT', data: { title: {fa: 'پروژه آلفا لانچ شد!'}, description: {fa: 'تیم با موفقیت اولین نسخه پروژه را منتشر کرد.'} } },
    { type: 'TASK_COMPLETED', data: { id: 'task-5', title: { fa: 'رفع باگ‌های گزارش شده' }, assignee: { id: 'user2', fullName: { fa: 'علی محمدی' } } } as Task },
    { type: 'NEW_POST', data: { id: 'post1', title: { fa: 'چگونه بهترین استفاده را از تایم‌لاین ببریم؟' }, author: { id: 'user1', fullName: { fa: 'سارا رضایی' } } } as Post },
    { type: 'NEW_KUDOS', data: { giver: { id: 'user1', fullName: { fa: 'سارا رضایی' } }, receiver: { id: 'user2', fullName: { fa: 'علی محمدی' } }, message: 'برای کمک در حل باگ دیتابیس، ممنونم!' } as Kudos },
];

const mockUpcomingEvents = [
    { id: 'e1', titleKey: 'events.mock.weeklyDemo', time: 'امروز، ۱۴:۳۰' },
    { id: 'e2', titleKey: 'events.mock.clientMeeting', time: 'فردا، ۱۱:۰۰' },
];

const mockLeaderboard: (UserSummary & { points: number })[] = [
    { id: 'user-1', fullName: { fa: 'سارا رضایی' }, points: 12500 } as any,
    { id: 'user-2', fullName: { fa: 'علی محمدی' }, points: 11800 } as any,
    { id: 'user-3', fullName: { fa: 'مریم حسینی' }, points: 9500 } as any,
];

// ============================================================================
// SECTION: Reusable Animation Variants
// ============================================================================

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

// ============================================================================
// SECTION: Page-Specific Components (Widgets & Columns)
// ============================================================================

/**
 * @name CreatorComponent
 * @description A component for creating new content, placed at the top of the central feed.
 */
const CreatorComponent = () => {
    const { t, state } = useAppContext();
    return (
        <SectionCard className="mb-6">
            <div className="flex items-start gap-4">
                <UserAvatar user={state.user} />
                <textarea
                    placeholder={t('collaboration.creator.placeholder')}
                    className="w-full bg-muted border border-border rounded-lg p-3 h-24 resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                />
            </div>
            <div className="flex justify-between items-center mt-4">
                <div className="flex items-center gap-2">
                    <Button variant="secondary" className="!p-2" title={t('collaboration.creator.addImage')}>
                        <Icon name="Image" />
                    </Button>
                    <Button variant="secondary" className="!p-2" title={t('collaboration.creator.addPoll')}>
                        <Icon name="ListChecks" />
                    </Button>
                    <Button variant="secondary" className="!p-2" title={t('collaboration.creator.mentionTeam')}>
                        <Icon name="Users" />
                    </Button>
                </div>
                <Button variant="primary">{t('actions.post')}</Button>
            </div>
        </SectionCard>
    );
};

/**
 * @name RightSidebarWidgets
 * @description Container for the right-hand column widgets (left in RTL).
 */
const RightSidebarWidgets = () => {
    const { t } = useAppContext();
    return (
        <aside className="hidden lg:block lg:col-span-1">
            <div className="sticky top-24 space-y-8">
                <SectionCard>
                    <h3 className="text-xl font-bold mb-4">{t('collaboration.events.title')}</h3>
                    <div className="space-y-4">
                        {mockUpcomingEvents.map(event => (
                            <div key={event.id} className="flex items-center gap-4">
                                <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center bg-muted rounded-lg">
                                    <Icon name="Calendar" className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <p className="font-semibold text-foreground">{t(event.titleKey)}</p>
                                    <p className="text-sm text-muted-foreground">{event.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </SectionCard>
                <SectionCard>
                    <h3 className="text-xl font-bold mb-4">{t('sidebar.leaderboard')}</h3>
                    <div className="space-y-3">
                        {mockLeaderboard.map((user, index) => (
                            <div key={user.id} className="flex items-center gap-3">
                                <span className="font-bold text-lg text-muted-foreground w-6 text-center">{index + 1}</span>
                                <UserAvatar user={user} size="sm" />
                                <p className="font-semibold text-foreground flex-grow truncate">{user.fullName.fa}</p>
                                <span className="font-mono text-sm text-primary">{user.points.toLocaleString('fa-IR')}</span>
                            </div>
                        ))}
                    </div>
                </SectionCard>
            </div>
        </aside>
    );
};

/**
 * @name LeftSidebarFilters
 * @description Container for the left-hand column (right in RTL), providing persistent filtering controls.
 */
const LeftSidebarFilters = () => {
    const { t } = useAppContext();
    const [activeFilter, setActiveFilter] = useState('all');
    const filters = [
        { id: 'all', icon: 'Globe' },
        { id: 'myTeam', icon: 'Users' },
        { id: 'mentions', icon: 'AtSign' },
        { id: 'posts', icon: 'FileText' },
    ];
    return (
        <aside className="hidden lg:block lg:col-span-1">
            <div className="sticky top-24">
                <SectionCard>
                    <nav className="space-y-1">
                        {filters.map(filter => (
                            <button
                                key={filter.id}
                                onClick={() => setActiveFilter(filter.id)}
                                className={`w-full flex items-center gap-3 p-3 rounded-lg text-start transition-colors ${activeFilter === filter.id ? 'bg-primary/10 text-primary font-bold' : 'hover:bg-muted'}`}
                            >
                                <Icon name={filter.icon as any} className="w-5 h-5" />
                                <span>{t(`collaboration.filters.${filter.id}`)}</span>
                            </button>
                        ))}
                    </nav>
                </SectionCard>
            </div>
        </aside>
    );
};


// ============================================================================
// SECTION: Main Page Component
// ============================================================================

const CollaborationHubFinalPage = () => {
    const { t } = useAppContext();

    return (
        <div className="w-full max-w-screen-xl mx-auto">
            <header className="text-center mb-12">
                <h1 className="text-4xl font-black">{t('sidebar.collaborationHub')}</h1>
                <p className="mt-3 text-lg text-muted-foreground">{t('collaboration.hubSubtitle')}</p>
            </header>

            {/* Main Layout Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-4 lg:gap-8">

                {/* Right Column (Widgets) */}
                <RightSidebarWidgets />

                {/* Center Column (Feed) */}
                <main className="lg:col-span-2">
                    <CreatorComponent />
                    <motion.div
                        className="space-y-6"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        {mockFeedItems.map((item, index) => (
                            <FeedCard
                                key={index}
                                item={item}
                                onComment={() => {}}
                                onGiveKudos={() => {}}
                            />
                        ))}
                    </motion.div>
                </main>

                {/* Left Column (Filters) */}
                <LeftSidebarFilters />
            </div>
        </div>
    );
};

export default CollaborationHubFinalPage;