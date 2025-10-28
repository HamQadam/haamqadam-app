// src/types/communication.ts

import { Conversation, Message, UserSummary } from '@/types'; // Import from central types

/**
 * @file Type definitions for the Communication Hub feature.
 * @version 1.0.0
 */

/**
 * @description Defines the payload for sending a new message.
 * This structure is passed from the composer to the parent container.
 */
export type NewMessagePayload = {
    type: 'TEXT' | 'VOICE' | 'FILE' | 'MENTION';
    body: string; // For TEXT and MENTION
    file?: File; // For FILE
    duration?: number; // For VOICE in seconds
};

// --- Component Prop Types ---

/**
 * @interface MessageBubbleProps
 * @description Props for the MessageBubble component.
 */
export interface MessageBubbleProps {
    message: Message;
    isOwnMessage: boolean; // Explicitly passed to make the component pure
}

/**
 * @interface MessageComposerProps
 * @description Props for the MessageComposer component.
 */
export interface MessageComposerProps {
    onSendMessage: (payload: NewMessagePayload) => void;
    // We can add props for file upload status, etc. later
    isSending: boolean;
}

/**
 * @interface CreateConversationModalProps
 * @description Props for the CreateConversationModal. It now receives users and
 * only reports the ID of the selected user.
 */
export interface CreateConversationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onCreate: (selectedUserId: string) => void;
    users: UserSummary[]; // The list of users to select from is passed in
    isCreating: boolean;
}


/**
 * @interface ConversationListPanelProps
 * @description Props for the panel that displays the list of conversations.
 */
export interface ConversationListPanelProps {
    conversations: Conversation[];
    activeConversationId: string | null;
    onSelectConversation: (conversationId: string) => void;
    onNewConversation: () => void;
    isLoading: boolean;
}

/**
 * @interface MessageListProps
 * @description Props for the component that renders the list of messages.
 */
export interface MessageListProps {
    messages: Message[];
    currentUser: UserSummary | null;
}

/**
 * @interface ChatPanelProps
 * @description Props for the main chat panel that displays an active conversation.
 */
export interface ChatPanelProps {
    conversation: Conversation;
    messages: Message[];
    currentUser: UserSummary | null;
    onSendMessage: (payload: NewMessagePayload) => void;
    onBack: () => void; // For mobile view to return to the list
    isSendingMessage: boolean;
}