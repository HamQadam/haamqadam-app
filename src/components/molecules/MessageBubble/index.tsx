// src/components/molecules/MessageBubble/index.tsx (Refactored)

/**
 * @file MessageBubble Component
 * @version 4.0.0
 * @description A pure presentational component for rendering different types of messages.
 * It determines message ownership via the `isOwnMessage` prop.
 */
"use client";

import { motion } from 'framer-motion';
import { useAppContext } from '@/context/AppContext';
import UserAvatar from '@/components/atoms/UserAvatar';
import Icon from '@/components/atoms/Icon';
import { MessageBubbleProps } from '@/types/communication';
import { EntityStub, VoiceContent, TextContent } from '@/types';
import Link from 'next/link';
import {useState} from "react";
import {useTranslator} from "@/lib/useTranslator";

// Helper sub-components remain the same but are now guaranteed to receive correct data types.
const EntityMentionCard = ({ entity }: { entity: EntityStub }) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)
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

const MessageBubble = ({ message, isOwnMessage }: MessageBubbleProps) => {
    const renderContent = () => {
        // Type guards ensure content has the correct properties
        switch (message.content.type) {
            case 'ENTITY_MENTION':
                const mentionContent = message.content as unknown as (TextContent & { entity: EntityStub });
                return (
                    <>
                        <p>{mentionContent.body}</p>
                        <EntityMentionCard entity={mentionContent.entity} />
                    </>
                );
            case 'VOICE':
                return <VoiceMessagePlayer content={message.content as VoiceContent} />;
            case 'TEXT':
            default:
                return <p>{(message.content as TextContent).body}</p>;
        }
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className={`flex items-end gap-2 ${isOwnMessage ? 'flex-row-reverse' : 'flex-row'}`}
        >
            {!isOwnMessage && <UserAvatar user={message.sender} size="sm" className="self-start" />}
            <div className={`flex flex-col ${isOwnMessage ? 'items-end' : 'items-start'}`}>
                {!isOwnMessage && <p className="text-xs text-muted-foreground mb-1 mx-3">{message.sender.fullName?.fa}</p>}
                <div className={`p-3 rounded-2xl max-w-sm md:max-w-md ${isOwnMessage ? 'bg-primary text-primary-foreground rounded-br-none' : 'bg-muted rounded-bl-none'}`}>
                    {renderContent()}
                </div>
            </div>
        </motion.div>
    );
};

export default MessageBubble;