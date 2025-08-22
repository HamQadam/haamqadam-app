/**
 * @file Communication Hub Page (v2.0)
 * @version 2.0.0
 * @description This file implements the main user interface for the Communication Subsystem.
 * It serves as a central hub for conversations, announcements, polls, and questions,
 * adhering strictly to the principles outlined in the Ham-Qadam Frontend Blueprint.
 * It features a responsive layout, theme-aware styling, full i18n support, and is
 * designed to be extensible for various message and conversation types.
 */

"use client";

import {useState, useEffect, useCallback, JSX} from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { Message, Conversation } from '@/types'; // Assuming these types are defined
import LoadingComponent from "@/components/organisms/LoadingComponent";
import Icon from "@/components/atoms/Icon";
import UserAvatar from "@/components/atoms/UserAvatar"; // A component for rendering user avatars
import MessageBubble from "@/components/molecules/MessageBubble"; // A new, polymorphic message component
import MessageComposer from "@/components/organisms/MessageComposer"; // A new, feature-rich composer

/**
 * Represents the main page for the communication subsystem.
 * @returns {JSX.Element} The rendered communication hub component.
 */
const CommunicationPage = (): JSX.Element => {
    // --- Hooks & Global Context ---
    const { t, apiClient, state } = useAppContext();

    // --- State Management ---
    /** @type {[Conversation[], Function]} State for the list of all conversations. */
    const [conversations, setConversations] = useState<Conversation[]>([]);

    /** @type {[Message[], Function]} State for messages within the active conversation. */
    const [messages, setMessages] = useState<Message[]>([]);

    /** @type {[string | null, Function]} State for the currently selected conversation ID. */
    const [activeConversationId, setActiveConversationId] = useState<string | null>(null);

    /** @type {[boolean, Function]} State to manage loading status for initial data fetch. */
    const [isLoading, setIsLoading] = useState<boolean>(true);

    /** @type {[boolean, Function]} State to manage loading status for messages. */
    const [isMessagesLoading, setIsMessagesLoading] = useState<boolean>(false);

    // --- API Data Fetching ---

    /**
     * Fetches the list of conversations based on the current active context.
     * This corresponds to the endpoint: GET /api/v1/communication/conversations
     */
    const fetchConversations = useCallback(async () => {
        setIsLoading(true);
        try {
            // The API endpoint required from the blueprint
            // const { data } = await apiClient.get('/communication/conversations', {
            //     params: {
            //         topicEntityType: state.activeContext?.type,
            //         topicEntityId: state.activeContext?.id,
            //     }
            // });
            // setConversations(data || []); // Assuming the API returns an array of conversations
            setConversations([{
                id: '1',
                name: 'test',
                topicEntityId: 'test',
                topicEntityType: 'PROJECT',
                type: 'DIRECT',
                messages: [{
                    id: '2',
                    conversationId: '1',
                    sender: undefined,
                    content: {
                        type: 'TEXT',
                        body: 'Helloppo'
                    },
                    replyToEntityId: '',
                    replyToEntityType: '',
                    createdAt: ''
                }],
                participants: [{
                    id: '1',
                    fullName: undefined,
                    email: 'mahdi',
                    bio: undefined,
                    skills: [],
                    profilePictureUrl: '',
                    accountStatus: 'ACTIVE',
                    createdAt: ''
                }],
                lastMessage: '',
                unread: 0,
                createdAt: ''
            }]); // Assuming the API returns an array of conversations
        } catch (error) {
            console.error("Failed to fetch conversations:", error);
            // Here, we would show a toast notification to the user
        } finally {
            setIsLoading(false);
        }
    }, [apiClient, state.activeContext]);


    /**
     * Fetches messages for the currently active conversation.
     * This corresponds to the endpoint: GET /api/v1/communication/conversations/{id}/messages
     */
    useEffect(() => {
        if (!activeConversationId) {
            setMessages([]);
            return;
        }

        const fetchMessages = async () => {
            setIsMessagesLoading(true);
            try {
                const { data } = await apiClient.get(`/communication/conversations/${activeConversationId}/messages`);
                setMessages(data || []); // Assuming the API returns an array of messages
            } catch (error) {
                console.error(`Failed to fetch messages for conversation ${activeConversationId}:`, error);
            } finally {
                setIsMessagesLoading(false);
            }
        };

        fetchMessages();
    }, [activeConversationId, apiClient]);

    // Initial fetch of conversations when the component mounts or context changes
    useEffect(() => {
        fetchConversations();
    }, [fetchConversations]);

    // --- Handlers ---

    /**
     * Handles sending a new message.
     * This will be passed down to the MessageComposer component.
     * @param {string} content - The text content of the message.
     * @param {File[]} attachments - Any attached files.
     * @param {string | null} replyToMessageId - The ID of the message being replied to.
     */
    const handleSendMessage = async (content: string, attachments: File[], replyToMessageId: string | null) => {
        if (!activeConversationId) return;

        // This function would handle file uploads first if needed, then post the message.
        // Corresponds to: POST /api/v1/communication/conversations/{id}/messages
        try {
            const { data: newMessage } = await apiClient.post(`/communication/conversations/${activeConversationId}/messages`, {
                content,
                replyTo: replyToMessageId,
                // attachment IDs would be sent after uploading them
            });
            setMessages(prevMessages => [newMessage, ...prevMessages]); // Add new message to the top
        } catch (error) {
            console.error("Failed to send message:", error);
        }
    };

    /**
     * Handles creating a new conversation, poll, or question.
     */
    const handleCreateNew = (type: 'conversation' | 'poll' | 'question') => {
        // This would open a specific modal, e.g., <CreatePollModal />
        console.log(`Open modal to create new: ${type}`);
    };


    // --- Render Logic ---

    if (isLoading) {
        return <LoadingComponent message={t('communicationPage.loadingConversations')} />;
    }

    const activeConversation = conversations.find(c => c.id === activeConversationId);

    const conversationListVariants = {
        hidden: { x: '100%', opacity: 0 },
        visible: { x: 0, opacity: 1 },
    };

    const chatWindowVariants = {
        hidden: { x: '-100%', opacity: 0 },
        visible: { x: 0, opacity: 1 },
    };

    return (
        <div className="flex h-[calc(100vh-8rem)] flex-col bg-background text-text-primary">
            {/* Page Header */}
            <header className="mb-8 shrink-0">
                <h1 className="text-4xl font-black">{t('sidebar.communication')}</h1>
                <p className="text-text-secondary">{t('communicationPage.description')}</p>
            </header>

            {/* Main Container */}
            <div className="relative grid flex-1 overflow-hidden md:grid-cols-[350px_1fr] md:gap-6">
                <AnimatePresence>
                    {/* Conversations Panel (Left side on Desktop, Full screen on Mobile) */}
                    <motion.div
                        key="conversation-panel"
                        className={`absolute top-0 left-0 z-10 flex h-full w-full flex-col bg-surface transition-transform duration-300 ease-in-out md:static md:transform-none ${activeConversationId ? 'ltr:-translate-x-full rtl:translate-x-full' : 'translate-x-0'}`}
                        variants={conversationListVariants}
                        initial="visible"
                        animate={activeConversationId ? 'hidden' : 'visible'}
                        exit="hidden"
                    >
                        <div className="flex items-center justify-between p-4 border-b border-border">
                            <h2 className="text-xl font-bold">{t('communicationPage.conversationsTitle')}</h2>
                            {/* "Special Button" for primary action */}
                            <button
                                onClick={() => handleCreateNew('conversation')}
                                className="special-button flex items-center justify-center w-10 h-10 p-0 rounded-full"
                                aria-label={t('communicationPage.newConversation')}
                            >
                                <Icon name="Plus" />
                            </button>
                        </div>
                        <div className="flex-1 overflow-y-auto pr-2 space-y-1">
                            {conversations.map(convo => (
                                <div
                                    key={convo.id}
                                    className={`conversation-item ${activeConversationId === convo.id ? 'active' : ''}`}
                                    onClick={() => setActiveConversationId(convo.id)}
                                >
                                    <UserAvatar user={convo.participants[0]} /> {/* Simplified for example */}
                                    <div className="flex-1 overflow-hidden">
                                        <h3 className="font-bold truncate">{convo.name}</h3>
                                        <p className="text-sm truncate text-text-secondary">{convo.lastMessage}</p>
                                    </div>
                                    {convo.unread > 0 && (
                                        <span className="unread-badge">{convo.unread}</span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Chat Window (Right side on Desktop, slides in on Mobile) */}
                <motion.div
                    key="chat-window"
                    className={`absolute top-0 left-0 flex w-full h-full flex-col bg-background transition-transform duration-300 ease-in-out md:static md:transform-none ${activeConversationId ? 'translate-x-0' : 'ltr:translate-x-full rtl:-translate-x-full'}`}
                    variants={chatWindowVariants}
                    initial="hidden"
                    animate={activeConversationId ? 'visible' : 'hidden'}
                    exit="hidden"
                >
                    {activeConversation ? (
                        <>
                            {/* Chat Header */}
                            <div className="chat-header">
                                <button className="md:hidden" onClick={() => setActiveConversationId(null)}>
                                    <Icon name="ArrowRight" /> {/* Icon should be rtl-aware */}
                                </button>
                                <h2 className="text-lg font-bold">{activeConversation.name}</h2>
                                {/* More actions like call, info, etc. can go here */}
                            </div>

                            {/* Message Feed */}
                            <div className="flex-1 p-6 overflow-y-auto flex flex-col-reverse bg-surface">
                                {isMessagesLoading ? (
                                    <LoadingComponent />
                                ) : (
                                    <div className="flex flex-col gap-4">
                                        <AnimatePresence>
                                            {messages.map(msg => <MessageBubble key={msg.id} message={msg} />)}
                                        </AnimatePresence>
                                    </div>
                                )}
                            </div>

                            {/* Message Composer */}
                            <div className="chat-composer">
                                <MessageComposer onSendMessage={handleSendMessage} />
                            </div>
                        </>
                    ) : (
                        // Placeholder when no conversation is selected
                        <div className="hidden md:flex flex-1 flex-col items-center justify-center text-text-secondary bg-surface rounded-lg">
                            <Icon name="MessagesSquare" size={48} className="mb-4" />
                            <h2 className="text-xl font-bold">{t('communicationPage.selectConversation')}</h2>
                            <p>{t('communicationPage.selectConversationHint')}</p>
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
};

export default CommunicationPage;