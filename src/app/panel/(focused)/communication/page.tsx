// src/app/panel/communication/page.tsx (The Final Container)

/**
 * @file Communication Hub Page - Container
 * @description Manages all state and business logic for the communication feature.
 * Connects all the presentational components together.
 * @version 5.0.0
 */
"use client";

import { useState, useEffect } from 'react';
import { useAppContext } from "@/context/AppContext";
import { Message, Conversation, UserSummary } from '@/types';
import { NewMessagePayload } from '@/types/communication';
import CommunicationLayout from './components/CommunicationLayout.presentational';
import CreateConversationModal from '../../../../components/organisms/modals/CreateConversationModal';

// --- MOCK DATA (Should be moved to a separate file or be fetched from the hook) ---
const MOCK_USERS: UserSummary[] = [ { id: 'current-user-id', fullName: { fa: 'شما' } } as UserSummary ];
const getMockConversations = (): Conversation[] => [
    { id: 'conv-1', name: 'تیم پروژه آلفا', lastMessage: 'جلسه فردا یادتون نره!', unread: 2, participants: [{ fullName: { fa: 'تیم آلفا' } }] } as any,
    { id: 'conv-2', name: 'سارا رضایی', lastMessage: 'باشه حتماً.', unread: 0, participants: [{ fullName: { fa: 'سارا رضایی' } }] } as any,
];
const getInitialMockMessages = (): Record<string, Message[]> => ({
    'conv-1': [ { id: 'msg-1', sender: { id: 'user-123', fullName: { fa: 'سارا رضایی' } }, content: { type: 'TEXT', body: 'سلام تیم!' } } as any ],
    'conv-2': [ { id: 'msg-3', sender: { id: 'user-123', fullName: { fa: 'سارا رضایی' } }, content: { type: 'TEXT', body: 'فایل‌های تسک جدید رو بررسی کردی؟' } } as any ],
});
// --- END MOCK DATA ---

const CommunicationPageContainer = () => {
    const { state } = useAppContext();

    // --- STATE MANAGEMENT ---
    // This will all be replaced by `useCommunication` hook later
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [messages, setMessages] = useState<Record<string, Message[]>>({});
    const [activeConvId, setActiveConvId] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSendingMessage, setIsSendingMessage] = useState(false);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    // --- DATA LOADING ---
    useEffect(() => {
        // Simulate fetching initial data
        setTimeout(() => {
            setConversations(getMockConversations());
            setMessages(getInitialMockMessages());
            setIsLoading(false);
        }, 1000);
    }, []);

    // --- EVENT HANDLERS ---
    const handleSelectConversation = (conversationId: string | null) => {
        setActiveConvId(conversationId);
    };

    const handleSendMessage = (payload: NewMessagePayload) => {
        if (!activeConvId) return;

        console.log("Sending message:", payload);
        setIsSendingMessage(true);

        const newMessage: Message = {
            id: `msg-${Date.now()}`,
            sender: state.user,
            conversationId: activeConvId,
            content: {type: payload.type, body: payload.body} as any, // Simplified for mock
            createdAt: new Date().toISOString(),
            replyToEntityId: '',
            replyToEntityType: ''
        };

        // Simulate API delay and optimistic update
        setTimeout(() => {
            setMessages(prev => ({
                ...prev,
                [activeConvId]: [...(prev[activeConvId] || []), newMessage],
            }));
            setIsSendingMessage(false);
        }, 500);
    };

    const handleCreateConversation = (selectedUserId: string) => {
        console.log("Creating new conversation with user:", selectedUserId);
        // Logic to create a new conversation via API, then update the state
        setIsCreateModalOpen(false);
    };

    return (
        <>
            <CommunicationLayout
                conversations={conversations}
                messages={messages}
                activeConversationId={activeConvId}
                currentUser={state.user}
                isLoading={isLoading}
                isSendingMessage={isSendingMessage}
                onSelectConversation={handleSelectConversation}
                onNewConversation={() => setIsCreateModalOpen(true)}
                onSendMessage={handleSendMessage}
            />

            <CreateConversationModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onCreate={handleCreateConversation}
                users={MOCK_USERS}
                isCreating={false} // This would be a state for when creation is in progress
            />
        </>
    );
};

export default CommunicationPageContainer;