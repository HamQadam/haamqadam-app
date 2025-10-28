/**
 * @file FeedCard component.
 * @description A polymorphic, interactive card for the Smart Feed, supporting various event types.
 * Refactored for better styling, animations, and real-world interactions.
 * @version 3.0.0
 */
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Icon from "@/components/atoms/Icon";
import {User, Post, Kudos, I18nString} from "@/types";
import { useAppContext } from "@/context/AppContext";
import UserAvatar from "@/components/atoms/UserAvatar";
import { useInteractable } from "@/hooks/useInteractable";
import {Task} from "@/types/tasks";
import {useTranslator} from "@/lib/useTranslator";

// The data types remain the same, ready for API data
type Achievement = { title: I18nString; description: I18nString };
export type FeedItemData =
    | { type: "NEW_MEMBER"; data: { user: User; teamName: I18nString } }
    | { type: "NEW_POST"; data: Post }
    | { type: "NEW_KUDOS"; data: Kudos }
    | { type: "TASK_COMPLETED"; data: Task }
    | { type: "NEW_ACHIEVEMENT"; data: Achievement };

interface FeedCardProps {
    item: FeedItemData;
    onComment: (itemId: string) => void;
    onGiveKudos: (itemId: string) => void;
}

/* --- Content Sub-components --- */
const NewMemberContent = ({ data }: { data: { user: User; teamName: I18nString } }) => {
    const { state } = useAppContext();
    const t = useTranslator(state.language)

    return (
        <div className="flex items-center gap-4">
            <UserAvatar user={data.user} />
            <div>
                <p className="font-semibold text-foreground">
                    <span className="text-primary">{data.user?.fullName[state.language]}</span> {t('feed.joinedTeam', { teamName: data.teamName[state.language] })}
                </p>
                <p className="text-sm text-muted-foreground">{t('feed.welcomeMessage')}</p>
            </div>
        </div>
    );
}

const NewPostContent = ({ data }: { data: Post }) => {
    const { state } = useAppContext();
    const t = useTranslator(state.language)
    return (
        <div>
            <div className="flex items-center gap-3 mb-3">
                <UserAvatar user={data.author} size="sm" />
                <p className="text-sm text-muted-foreground">
                    {t('feed.newPostBy', { authorName: data.author.fullName[state.language] })}
                </p>
            </div>
            <div className="entity-card">
                <h4 className="font-bold text-lg text-foreground">{data.title[state.language]}</h4>
            </div>
        </div>
    );
};

const KudosContent = ({ data }: { data: Kudos }) => {
    const { state } = useAppContext();
    const t = useTranslator(state.language)

    return (
        <div className="flex items-center gap-4">
            <Icon name="Sparkles" className="w-8 h-8 text-special" />
            <div>
                <p className="font-semibold text-foreground">
                    {t('feed.gaveKudos', { giverName: data.giver.fullName[state.language], receiverName: data.receiver.fullName[state.language] })}
                </p>
                <p className="text-sm text-muted-foreground italic mt-1">&#34;{data.message}&#34;</p>
            </div>
        </div>
    );
};

const TaskCompletedContent = ({ data }: { data: Task }) => {
    const { state } = useAppContext();
    const t = useTranslator(state.language)

    return (
        <div className="flex items-center gap-4">
            <Icon name="CircleCheckBig" className="w-8 h-8 text-success" />
            <div>
                <p className="font-semibold text-foreground">
                    {t('feed.taskCompletedBy', { assigneeName: data.assignee?.fullName[state.language] })}
                </p>
                <p className="text-sm text-foreground font-bold mt-1">&#34;{data.title[state.language]}&#34;</p>
            </div>
        </div>
    );
};

const AchievementContent = ({ data }: { data: Achievement }) => {
    const {state} = useAppContext();

    return (
        <div className="feed-card-content achievement">
            <Icon name="Trophy" className="w-12 h-12 text-warning" />
            <h3 className="text-2xl font-black gradient-text mt-2">{data.title[state.language]}</h3>
            <p className="text-muted-foreground mt-1">{data.description[state.language]}</p>
        </div>
    );
}

/* --- Main Component --- */
const FeedCard = ({ item, onComment, onGiveKudos }: FeedCardProps) => {
    const [kudosed, setKudosed] = useState(false);

    // Get the ID of the underlying entity for interactions
    const entityId = (item.data as any).id || '';
    const entityType = item.type === 'NEW_POST' ? 'POST' : item.type === 'TASK_COMPLETED' ? 'TASK' : 'USER';

    const { wrapperProps } = useInteractable({
        entity: { type: entityType, id: entityId },
    });

    const handleKudosClick = () => {
        setKudosed(!kudosed);
        onGiveKudos(entityId);
    };

    const renderContent = () => {
        switch (item.type) {
            case "NEW_MEMBER": return <NewMemberContent data={item.data} />;
            case "NEW_POST": return <NewPostContent data={item.data} />;
            case "NEW_KUDOS": return <KudosContent data={item.data} />;
            case "TASK_COMPLETED": return <TaskCompletedContent data={item.data} />;
            case "NEW_ACHIEVEMENT": return <AchievementContent data={item.data} />;
            default: return <p>Unknown event type</p>;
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
                <button onClick={handleKudosClick} className="feed-action-button">
                    <Icon name="Sparkles" className={`kudos-icon ${kudosed ? "kudosed" : ""}`} />
                    <span>{kudosed ? 'Sent!' : 'Kudos'}</span>
                </button>
                <button onClick={() => onComment(entityId)} className="feed-action-button">
                    <Icon name="MessageSquare" />
                    <span>Comment</span>
                </button>
            </div>
        </motion.div>
    );
};

export default FeedCard;