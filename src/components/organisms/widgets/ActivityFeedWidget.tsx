/**
 * @file Activity Feed Widget
 * @description Displays a feed of recent activities using standardized, animated components.
 * @version 3.0.0
 */
"use client";

import { FeedItem } from '@/types';
import { useAppContext } from "@/context/AppContext";
import SectionCard from '../cards/SectionCard';
import FeedCard from '../cards/FeedCard';
import Button from '@/components/atoms/Button';
import FeedSection from '../../../app/panel/(hubs)/home/components/FeedSection';
import {useTranslator} from "@/lib/useTranslator"; // Assuming FeedSection is available

export const ActivityFeedWidget = ({ items }: { items: FeedItem[] }) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)

    // In a real app, these would come from API calls or context
    const handleComment = (itemId: string) => console.log(`Comment on ${itemId}`);
    const handleGiveKudos = (itemId: string) => console.log(`Give kudos to ${itemId}`);

    return (
        <SectionCard>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">{t('dashboard.activityFeed.title')}</h2>
                <Button variant="secondary" className="!py-1 !px-3 !text-xs">{t('actions.viewAll')}</Button>
            </div>

            {/* Using FeedSection provides consistent headers and stagger animations */}
            <FeedSection icon="Users" title={t('dashboard.activityFeed.teamActivity')}>
                {items.map((item, index) => (
                    <FeedCard
                        key={index}
                        item={item as any}
                        onComment={handleComment}
                        onGiveKudos={handleGiveKudos}
                    />
                ))}
            </FeedSection>
        </SectionCard>
    );
};