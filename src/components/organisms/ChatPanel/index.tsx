// src/components/organisms/ChatPanel/index.tsx (New Component)

/**
 * @file ChatPanel
 * @version 1.0.0
 * @description The main panel for an active chat, including header, messages, and composer.
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import { ChatPanelProps } from "@/types/communication";
import UserAvatar from "@/components/atoms/UserAvatar";
import Icon from "@/components/atoms/Icon";
import Button from "@/components/atoms/Button/Button";
import MessageList from "@/components/organisms/MessageList";
import MessageComposer from "@/components/organisms/MessageComposer";
import {MoreVerticalIcon} from "lucide-react";
import {useTranslator} from "@/lib/useTranslator";

const ChatPanel = ({
                       conversation,
                       messages,
                       currentUser,
                       onSendMessage,
                       onBack,
                       isSendingMessage,
                   }: ChatPanelProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)

    return (
        <div className="flex flex-col h-full bg-background">
            {/* Chat Header */}
            <div className="flex items-center gap-3 p-4 border-b border-border flex-shrink-0 bg-card">
                <Button variant="ghost" size="icon" className="md:hidden" onClick={onBack}>
                    <Icon name={t('dir') === 'rtl' ? 'ArrowRight' : 'ArrowLeft'} />
                </Button>
                <UserAvatar user={conversation.participants[0]} />
                <h2 className="text-lg font-bold flex-1 truncate">{conversation.name}</h2>
                <Button variant="ghost" size="icon">
                    <MoreVerticalIcon/>
                </Button>
            </div>

            {/* Message List */}
            <MessageList messages={messages} currentUser={currentUser} />

            {/* Message Composer */}
            <MessageComposer onSendMessage={onSendMessage} isSending={isSendingMessage} />
        </div>
    );
};

export default ChatPanel;