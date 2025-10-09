// src/app/panel/home/HomePage.presentational.tsx (New component)

/**
 * @file Home Page (User Cockpit) - Presentational
 * @description Renders the layout and widgets for the user's personal dashboard.
 * @version 6.0.0
 */
"use client";

import { motion } from 'framer-motion';
import { HomePageProps } from '@/types/dashboard';
import LoadingComponent from '@/components/organisms/LoadingComponent';
import { ProjectSummaryWidget } from '@/components/organisms/Dashboard/ProjectSummaryWidget';
import { MyDayWidget } from '@/components/organisms/MyDayWidget';
import { WelcomeHeader } from "@/components/organisms/WelcomeHeader";
import { ActionItemsWidget } from "@/components/organisms/ActionItemsWidget";
import { NotificationsWidget } from "@/components/organisms/NotificationsWidget";
import { MyActivityWidget } from "@/components/organisms/MyActivityWidget";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
};

const HomePage = ({
                      isLoading,
                      userName,
                      myDay,
                      actionItems,
                      projectSummaries,
                      notifications,
                      myRecentActivity,
                      events, onToggleTask,
                      onEventClick
                  }: HomePageProps) => {
    if (isLoading) {
        return <LoadingComponent />;
    }

    return (
        <motion.div initial="hidden" animate="visible" variants={containerVariants}>
            <motion.div variants={itemVariants}>
                <WelcomeHeader name={userName} />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start mt-8">
                {/* Main Column (Action Zone) */}
                <motion.div className="lg:col-span-2 space-y-8" variants={containerVariants}>
                    <motion.div variants={itemVariants}>
                        <MyDayWidget
                            tasks={myDay.tasks}
                            events={events}
                            onToggleTask={onToggleTask}
                            onEventClick={onEventClick}
                            isLoading={isLoading}
                        />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                        <ActionItemsWidget onItemClick={() => {}} isLoading={isLoading} items={actionItems} />
                    </motion.div>
                </motion.div>

                {/* Sidebar Column (Status Zone) */}
                <motion.div className="lg:col-span-1 space-y-8" variants={containerVariants}>
                    <motion.div variants={itemVariants}>
                        <ProjectSummaryWidget onProjectClick={() => {}} isLoading={isLoading} projects={projectSummaries} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                        <NotificationsWidget isLoading={isLoading} onNotificationClick={() => {}} onViewAllClick={() => {}} notifications={notifications} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                        <MyActivityWidget isLoading={isLoading} onViewAllClick={() => {}} onActivityClick={() => {}} activities={myRecentActivity} />
                    </motion.div>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default HomePage;