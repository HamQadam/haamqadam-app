// src/components/organisms/ConversationListPanel/index.tsx (New Component)

/**
 * @file ConversationListPanel
 * @version 1.0.0
 * @description A pure component to display and manage the list of conversations.
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import { Conversation } from "@/types";
import { ConversationListPanelProps } from "@/types/communication";
import UserAvatar from "@/components/atoms/UserAvatar";
import Icon from "@/components/atoms/Icon";
import Button from "@/components/atoms/Button";
import LoadingComponent from "../../../../../../components/organisms/share/LoadingComponent";
import {useTranslator} from "@/lib/useTranslator";

// A small, local sub-component for list items to keep the main component clean.
const ConversationListItem = ({
                                  conversation,
                                  isActive,
                                  onSelect,
                              }: {
    conversation: Conversation;
    isActive: boolean;
    onSelect: () => void;
}) => (
    <button
        onClick={onSelect}
        className={`w-full flex items-center gap-3 p-3 rounded-lg text-start transition-colors ${
            isActive ? 'bg-primary/10' : 'hover:bg-muted'
        }`}
    >
        <UserAvatar user={conversation.participants[0]} />
        <div className="flex-1 overflow-hidden">
            <h3 className={`font-bold truncate ${isActive ? 'text-primary' : 'text-foreground'}`}>
                {conversation.name}
            </h3>
            <p className="text-sm text-muted-foreground truncate">{conversation.lastMessage}</p>
        </div>
        {conversation.unread > 0 && (
            <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-primary text-primary-foreground text-xs font-bold rounded-full">
                {conversation.unread}
            </span>
        )}
    </button>
);


const ConversationListPanel = ({
                                   conversations,
                                   activeConversationId,
                                   onSelectConversation,
                                   onNewConversation,
                                   isLoading
                               }: ConversationListPanelProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)

    return (
        <div className="flex flex-col h-full bg-card border-r border-border">
            {/* Panel Header */}
            <div className="flex items-center justify-between p-4 border-b border-border flex-shrink-0">
                <h2 className="text-xl font-bold">{t('communicationPage.conversationsTitle')}</h2>
                <Button variant="ghost" size="icon" onClick={onNewConversation}>
                    <Icon name="Plus" />
                </Button>
            </div>

            {/* Conversation List */}
            {isLoading ? (
                <LoadingComponent message={t('communicationPage.loadingConversations')} />
            ) : (
                <div className="flex-1 overflow-y-auto p-2 space-y-1">
                    {conversations.map(c => (
                        <ConversationListItem
                            key={c.id}
                            conversation={c}
                            isActive={activeConversationId === c.id}
                            onSelect={() => onSelectConversation(c.id)}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default ConversationListPanel;