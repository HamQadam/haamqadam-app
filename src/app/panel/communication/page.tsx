/**
 * @file Communication Hub Page
 * @description A modern, animated, and fully interactive chat experience.
 * Refactored with a native-like sliding panel animation for mobile.
 * @version 4.0.0
 */
"use client";

import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { Message, Conversation, UserSummary } from '@/types';
import LoadingComponent from "@/components/organisms/LoadingComponent";
import Icon from "@/components/atoms/Icon";
import UserAvatar from "@/components/atoms/UserAvatar";
import MessageBubble from "@/components/molecules/MessageBubble";
import MessageComposer from "@/components/organisms/MessageComposer";
import CreateConversationModal from '@/components/organisms/CreateConversationModal';
import Button from '@/components/atoms/Button/Button';

// Mock Data
const mockUser: UserSummary = { id: 'current-user-id', fullName: { fa: 'شما' } } as UserSummary;
const getMockConversations = (): Conversation[] => [
    { id: 'conv-1', name: 'تیم پروژه آلفا', lastMessage: 'جلسه فردا یادتون نره!', unread: 2, participants: [{ fullName: { fa: 'تیم آلفا' } }] } as any,
    { id: 'conv-2', name: 'سارا رضایی', lastMessage: 'باشه حتماً.', unread: 0, participants: [{ fullName: { fa: 'سارا رضایی' } }] } as any,
];
const getInitialMockMessages = (): Record<string, Message[]> => ({
    'conv-1': [ { id: 'msg-1', sender: { id: 'user-123', fullName: { fa: 'سارا رضایی' } }, content: { type: 'TEXT', body: 'سلام تیم!' } } as any ],
    'conv-2': [ { id: 'msg-3', sender: { id: 'user-123', fullName: { fa: 'سارا رضایی' } }, content: { type: 'TEXT', body: 'فایل‌های تسک جدید رو بررسی کردی؟' } } as any ],
});

const CommunicationPage = () => {
    const { t, state } = useAppContext();
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [messages, setMessages] = useState<Record<string, Message[]>>({});
    const [activeConvId, setActiveConvId] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Mock data loading
        setConversations(getMockConversations());
        setMessages(getInitialMockMessages());
        setIsLoading(false);
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, activeConvId]);

    // Handlers for sending messages, creating conversations etc. would go here

    if (isLoading) return <LoadingComponent message={t('communicationPage.loadingConversations')} />;

    const activeConversation = conversations.find(c => c.id === activeConvId);
    const activeMessages = messages[activeConvId || ''] || [];

    return (
        <>
            <div className="flex h-[calc(100vh-10rem)] flex-col bg-card border border-border rounded-2xl overflow-hidden">
                <div className="relative grid flex-1 grid-cols-1 md:grid-cols-[350px_1fr] overflow-hidden">
                    {/* Conversations Panel (Always rendered on desktop, conditionally on mobile) */}
                    <motion.div
                        className="absolute md:static top-0 left-0 w-full h-full flex flex-col bg-card z-10"
                        animate={{ x: state.isMobileView && activeConvId ? '-100%' : '0%' }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                        <div className="flex items-center justify-between p-4 border-b border-border">
                            <h2 className="text-xl font-bold">{t('communicationPage.conversationsTitle')}</h2>
                            <Button variant="secondary" onClick={() => setIsCreateModalOpen(true)} className="!p-2 rounded-full"><Icon name="Plus" /></Button>
                        </div>
                        <div className="flex-1 overflow-y-auto p-2 space-y-1">
                            {conversations.map(c => (
                                <div key={c.id} className={`conversation-item ${activeConvId === c.id ? 'active' : ''}`} onClick={() => setActiveConvId(c.id)}>
                                    <UserAvatar user={c.participants[0]} />
                                    <div className="flex-1 overflow-hidden">
                                        <h3 className="font-bold truncate">{c.name}</h3>
                                        <p className="text-sm truncate opacity-80">{c.lastMessage}</p>
                                    </div>
                                    {c.unread > 0 && <span className="unread-badge">{c.unread}</span>}
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Chat Window */}
                    <AnimatePresence>
                        {activeConversation ? (
                            <motion.div
                                key={activeConversation.id}
                                className="absolute md:static top-0 left-0 w-full h-full flex flex-col bg-background"
                                initial={{ x: state.isMobileView ? '100%' : '0%', opacity: 0 }}
                                animate={{ x: '0%', opacity: 1 }}
                                exit={{ x: state.isMobileView ? '100%' : '0%', opacity: 0 }}
                                transition={{ duration: 0.3, ease: 'easeInOut' }}
                            >
                                <div className="chat-header">
                                    <button className="md:hidden btn btn-secondary !p-2 rounded-full" onClick={() => setActiveConvId(null)}>
                                        <Icon name={t('dir') === 'rtl' ? 'ArrowRight' : 'ArrowLeft'} />
                                    </button>
                                    <UserAvatar user={activeConversation.participants[0]} />
                                    <h2 className="text-lg font-bold">{activeConversation.name}</h2>
                                </div>

                                <div className="flex-1 p-6 overflow-y-auto flex flex-col-reverse">
                                    <div className="flex flex-col gap-4">
                                        {activeMessages.map(msg => <MessageBubble key={msg.id} message={msg} />)}
                                        <div ref={messagesEndRef} />
                                    </div>
                                </div>

                                <div className="chat-composer">
                                    <MessageComposer onSendMessage={() => {}} />
                                </div>
                            </motion.div>
                        ) : (
                            <div className="hidden md:flex flex-1 flex-col items-center justify-center text-muted-foreground p-8 text-center">
                                <Icon name="MessagesSquare" size={48} className="mb-4" />
                                <h2 className="text-xl font-bold">{t('communicationPage.selectConversation')}</h2>
                                <p>{t('communicationPage.selectConversationHint')}</p>
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
            <CreateConversationModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onCreate={() => {}} />
        </>
    );
};

export default CommunicationPage;