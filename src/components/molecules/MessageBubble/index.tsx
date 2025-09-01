/**
 * @file MessageBubble Component
 * @version 3.0.0
 * @description Polymorphic component that renders text, entity mentions, and voice messages.
 */
"use client";

import { motion } from 'framer-motion';
import { Message, EntityStub, VoiceContent } from '@/types';
import { useAppContext } from '@/context/AppContext';
import UserAvatar from '../../atoms/UserAvatar';
import Icon from '../../atoms/Icon';
import Link from 'next/link';
import { useState } from 'react';

type MessageBubbleProps = {
    message: Message;
};

const EntityMentionCard = ({ entity }: { entity: EntityStub }) => {
    const { t } = useAppContext();
    const entityPath = `/blog/${entity.type.toLowerCase()}/${entity.handle || entity.id}`;

    return (
        <div className="entity-card">
            <div className="entity-card-header">
                <Icon name={"FolderKanban"} className="w-5 h-5" />
                <span className="font-bold">{t(`entity.${entity.type.toLowerCase()}`)}</span>
            </div>
            <p className="entity-card-title">{entity.name}</p>
            <div className="entity-card-actions">
                <Link href={entityPath} className="action-button">
                    <Icon name="ExternalLink" className="w-4 h-4 me-1" />
                    {t('actions.view')}
                </Link>
            </div>
        </div>
    );
};

const VoiceMessagePlayer = ({ content }: { content: VoiceContent }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    return (
        <div className="flex items-center gap-2 p-2 rounded-lg bg-background/50 w-64">
            <button onClick={() => setIsPlaying(!isPlaying)} className="p-2 rounded-full bg-primary/20 text-primary">
                <Icon name={isPlaying ? 'Pause' : 'Play'} />
            </button>
            <div className="w-full h-1 bg-muted rounded-full">
                <div className="h-1 bg-primary rounded-full" style={{ width: '30%' }}></div>
            </div>
            <span className="text-xs font-mono text-muted-foreground">{content.duration}s</span>
        </div>
    );
}

const MessageBubble = ({ message }: MessageBubbleProps) => {
    const { state } = useAppContext();
    const isOwnMessage = message.sender.id === state.user?.id;

    const renderContent = () => {
        switch (message.content.type) {
            case 'ENTITY_MENTION':
                return (
                    <>
                        <p>{(message.content as any).body}</p>
                        <EntityMentionCard entity={(message.content as any).entity} />
                    </>
                );
            case 'VOICE':
                return <VoiceMessagePlayer content={message.content as VoiceContent} />;
            case 'TEXT':
            default:
                return <p>{(message.content as any).body}</p>;
        }
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className={`message-group ${isOwnMessage ? 'is-own' : 'is-other'}`}
        >
            {!isOwnMessage && <UserAvatar user={message.sender} size="sm" />}
            <div className="message-content-container">
                {!isOwnMessage && <p className="font-bold text-sm mb-1 text-muted-foreground">{message.sender.fullName?.fa}</p>}
                <div className="message-bubble">
                    {renderContent()}
                </div>
            </div>
        </motion.div>
    );
};

export default MessageBubble;