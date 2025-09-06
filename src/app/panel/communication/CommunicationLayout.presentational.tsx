// src/app/panel/communication/CommunicationLayout.presentational.tsx (New Component)

/**
 * @file CommunicationLayout
 * @version 1.0.0
 * @description The main presentational layout for the communication page.
 * It handles the responsive view logic (sliding panels on mobile) based on props.
 */
"use client";

import { AnimatePresence, motion } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { Conversation, Message, UserSummary } from "@/types";
import { NewMessagePayload } from "@/types/communication";
import ConversationListPanel from "@/components/organisms/ConversationListPanel";
import ChatPanel from "@/components/organisms/ChatPanel";
import ChatPlaceholder from "@/components/organisms/ChatPlaceholder";

// --- Component Prop Types ---
interface CommunicationLayoutProps {
    conversations: Conversation[];
    messages: Record<string, Message[]>;
    activeConversationId: string | null;
    currentUser: UserSummary | null;
    isLoading: boolean;
    isSendingMessage: boolean;
    // Event Handlers
    onSelectConversation: (id: string) => void;
    onNewConversation: () => void;
    onSendMessage: (payload: NewMessagePayload) => void;
}

const CommunicationLayout = ({
                                 conversations,
                                 messages,
                                 activeConversationId,
                                 currentUser,
                                 isLoading,
                                 isSendingMessage,
                                 onSelectConversation,
                                 onNewConversation,
                                 onSendMessage,
                             }: CommunicationLayoutProps) => {
    const { state: { isMobileView } } = useAppContext();

    const activeConversation = conversations.find(c => c.id === activeConversationId);
    const activeMessages = messages[activeConversationId || ''] || [];

    return (
        <div className="flex h-[calc(100vh-10rem)] bg-card border border-border rounded-2xl overflow-hidden">
            <div className="relative grid flex-1 grid-cols-1 md:grid-cols-[350px_1fr] overflow-hidden">

                {/* Conversations Panel (Left) */}
                <motion.div
                    className="absolute md:static top-0 left-0 w-full h-full z-10"
                    animate={{ x: isMobileView && activeConversationId ? '-100%' : '0%' }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                    <ConversationListPanel
                        conversations={conversations}
                        activeConversationId={activeConversationId}
                        onSelectConversation={onSelectConversation}
                        onNewConversation={onNewConversation}
                        isLoading={isLoading}
                    />
                </motion.div>

                {/* Chat Panel (Right) */}
                <AnimatePresence>
                    {activeConversation ? (
                        <motion.div
                            key={activeConversation.id}
                            className="absolute md:static top-0 left-0 w-full h-full"
                            initial={{ x: isMobileView ? '100%' : '0%' }}
                            animate={{ x: '0%' }}
                            exit={{ x: isMobileView ? '100%' : '0%' }}
                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                        >
                            <ChatPanel
                                conversation={activeConversation}
                                messages={activeMessages}
                                currentUser={currentUser}
                                onSendMessage={onSendMessage}
                                onBack={() => onSelectConversation(null)} // `null` deselects
                                isSendingMessage={isSendingMessage}
                            />
                        </motion.div>
                    ) : (
                        <ChatPlaceholder />
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default CommunicationLayout;