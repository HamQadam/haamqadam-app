/**
 * @file FeedCard component.
 * @description A polymorphic, interactive card for the Smart Feed, supporting various event types.
 * @version 2.0.0
 */
"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '@/components/atoms/Icon';
import { User, Post, Kudos, Task } from '@/types';
import { useAppContext } from '@/context/AppContext';
import UserAvatar from '@/components/atoms/UserAvatar';
import { useInteractable } from '@/hooks/useInteractable';

type Achievement = { title: string; description: string };

type FeedItemData =
    | { type: 'NEW_MEMBER'; data: { user: User; teamName: string; } }
    | { type: 'NEW_POST'; data: Post }
    | { type: 'NEW_KUDOS'; data: Kudos }
    | { type: 'TASK_COMPLETED'; data: Task }
    | { type: 'NEW_ACHIEVEMENT'; data: Achievement };

interface FeedCardProps {
    item: FeedItemData;
}

const FeedCard = ({ item }: FeedCardProps) => {
    const { t } = useAppContext();
    const [kudosed, setKudosed] = useState(false);

    // Make the entire card interactable
    const { wrapperProps } = useInteractable({
        entity: { type: 'POST', id: (item.data as any).id || '' } // Example entity
    });

    const renderContent = () => {
        switch (item.type) {
            case 'NEW_MEMBER':
                return (
                    <div className="flex items-center gap-4">
                        <UserAvatar user={item.data.user} />
                        <div>
                            <p className="font-semibold text-foreground">
                                <span className="text-primary">{item.data.user.fullName.fa}</span> به تیم «{item.data.teamName}» پیوست.
                            </p>
                            <p className="text-sm text-muted-foreground">بهشون خوش‌آمد بگید!</p>
                        </div>
                    </div>
                );
            case 'NEW_POST':
                return (
                    <div>
                        <div className="flex items-center gap-3 mb-3">
                            <UserAvatar user={item.data.author} size="sm" />
                            <p className="text-sm text-muted-foreground">پست جدیدی توسط <span className="font-bold text-primary">{item.data.author.fullName.fa}</span> منتشر شد.</p>
                        </div>
                        <div className="p-4 bg-background rounded-lg border border-border">
                            <h4 className="font-bold text-lg text-foreground">{item.data.title.fa}</h4>
                        </div>
                    </div>
                );
            case 'NEW_KUDOS':
                return (
                    <div className="flex items-center gap-4">
                        <Icon name="Sparkles" className="w-8 h-8 text-special" />
                        <div>
                            <p className="font-semibold text-foreground">
                                <span className="text-primary">{item.data.giver.fullName.fa}</span> از <span className="text-primary">{item.data.receiver.fullName.fa}</span> قدردانی کرد!
                            </p>
                            <p className="text-sm text-muted-foreground italic mt-1">"{item.data.message}"</p>
                        </div>
                    </div>
                );
            case 'TASK_COMPLETED':
                return (
                    <div className="flex items-center gap-4">
                        <Icon name="CircleCheckBig" className="w-8 h-8 text-success" />
                        <div>
                            <p className="font-semibold text-foreground">
                                <span className="text-primary">{item.data.assignee?.fullName.fa}</span> تسک زیر را تکمیل کرد:
                            </p>
                            <p className="text-sm text-foreground font-bold mt-1">"{item.data.title.fa}"</p>
                        </div>
                    </div>
                );
            case 'NEW_ACHIEVEMENT':
                return (
                    <div className="feed-card-content achievement">
                        <Icon name="Trophy" className="w-12 h-12 text-warning" />
                        <h3 className="text-2xl font-black gradient-text mt-2">{item.data.title}</h3>
                        <p className="text-muted-foreground mt-1">{item.data.description}</p>
                    </div>
                );
            default:
                return <p>رویداد ناشناخته</p>;
        }
    };

    return (
        <motion.div
            {...wrapperProps}
            layout
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="bg-card p-5 rounded-xl border border-border shadow-sm"
        >
            {renderContent()}
            <div className="feed-card-footer">
                <button onClick={() => setKudosed(!kudosed)} className="feed-action-button">
                    <Icon name="Sparkles" className={`kudos-icon ${kudosed ? 'kudosed' : ''}`} />
                    <span>قدردانی</span>
                </button>
                <button className="feed-action-button">
                    <Icon name="MessageSquare" />
                    <span>نظر دادن</span>
                </button>
            </div>
        </motion.div>
    );
};

export default FeedCard;