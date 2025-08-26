/**
 * @file FeedCard component.
 * @description A polymorphic card component designed to render various types of events
 * within the Collaboration Hub's SmartFeed (e.g., new members, new posts, events).
 * @version 1.0.0
 */
"use client";

import { motion } from 'framer-motion';
import Icon from '@/components/atoms/Icon';
import {User, Post, Event, Kudos} from '@/types'; // Assuming Event type exists or will be added

// Union type for all possible data the card can display
type FeedItemData =
    | { type: 'NEW_MEMBER'; data: { user: User; teamName: string; } }
    | { type: 'NEW_POST'; data: Post }
    | { type: 'NEW_EVENT'; data: Event }
    | { type: 'NEW_KUDOS'; data: Kudos }; // <-- New type added

interface FeedCardProps {
    item: FeedItemData;
}

const FeedCard = ({ item }: FeedCardProps) => {
    const renderContent = () => {
        switch (item.type) {
            case 'NEW_MEMBER':
                return (
                    <div className="flex items-center gap-4">
                        <Icon name="UserPlus" className="w-8 h-8 text-success" />
                        <div>
                            <p className="font-semibold">
                                <span className="text-primary">{item.data.user.fullName.fa}</span> به تیم «{item.data.teamName}» پیوست.
                            </p>
                            <p className="text-sm text-muted-foreground">خوش آمدید!</p>
                        </div>
                    </div>
                );

            case 'NEW_POST':
                return (
                    <div className="flex flex-col">
                        <div className="flex items-center gap-3 mb-3">
                            <Icon name="FileText" className="w-6 h-6 text-info" />
                            <p className="font-semibold">پست جدیدی توسط <span className="text-primary">{item.data.author.fullName.fa}</span> منتشر شد.</p>
                        </div>
                        <div className="p-4 bg-background rounded-lg border border-border">
                            <h4 className="font-bold text-lg">{item.data.title.fa}</h4>
                            <p className="text-muted-foreground mt-1 text-sm">{item.data.contentBody.substring(0, 100)}...</p>
                        </div>
                    </div>
                );

            case "NEW_EVENT":
                return (
                    <div className="flex flex-col"></div>
                )

            case 'NEW_KUDOS':
                return (
                    <div className="flex items-center gap-4">
                        <Icon name="Sparkles" className="w-8 h-8 text-yellow-500" />
                        <div>
                            <p className="font-semibold">
                                <span className="text-primary">{item.data.giver.fullName.fa}</span> به <span className="text-primary">{item.data.receiver.fullName.fa}</span> امتیاز مثبت داد!
                            </p>
                            <p className="text-sm text-muted-foreground italic mt-1">{item.data.message}</p>
                        </div>
                    </div>
                );
            // Add case for 'NEW_EVENT' and others here
            default:
                return <p>رویداد ناشناخته</p>;
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="bg-card p-5 rounded-xl border border-border shadow-sm"
        >
            {renderContent()}
        </motion.div>
    );
};

export default FeedCard;