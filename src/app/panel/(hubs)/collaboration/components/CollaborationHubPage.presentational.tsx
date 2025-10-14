// src/app/panel/collaboration/CollaborationHubPage.presentational.tsx (CORRECTED)

/**
 * @file Collaboration Hub Page - Presentational Component
 * @description Renders the three-column layout for the collaboration feed.
 * This version uses the correct grid structure and element order to ensure the layout.
 * @version 8.1.0
 */
"use client";

import { motion } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import FeedCard from "../../../../../components/organisms/cards/FeedCard";
import RightSidebarWidgets from "../../../../../components/organisms/widgets/RightSidebarWidgets";
import CreatorComponent from "./CreatorComponent";
import LeftSidebarFilters from "./LeftSidebarFilters";
import LoadingComponent from '../../../../../components/organisms/share/LoadingComponent';
import { CollaborationHubPageProps } from '@/types/collaboration';
import {useTranslator} from "@/lib/useTranslator";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const CollaborationHubPage = ({
                                  feedItems,
                                  upcomingEvents,
                                  leaderboard,
                                  activeFilter,
                                  isLoading,
                                  error,
                                  onFilterChange,
                                  onComment,
                                  onGiveKudos
                              }: CollaborationHubPageProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);

    const renderFeed = () => {
        if (isLoading) {
            return <LoadingComponent message={t('collaboration.loadingFeed')} />;
        }

        if (error) {
            return <div className="text-center text-destructive py-10">{error}</div>;
        }

        return (
            <motion.div
                className="space-y-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {feedItems.map((item, index) => (
                    <FeedCard
                        key={item.data.id || index}
                        item={item}
                        onComment={() => onComment(item.data.id, item.type)}
                        onGiveKudos={() => {
                            const receiverId = (item.type === 'TASK_COMPLETED' && item.data.assignee)
                                ? item.data.assignee.id
                                : (item.type === 'NEW_KUDOS' ? item.data.receiver.id : '');
                            if (receiverId) onGiveKudos(receiverId);
                        }}
                    />
                ))}
            </motion.div>
        );
    };

    return (
        <div className="w-full max-w-screen-2xl mx-auto">
            <header className="text-center mb-12">
                <h1 className="text-4xl font-black">{t('sidebar.collaborationHub')}</h1>
                <p className="mt-3 text-lg text-muted-foreground">{t('collaboration.hubSubtitle')}</p>
            </header>

            {/* --- CORRECTED 3-COLUMN GRID --- */}
            {/* This structure now matches the original logic that worked correctly. */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

                {/* Right Column (Widgets) */}
                <RightSidebarWidgets
                    upcomingEvents={upcomingEvents}
                    leaderboard={leaderboard}
                />

                {/* Center Column (Feed) - Spans 2 columns on large screens */}
                <main className="lg:col-span-2">
                    <CreatorComponent />
                    <div className="mt-6">
                        {renderFeed()}
                    </div>
                </main>

                {/* Left Column (Filters) */}
                <LeftSidebarFilters
                    activeFilter={activeFilter}
                    onFilterChange={onFilterChange}
                />
            </div>
        </div>
    );
};

export default CollaborationHubPage;