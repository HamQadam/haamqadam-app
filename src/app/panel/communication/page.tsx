/**
 * @file Communication Hub Page (v3.0)
 * @version 3.0.0
 * @description A complete rebuild of the communication UI, featuring a modern,
 * animated, and fully interactive (mocked) chat experience with all features integrated.
 */
"use client";

import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { Message, Conversation, UserSummary, VoiceContent } from '@/types';
import LoadingComponent from "@/components/organisms/LoadingComponent";
import Icon from "@/components/atoms/Icon";
import UserAvatar from "@/components/atoms/UserAvatar";
import MessageBubble from "@/components/molecules/MessageBubble";
import MessageComposer from "@/components/organisms/MessageComposer";
import CreateConversationModal from '@/components/organisms/CreateConversationModal';
import './communication.css';

// --- Mock Data ---
const mockUser: UserSummary = { id: 'current-user-id', fullName: { fa: 'شما' } } as UserSummary;
const mockConversations: Conversation[] = [
    { id: 'conv-1', name: 'تیم پروژه آلفا', lastMessage: 'جلسه فردا یادتون نره!', unread: 2, participants: [{ fullName: { fa: 'تیم آلفا' } }] } as any,
    { id: 'conv-2', name: 'سارا رضایی', lastMessage: 'باشه حتماً.', unread: 0, participants: [{ fullName: { fa: 'سارا رضایی' } }] } as any,
];
const initialMockMessages: Record<string, Message[]> = {
    'conv-1': [
        { id: 'msg-1', sender: { id: 'user-123', fullName: { fa: 'سارا رضایی' } }, content: { type: 'TEXT', body: 'سلام تیم!' } } as any,
        { id: 'msg-2', sender: mockUser, content: { type: 'TEXT', body: 'سلام، وقت بخیر' } } as any,
    ],
    'conv-2': [
        { id: 'msg-3', sender: { id: 'user-123', fullName: { fa: 'سارا رضایی' } }, content: { type: 'TEXT', body: 'فایل‌های تسک جدید رو بررسی کردی؟' } } as any,
    ]
};

const CommunicationPage = () => {
    const { t } = useAppContext();
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [mockMessages, setMockMessages] = useState(initialMockMessages);
    const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Mock data loading
        setTimeout(() => {
            setConversations(mockConversations);
            setIsLoading(false);
        }, 500);
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [mockMessages, activeConversationId]);

    const handleSendMessage = (content: string, type: 'TEXT' | 'VOICE' = 'TEXT', duration?: number) => {
        if (!activeConversationId) return;

        let messageContent: any;
        if (type === 'VOICE') {
            messageContent = { type: 'VOICE', audioUrl: '#', duration: duration || 0 } as VoiceContent;
        } else {
            messageContent = { type: 'TEXT', body: content };
        }

        const newMessage: Message = {
            id: `msg-${Date.now()}`,
            sender: mockUser,
            content: messageContent,
            createdAt: new Date().toISOString(),
        } as any;

        setMockMessages(prev => ({
            ...prev,
            [activeConversationId]: [...(prev[activeConversationId] || []), newMessage]
        }));
    };

    const handleCreateConversation = (newConversation: Conversation) => {
        setConversations(prev => [newConversation, ...prev]);
        setMockMessages(prev => ({ ...prev, [newConversation.id]: [] }));
        setActiveConversationId(newConversation.id);
    };

    if (isLoading) {
        return <LoadingComponent message={t('communicationPage.loadingConversations')} />;
    }

    const activeConversation = conversations.find(c => c.id === activeConversationId);
    const messages = mockMessages[activeConversationId || ''] || [];

    return (
        <>
            <div className="flex h-[calc(100vh-8rem)] flex-col bg-background text-foreground">
                {/*<header className="mb-8 shrink-0">*/}
                {/*    <h1 className="text-4xl font-black">{t('sidebar.communication')}</h1>*/}
                {/*    <p className="text-muted-foreground">{t('communicationPage.description')}</p>*/}
                {/*</header>*/}

                <div className="relative grid flex-1 overflow-hidden md:grid-cols-[350px_1fr] md:gap-6 border border-border rounded-2xl bg-card">
                    {/* Conversations Panel */}
                    <motion.div
                        className={`flex h-full w-full flex-col transition-transform duration-300 ease-in-out md:static ${activeConversationId && 'hidden md:flex'}`}
                    >
                        <div className="flex items-center justify-between p-4 border-b border-border">
                            <h2 className="text-xl font-bold">{t('communicationPage.conversationsTitle')}</h2>
                            <button onClick={() => setIsCreateModalOpen(true)} className="btn-secondary !p-2 rounded-full"><Icon name="Plus" /></button>
                        </div>
                        <div className="flex-1 overflow-y-auto p-2 space-y-1">
                            {conversations.map(convo => (
                                <div key={convo.id} className={`conversation-item ${activeConversationId === convo.id ? 'active' : ''}`} onClick={() => setActiveConversationId(convo.id)}>
                                    <UserAvatar user={convo.participants[0]} />
                                    <div className="flex-1 overflow-hidden">
                                        <h3 className="font-bold truncate">{convo.name}</h3>
                                        <p className="text-sm truncate text-muted-foreground">{convo.lastMessage}</p>
                                    </div>
                                    {convo.unread > 0 && <span className="unread-badge">{convo.unread}</span>}
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Chat Window */}
                    <div className={`absolute top-0 left-0 flex w-full h-full flex-col bg-card transition-transform duration-300 ease-in-out md:static ${!activeConversationId && 'hidden md:flex'}`}>
                        <AnimatePresence>
                            {activeConversation ? (
                                <motion.div key={activeConversation.id} initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}} className="flex flex-col h-full">
                                    <div className="chat-header">
                                        <button className="md:hidden p-2 -ms-2" onClick={() => setActiveConversationId(null)}>
                                            <Icon name="ArrowRight" />
                                        </button>
                                        <UserAvatar user={activeConversation.participants[0]} />
                                        <h2 className="text-lg font-bold">{activeConversation.name}</h2>
                                    </div>

                                    <div className="flex-1 p-6 overflow-y-auto flex flex-col-reverse bg-background">
                                        <div className="flex flex-col gap-4">
                                            {messages.map(msg => <MessageBubble key={msg.id} message={msg} />)}
                                            <div ref={messagesEndRef} />
                                        </div>
                                    </div>

                                    <div className="chat-composer">
                                        <MessageComposer onSendMessage={handleSendMessage} />
                                    </div>
                                </motion.div>
                            ) : (
                                <div className="hidden md:flex flex-1 flex-col items-center justify-center text-muted-foreground">
                                    <Icon name="MessagesSquare" size={48} className="mb-4" />
                                    <h2 className="text-xl font-bold">{t('communicationPage.selectConversation')}</h2>
                                    <p>{t('communicationPage.selectConversationHint')}</p>
                                </div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            <CreateConversationModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onCreate={handleCreateConversation}
            />
        </>
    );
};

export default CommunicationPage;