/**
 * @file Collaboration Hub Page.
 * @description Implements the final "Smart Feed" concept with categorized sections
 * and fluid stagger animations to create the feeling of "walking through a community".
 * @version 2.1.0
 */

"use client";

import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import FeedCard from "@/components/organisms/FeedCard";
import FeedSection from "@/components/organisms/FeedSection"; // <-- Import new component
import { User, Post, Kudos } from '@/types';

// --- Enhanced Mock Data with Sections ---
const mockFeed = {
    teamActivities: [
        {
            type: 'NEW_MEMBER',
            data: { user: { id: 'user3', fullName: { fa: 'مریم حسینی' } } as User, teamName: 'طراحی' }
        },
        {
            type: 'NEW_KUDOS',
            data: {
                giver: { id: 'user1', fullName: { fa: 'سارا رضایی' } },
                receiver: { id: 'user2', fullName: { fa: 'علی محمدی' } },
                message: 'برای کمک در حل باگ دیتابیس، ممنونم!'
            } as Kudos
        },
    ],
    projectNews: [
        {
            type: 'NEW_POST',
            data: { id: 'post1', title: { fa: 'چگونه بهترین استفاده را از تایم‌لاین ببریم؟' }, contentBody: 'تایم‌لاین جدید...', author: { id: 'user1', fullName: { fa: 'سارا رضایی' } } } as Post
        },
        {
            type: 'NEW_POST',
            data: { id: 'post2', title: { fa: 'معرفی تم‌های جدید پلتفرم' }, contentBody: 'بیش از ۵۰ تم جدید...', author: { id: 'user2', fullName: { fa: 'علی محمدی' } } } as Post
        },
    ]
};


const CollaborationHubPage = () => {
    const { t } = useAppContext();

    return (
        <div className="max-w-3xl mx-auto">
            {/* Page Header (unchanged) */}
            <div className="text-center mb-12">
                <h1 className="text-4xl font-black flex items-center justify-center gap-3">
                    <Icon name="Handshake" className="w-10 h-10 text-primary" />
                    <span>{t('sidebar.collaborationHub')}</span>
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    آخرین رویدادها، گفتگوها و فعالیت‌های تیم شما در یک نگاه.
                </p>
            </div>


            {/* Smart Feed Container */}
            <div className="space-y-12">
                {/* Section 1: Team Activities */}
                <FeedSection icon="Users" title="فعالیت‌های تیم">
                    {mockFeed.teamActivities.map((item, index) => (
                        <FeedCard key={`team-${index}`} item={item as any} />
                    ))}
                </FeedSection>

                {/* Section 2: Project News */}
                <FeedSection icon="Newspaper" title="اخبار پروژه">
                    {mockFeed.projectNews.map((item, index) => (
                        <FeedCard key={`news-${index}`} item={item as any} />
                    ))}
                </FeedSection>
            </div>
        </div>
    );
};

export default CollaborationHubPage;