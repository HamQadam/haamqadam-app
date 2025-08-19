/**
 * @file Communication Hub Page.
 * A central place for team chat, announcements, polls, and questions.
 * @version 2.0.0
 */

"use client";

import { useState, useEffect } from 'react';
import { useAppContext } from "@/context/AppContext";
import { Conversation, Message } from '@/types';
import LoadingComponent from "@/components/organisms/LoadingComponent";
import Icon from "@/components/atoms/Icon";

const CommunicationPage = () => {
    const { t, state, apiClient } = useAppContext();
    const [conversations, setConversations] = useState<any[]>([]); // Using 'any' for mock data flexibility
    const [messages, setMessages] = useState<Message[]>([]);
    const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Fetch conversations list
        const fetchConversations = async () => {
            // Mock data for now
            setConversations([
                { id: 'broadcast', name: 'پیام همگانی', lastMessage: 'یادآوری جلسه هفتگی فردا...', unread: 2 },
                { id: 'user2', name: 'سارا رضایی', lastMessage: 'فایل جدید طراحی رو بررسی کن.', unread: 0 },
            ]);
            setIsLoading(false);
        };
        fetchConversations();
    }, [apiClient]);

    useEffect(() => {
        // Fetch messages for the active conversation
        const fetchMessages = async () => {
            if (!activeConversationId) return;
            // Mock data for now
            const mockMessages: Record<string, Message[]> = {
                broadcast: [ { id: 'm1', content: 'یادآوری جلسه هفتگی فردا ساعت ۱۰ صبح.' } ] as Message[],
                user2: [ { id: 'm3', content: 'فایل جدید طراحی رو بررسی کن لطفاً.' } ] as Message[],
            };
            setMessages(mockMessages[activeConversationId] || []);
        };
        fetchMessages();
    }, [activeConversationId, apiClient]);


    if (isLoading) {
        return <LoadingComponent />;
    }

    const activeConversation = conversations.find(c => c.id === activeConversationId);

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col">
            <h1 className="text-4xl font-black mb-8 shrink-0">{t('sidebar.communication')}</h1>

            <div className="communication-container relative overflow-hidden grid md:grid-cols-[320px_1fr] md:gap-6 flex-1">
                {/* Conversations Panel */}
                <div className={`conversations-panel flex flex-col h-full transition-transform duration-300 md:transform-none ${activeConversationId ? 'ltr:-translate-x-full rtl:translate-x-full' : 'translate-x-0'}`}>
                    <div className="panel-header">
                        <h2 className="text-xl font-bold">گفتگوها</h2>
                        <button className="primary-button !w-10 !h-10 !p-0 flex items-center justify-center rounded-full"><Icon name="Plus" /></button>
                    </div>
                    <div className="flex-1 overflow-y-auto pr-2 space-y-1">
                        {conversations.map(convo => (
                            <div key={convo.id} className={`conversation-item ${activeConversationId === convo.id ? 'active' : ''}`} onClick={() => setActiveConversationId(convo.id)}>
                                {/* Avatar and details */}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Chat Window */}
                <div className={`chat-window absolute top-0 left-0 w-full h-full flex flex-col transition-transform duration-300 md:static md:transform-none ${activeConversationId ? 'translate-x-0' : 'ltr:translate-x-full rtl:-translate-x-full'}`}>
                    {activeConversation ? (
                        <>
                            <div className="chat-header"> {/* Header with back button for mobile */}</div>
                            <div className="flex-1 overflow-y-auto p-6 flex flex-col-reverse bg-bg-secondary">
                                <div className="flex flex-col gap-4">
                                    {messages.map(msg => <div key={msg.id} className="message-bubble is-other">{msg.content}</div>)}
                                </div>
                            </div>
                            <div className="chat-composer">
                                <form className="flex items-center gap-4">
                                    <input type="text" placeholder={t('communicationPage.messagePlaceholder')} className="form-input flex-1" />
                                    <button type="submit" className="primary-button !w-12 !h-12 !p-0 flex items-center justify-center rounded-full"><Icon name="Send" /></button>
                                </form>
                            </div>
                        </>
                    ) : (
                        <div className="hidden md:flex flex-1 flex-col items-center justify-center text-text-secondary">
                            <Icon name="MessageSquare" size={48} className="mb-4" />
                            <h2 className="text-xl font-bold">{t('communicationPage.selectConversation')}</h2>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CommunicationPage;