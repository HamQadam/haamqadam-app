/**
 * @file Activity Feed Widget
 * @description Displays a feed of recent activities using the standardized FeedCard component.
 * @version 2.0.0
 */
"use client";

import { FeedItem } from '@/types';
import { useAppContext } from "@/context/AppContext";
import SectionCard from '@/components/organisms/SectionCard';
import FeedCard from '@/components/organisms/FeedCard';

export const ActivityFeedWidget = ({ items }: { items: FeedItem[] }) => {
    const { t } = useAppContext();

    return (
        <SectionCard>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">{t('dashboard.activityFeed.title')}</h2>
                <button className="btn-secondary !text-xs !py-1 !px-3">{t('actions.viewAll')}</button>
            </div>
            <div className="space-y-4">
                {items.map((item, index) => (
                    <FeedCard key={index} item={item as any} />
                ))}
            </div>
        </SectionCard>
    );
};