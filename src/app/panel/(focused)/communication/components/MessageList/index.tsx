// src/components/organisms/MessageList/index.tsx (New Component)

/**
 * @file MessageList
 * @version 1.0.0
 * @description A component dedicated to rendering a list of messages and
 * handling automatic scrolling to the latest message.
 */
"use client";

import { useEffect, useRef } from 'react';
import MessageBubble from '@/components/molecules/MessageBubble';
import { MessageListProps } from '@/types/communication';

const MessageList = ({ messages, currentUser }: MessageListProps) => {
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Effect for auto-scrolling to the bottom of the messages
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    return (
        <div className="flex-1 p-4 md:p-6 overflow-y-auto">
            <div className="flex flex-col gap-4">
                {messages.map(msg => (
                    <MessageBubble
                        key={msg.id}
                        message={msg}
                        isOwnMessage={msg.sender.id === currentUser?.id}
                    />
                ))}
                <div ref={messagesEndRef} />
            </div>
        </div>
    );
};

export default MessageList;