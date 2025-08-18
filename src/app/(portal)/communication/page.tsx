"use client";

import { useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import LoadingComponent from "@/components/organisms/LoadingComponent";
import Icon from "@/components/atoms/Icon";

// --- تعریف تایپ‌های دقیق برای حل خطا ---
type Message = {
    id: string;
    sender: string;
    content: string;
    timestamp: string;
};

// --- Mock Data ---
const mockConversations = [
    { id: 'broadcast', name: 'پیام همگانی', avatar: '/broadcast-icon.png', lastMessage: 'یادآوری جلسه هفتگی فردا...', unread: 2 },
    { id: 'user2', name: 'سارا رضایی', avatar: 'https://i.pravatar.cc/150?u=sara', lastMessage: 'فایل جدید طراحی رو بررسی کن لطفاً.', unread: 0 },
    { id: 'user3', name: 'علی محمدی', avatar: 'https://i.pravatar.cc/150?u=ali', lastMessage: 'عالیه، ممنون.', unread: 1 },
];

// **در اینجا به جای any از تایپ دقیق Message استفاده می‌کنیم**
const mockMessages: Record<string, Message[]> = {
    broadcast: [
        { id: 'm1', sender: 'سارا رضایی', content: 'یادآوری جلسه هفتگی فردا ساعت ۱۰ صبح.', timestamp: '10:30 AM' },
        { id: 'm2', sender: 'سارا رضایی', content: 'لطفاً همه حضور داشته باشند.', timestamp: '10:31 AM' },
    ],
    user2: [
        { id: 'm3', sender: 'سارا رضایی', content: 'فایل جدید طراحی رو بررسی کن لطفاً.', timestamp: '11:00 AM' },
        { id: 'm4', sender: 'me', content: 'حتماً، الان می‌بینم.', timestamp: '11:02 AM' },
    ],
    user3: [
        { id: 'm5', sender: 'علی محمدی', content: 'سلام، API برای بخش تسک‌ها آماده‌ست.', timestamp: 'دیروز' },
        { id: 'm6', sender: 'me', content: 'عالیه، ممنون.', timestamp: 'دیروز' },
    ]
};
// --- End Mock Data ---

const CommunicationPage = () => {
    const { t, state } = useAppContext();
    const [activeConversationId, setActiveConversationId] = useState<string | null>('broadcast');

    if (state.isLoading) {
        return <LoadingComponent />;
    }

    const getAvatar = (url: string | null, name: string) => {
        if (url && url.startsWith('http')) return url;
        const firstLetter = name ? name.charAt(0).toUpperCase() : '?';
        return `https://placehold.co/80x80/161b22/8b5cf6?text=${encodeURIComponent(firstLetter)}`;
    };

    const activeMessages = activeConversationId ? mockMessages[activeConversationId] : [];
    const activeConversation = mockConversations.find(c => c.id === activeConversationId);

    return (
        <div className="h-full flex flex-col">
            <h1 className="text-4xl font-black mb-8">{t('ارتباطات و اعلانات')}</h1>
            <div className="communication-container relative overflow-hidden md:grid md:grid-cols-[320px_1fr] md:gap-6">
                <div className={`conversations-panel flex flex-col h-full transition-transform duration-300 md:transform-none ${activeConversationId ? '-translate-x-full' : 'translate-x-0'}`}>
                    <div className="panel-header">
                        <h2 className="text-xl font-bold">{t('گفتگو ها')}</h2>
                        <button className="primary-button !w-10 !h-10 !p-0 flex items-center justify-center rounded-full">
                            <Icon name="Plus" />
                        </button>
                    </div>
                    <div className="flex-1 overflow-y-auto pr-2 space-y-1">
                        {mockConversations.map(convo => (
                            <div key={convo.id} className={`conversation-item ${activeConversationId === convo.id ? 'active' : ''}`} onClick={() => setActiveConversationId(convo.id)}>
                                <img src={getAvatar(convo.avatar, convo.name)} alt={convo.name} className="w-12 h-12 rounded-full" />
                                <div className="flex-1 overflow-hidden">
                                    <p className="font-bold whitespace-nowrap">{convo.name}</p>
                                    <p className="text-sm text-text-secondary whitespace-nowrap overflow-hidden text-ellipsis">{convo.lastMessage}</p>
                                </div>
                                {convo.unread > 0 && (<span className="bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">{convo.unread}</span>)}
                            </div>
                        ))}
                    </div>
                </div>
                <div className={`chat-window absolute top-0 left-0 w-full h-full flex flex-col transition-transform duration-300 md:static md:transform-none ${activeConversationId ? 'translate-x-0' : 'translate-x-full'}`}>
                    {activeConversationId && activeConversation ? (
                        <>
                            <div className="chat-header">
                                <button onClick={() => setActiveConversationId(null)} className="md:hidden p-2">
                                    <Icon name="ArrowRight" />
                                </button>
                                <img src={getAvatar(activeConversation.avatar, activeConversation.name || '')} alt="" className="w-10 h-10 rounded-full" />
                                <h2 className="text-xl font-bold">{activeConversation.name}</h2>
                            </div>
                            <div className="flex-1 overflow-y-auto p-6 flex flex-col-reverse bg-secondary">
                                <div className="flex flex-col gap-4">
                                    {activeMessages.map(msg => (
                                        <div key={msg.id} className={`message-bubble ${msg.sender === 'me' ? 'is-self' : 'is-other'}`}>{msg.content}</div>
                                    ))}
                                </div>
                            </div>
                            <div className="chat-composer">
                                <form className="flex items-center gap-4">
                                    <input type="text" placeholder={t('communicationPage.messagePlaceholder')} className="form-input flex-1" />
                                    <button type="button" className="p-3 rounded-full hover:bg-tertiary"><Icon name="Paperclip" /></button>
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