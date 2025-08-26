/**
 * @file MessageBubble Component
 * @version 2.0.0
 * @description A polymorphic component that renders a message bubble. It can display
 * various content types like text, entity mentions, voice messages, and polls based on
 * the message object's content type. It also handles sender vs. receiver styling.
 */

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

// A sub-component to render a clickable entity card inside a message
const EntityMentionCard = ({ entity }: { entity: EntityStub }) => {
    const { t } = useAppContext();
    const entityPath = `/${entity.type.toLowerCase()}/${entity.handle || entity.id}`;

    return (
        <div className="entity-card">
            <div className="entity-card-header">
                <Icon name={entity.type as any} className="w-5 h-5" />
                <span className="font-bold">{t(`entity.${entity.type.toLowerCase()}`)}</span>
            </div>
            <p className="entity-card-title">{entity.name}</p>
            <div className="entity-card-actions">
                <Link href={entityPath} className="action-button">
                    <Icon name="ExternalLink" className="w-4 h-4 mr-1" />
                    {t('actions.view')}
                </Link>
                {/* Other actions like "Assign" or "Complete" could go here */}
            </div>
        </div>
    );
};


// A sub-component to play voice messages
const VoiceMessagePlayer = ({ content }: { content: VoiceContent }) => {
    const {  } = useAppContext();
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress] = useState(0);
    // In a real implementation, you would use new Audio() and its events.

    return (
        <div className="voice-player">
            <button onClick={() => setIsPlaying(!isPlaying)} className="play-button">
                <Icon name={isPlaying ? 'Pause' : 'Play'} />
            </button>
            <div className="progress-bar-container">
                <div className="progress-bar" style={{ width: `${progress}%` }} />
            </div>
            <span className="duration">{content.duration}s</span>
        </div>
    );
}

const MessageBubble = ({ message }: MessageBubbleProps) => {
    const { state } = useAppContext(); // Assuming user is available in context
    const isOwnMessage = message.sender.id === state.user?.id;

    const renderContent = () => {
        switch (message.content.type) {
            case 'ENTITY_MENTION':
                return (
                    <>
                        <p>{message.content.body}</p>
                        <EntityMentionCard entity={message.content.entity} />
                    </>
                );
            case 'VOICE':
                return <VoiceMessagePlayer content={message.content} />;
            // TODO: Implement 'POLL' case
            case 'TEXT':
            default:
                return <p>{(message.content as any).body}</p>;
        }
    };

    return (
        <motion.div
            className={`message-group ${isOwnMessage ? 'is-own' : 'is-other'}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
        >
            {!isOwnMessage && <UserAvatar user={message.sender} size="sm" />}
            <div className="message-content-container">
                {!isOwnMessage && <p className="font-bold text-sm mb-1">{message.sender.fullName?.en}</p>}
                <div className="message-bubble">
                    {renderContent()}
                </div>
                {/* Timestamp and reactions would go here */}
            </div>
        </motion.div>
    );
};

export default MessageBubble;