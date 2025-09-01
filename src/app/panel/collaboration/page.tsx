/**
 * @file Collaboration Hub Page
 * @description Implements an interactive and animated "Smart Feed" with diverse, actionable event cards.
 * @version 3.0.0
 */

"use client";

import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import FeedCard from "@/components/organisms/FeedCard";
import { User, Post, Kudos, Task } from '@/types';
import { motion } from 'framer-motion';
import './collaboration.css'; // ایمپورت استایل‌های جدید

// --- Enhanced Mock Data with More Event Types ---
const mockFeed = [
    { type: 'NEW_ACHIEVEMENT', data: { title: 'پروژه آلفا لانچ شد!', description: 'تیم با موفقیت اولین نسخه پروژه را منتشر کرد.' } },
    { type: 'TASK_COMPLETED', data: { id: 'task-5', title: { fa: 'رفع باگ‌های گزارش شده' }, assignee: { id: 'user2', fullName: { fa: 'علی محمدی' } } } as Task },
    { type: 'NEW_POST', data: { id: 'post1', title: { fa: 'چگونه بهترین استفاده را از تایم‌لاین ببریم؟' }, author: { id: 'user1', fullName: { fa: 'سارا رضایی' } } } as Post },
    { type: 'NEW_KUDOS', data: { giver: { id: 'user1', fullName: { fa: 'سارا رضایی' } }, receiver: { id: 'user2', fullName: { fa: 'علی محمدی' } }, message: 'برای کمک در حل باگ دیتابیس، ممنونم!' } as Kudos },
    { type: 'NEW_MEMBER', data: { user: { id: 'user3', fullName: { fa: 'مریم حسینی' } } as User, teamName: 'طراحی' } },
];

const CollaborationHubPage = () => {
    const { t } = useAppContext();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    return (
        <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-black flex items-center justify-center gap-3">
                    <Icon name="Handshake" className="w-10 h-10 text-primary" />
                    <span>{t('sidebar.collaborationHub')}</span>
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    {t('collaboration.hubSubtitle')}
                </p>
            </div>

            {/* Smart Feed Container */}
            <motion.div
                className="space-y-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {mockFeed.map((item, index) => (
                    <FeedCard key={index} item={item as any} />
                ))}
            </motion.div>
        </div>
    );
};

export default CollaborationHubPage;