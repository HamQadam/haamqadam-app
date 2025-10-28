// --- Communication Subsystem ---

import {ApiDescriptor, ApiResponse} from "@/lib/apiClient";
import {Conversation, Message} from "@/types";
import {NewMessagePayload} from "@/types/communication";

/**
 * @description Fetches conversations for the current user.
 */
export const GetConversationsAPI: ApiDescriptor<void, ApiResponse<Conversation[]>> = {
    service: 'CORE',
    path: '/communication/conversations',
    method: 'GET',
};

/**
 * @description Fetches messages for a specific conversation.
 */
export const GetMessagesAPI: ApiDescriptor<{ id: string }, ApiResponse<Message[]>> = {
    service: 'CORE',
    path: '/communication/conversations/:id/messages',
    method: 'GET',
};

/**
 * @description Sends a message to a conversation.
 */
export const PostMessageAPI: ApiDescriptor<{ id: string; payload: NewMessagePayload }, ApiResponse<Message>> = {
    service: 'CORE',
    path: '/communication/conversations/:id/messages',
    method: 'POST',
};

/**
 * @description Creates a new event.
 */
export const CreateEventAPI: ApiDescriptor<Partial<Event>, ApiResponse<Event>> = {
    service: 'CORE',
    path: '/communication/events',
    method: 'POST',
};

/**
 * @description Fetches events based on a date range or context.
 */
export const GetEventsAPI: ApiDescriptor<{ startDate?: string; endDate?: string }, ApiResponse<Event[]>> = {
    service: 'CORE',
    path: '/communication/events',
    method: 'GET',
    useQuery: true,
};
