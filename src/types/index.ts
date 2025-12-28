/**
 * @file This file contains all the core TypeScript types and interfaces for the Ham-Qadam application.
 * It is designed to align with the backend's Kotlin data models and the API specification.
 * @version 3.0.0
 */

// --- Foundational & Internationalization Types ---

import {MotionValue} from "motion-dom";
import {Task} from "@/types/tasks";
import {ThemeId} from "@/lib/themes";
import {userModeTypes} from "@/config/userModes";
import {Step} from "react-joyride";


// Add these new interfaces to your types file.

export type PartnershipStatus = 'PENDING' | 'ACTIVE' | 'COMPLETED' | 'REJECTED';

export interface Partner {
    id: string;
    // Assuming a partner can be a User or a Team, aligning with your polymorphic design [cite: 369]
    entityType: 'USER' | 'TEAM';
    name: I18nString;
    avatarUrl?: string;
}

export interface Partnership {
    id: string;
    ventureName: I18nString;
    status: PartnershipStatus;
    partners: Partner[];
    equitySplit: {
        partnerId: string;
        share: number; // e.g., 0.5 for 50%
    }[];
    createdAt: string; // ISO Date String
    isInitiator: boolean; // Is the current user the one who proposed it?
}



/**
 * Represents the internationalized string structure used across the application.
 * This ensures that all user-facing text can be translated.
 * @interface I18nString
 */
export interface I18nString {
    en?: string | null;
    fa?: string | null;
    ar?: string | null;
}

// --- NEW: Universal Interaction System Types ---

/**
 * Represents any entity in the system that can be interacted with.
 * @interface InteractableEntity
 */
export interface InteractableEntity {
    type: 'USER' | 'PROJECT' | 'TEAM' | 'TASK' | 'POST' | 'COMMENT' | 'DOCUMENT' | 'EVENT' | 'ORGANIZATION';
    id: string;
}


/**
 * Defines the state for the universal context menu.
 * @interface ContextMenuState
 */
export interface ContextMenuState {
    isOpen: boolean;
    position: { x: number; y: number };
    entity: InteractableEntity | null;
}

// --- Identity Subsystem Types ---

/**
 * Represents the core User entity, holding all profile and account information.
 * @interface User
 */
export interface User {
    id: string;
    fullName: I18nString;
    email: string | null;
    bio: I18nString | null;
    skills: string[] | null;
    profilePictureUrl: string | null;
    accountStatus: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'PENDING_VERIFICATION';
    createdAt: string; // ISO Date String
    // Frontend-specific additions
    role?: 'admin' | 'member' | 'backend' | 'frontend' | 'design' | 'bot';
    confirmed?: boolean;
    name?: string; // for mock data compatibility
    avatar?: string | null; // for mock data compatibility
}

/**
 * Represents a summary of a user, used for embedding in other types to avoid circular dependencies.
 * @interface UserSummary
 */
export interface UserSummary {
    id: string;
    fullName: I18nString;
    profilePictureUrl: string | null;
}

/**
 * Represents a Team, a collaborative group of users.
 * @interface Team
 */
export interface Team {
    id: string;
    handle: string;
    name: I18nString;
    logoUrl: string | null;
    members: TeamMember[];
    createdAt: string; // ISO Date String
    updatedAt: string; // ISO Date String
}

/**
 * Represents the link between a User and a Team, defining their membership.
 * @interface TeamMember
 */
export interface TeamMember {
    user: UserSummary;
    roles: string[];
    joinDate: string; // ISO Date String
    statusInTeam: 'INVITED' | 'ACTIVE' | 'INACTIVE';
}

/**
 * Represents a top-level organization in the platform.
 * @interface Organization
 */
export interface Organization {
    id: string;
    // Add other organization properties as defined in your backend model
    name: I18nString;
}


// --- RBAC (Role-Based Access Control) Subsystem Types ---

/**
 * Represents a permission string (e.g., "task:create", "team:add_member").
 * @type Permission
 */
export type Permission = string;

/**
 * Represents a Role, which is a collection of permissions.
 * @interface Role
 */
export interface Role {
    id: string;
    name: string;
    description: string;
    permissions: Permission[];
}

/**
 * Represents a request for membership, either an invitation or a join request.
 * @interface MembershipRequest
 */
export interface MembershipRequest {
    id: string;
    targetEntityId: string;
    targetEntityType: 'PROJECT' | 'TEAM' | 'EVENT';
    requester: UserSummary | null;
    invitee: UserSummary | null;
    status: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'CANCELED';
    type: 'INVITATION' | 'JOIN_REQUEST';
    message: string | null;
    createdAt: string; // ISO Date String
}


// --- Content Management Subsystem Types ---

/**
 * A versatile polymorphic content entity for blogs, proposals, etc.
 * @interface Post
 */
export interface Post {
    id: string;
    slug?: string; // [NEW]
    title: I18nString;
    contentBody: string; // This might contain multiple sections in a serialized format like Markdown or HTML
    coverImageUrl?: string; // [NEW]
    tags: string[]; // [NEW]
    author: UserSummary;
    postType: 'ARTICLE' | 'PROJECT_PROPOSAL' | 'TEAM_INTRODUCTION' | 'EVENT_DETAILS' | 'ROUTINE_DEFINITION' | 'ANNOUNCEMENT';
    status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
    parentEntityType: string | null;
    parentEntityId: string | null;
    createdAt: string; // ISO Date String
    updatedAt: string; // ISO Date String
}

/**
 * Represents a user-generated comment, attachable to any entity.
 * @interface Comment
 */
export interface Comment {
    id: string;
    content: string;
    author: UserSummary;
    parentEntityId: string;
    parentEntityType: string;
    parentCommentId: string | null; // For threading
    createdAt: string; // ISO Date String
}

/**
 * Represents a file or document uploaded to the system.
 * @interface Document
 */
export interface Document {
    id: string;
    fileName: string;
    fileUrl: string;
    mimeType: string | null;
    sizeInBytes: number | null;
    uploader: UserSummary;
    parentEntityId: string;
    parentEntityType: string;
    createdAt: string; // ISO Date String
}


// --- Workflow Subsystem Types ---

/**
 * Represents a project, the central entity for work management.
 * @interface Project
 */
export interface Project {
    id: string;
    name: I18nString;
    description: I18nString;
    descriptivePostId: string; // ID of the Post entity describing the project
    status: 'PLANNING' | 'ACTIVE' | 'COMPLETED' | 'ON_HOLD' | 'CANCELED';
    createdAt: string; // ISO Date String
    updatedAt: string; // ISO Date String
}

/**
 * Represents a timeline, which is a container for a sequence of entries.
 * @interface Timeline
 */
export interface Timeline {
    id: string;
    title: I18nString;
    name: string;
    description: string | null;
    ownerId: string;
    ownerType: 'USER' | 'PROJECT' | 'TEAM';
    visibility: 'PRIVATE' | 'MEMBERS_ONLY' | 'PUBLIC';
    createdAt: string; // ISO Date String
}

/**
 * Represents a single entry on a Timeline (e.g., a Task, Event, Sprint).
 * @interface TimelineEntry
 */
export interface TimelineEntry {
    id: string;
    timelineId: string;
    title: I18nString;
    entryEntityId: string;
    entryEntityType: 'TASK' | 'EVENT' | 'SPRINT' | 'ACHIEVEMENT' | 'PHASE';
    titleOverride: string | null;
    startTime: string; // ISO Date String
    endTime: string | null; // ISO Date String
    displayOrder: number;
}


// --- Communication Subsystem Types ---





/**
 * @file Central type definitions for the Ham-Qadam application.
 * @version 2.0.0
 */

// Represents a summarized, linkable version of any major entity in the platform.
// Used for mentions, search results, and context switchers.
export type EntityStub = {
    id: string;
    type: 'USER' | 'PROJECT' | 'TEAM' | 'TASK' | 'ORGANIZATION';
    name: string;
    handle?: string; // e.g., @username
    avatarUrl?: string;
};

// Different types of message content
export type TextContent = {
    type: 'TEXT';
    body: string;
};

export type VoiceContent = {
    type: 'VOICE';
    audioUrl: string;
    duration: number; // in seconds
};

export type EntityMentionContent = {
    type: 'ENTITY_MENTION';
    body: string; // The text part of the message
    entity: EntityStub; // The mentioned entity
};

export type PollContent = {
    type: 'POLL';
    question: string;
    options: { id: string; text: string; votes: number }[];
    totalVotes: number;
};


/**
 * Represents a conversation thread that can be attached to any entity.
 * @interface Conversation
 */
export interface Conversation {
    id: string;
    name: string;
    topicEntityId: string;
    topicEntityType: 'PROJECT' | 'TASK' | 'QUESTION';
    type: 'DIRECT' | 'GROUP' | 'CHANNEL';
    messages: Message[];
    participants: User[];
    lastMessage: string;
    unread: number;
    createdAt: string; // ISO Date String
}

/**
 * Represents a single message within a Conversation.
 * @interface Message
 */
export interface Message {
    id: string;
    conversationId: string;
    sender: UserSummary;
    content: TextContent | VoiceContent | EntityMentionContent | PollContent;
    replyToEntityId: string | null;
    replyToEntityType: string | null;
    createdAt: string; // ISO Date String
}

/**
 * Represents a scheduled event like a meeting or a deadline.
 * @interface Event
 */
export interface Event {
    id: string;
    title: I18nString;
    description: string | null;
    startTime: string; // ISO Date String
    endTime: string; // ISO Date String
    location: string | null; // Physical address or virtual meeting link
    creator: UserSummary;
}


// --- Gamification Subsystem Types ---

/**
 * Stores a user's gamification points within a specific context.
 * @interface UserScore
 */
export interface UserScore {
    id: string;
    user: UserSummary;
    scopeType: 'PROJECT' | 'TEAM' | 'SYSTEM';
    scopeId: string;
    points: number;
}

/**
 * Represents an achievable badge or medal.
 * @interface Badge
 */
export interface Badge {
    id: string;
    name: string;
    description: string;
    iconUrl: string;
}

/**
 * Represents a "kudos" or praise given from one user to another.
 * @interface Kudos
 */
export interface Kudos {
    id: string;
    giver: UserSummary;
    receiver: UserSummary;
    message: string;
    scopeType: 'PROJECT' | 'TEAM' | 'SYSTEM';
    scopeId: string;
    createdAt: string; // ISO Date String
}

// --- App Context & State Management ---

/**
 * Defines the structure for the active operational context (workspace).
 * This is a critical concept for the UI.
 * @interface AppContextT
 */
export interface AppContextT {
    type: 'MY_WORKSPACE' | 'PROJECT' | 'TEAM' | 'ORGANIZATION' | 'COURSE';
    id: string | null; // Null for MY_WORKSPACE
    name: I18nString;
    icon?: string | null;
}

/**
 * Defines the shape of the global application state managed by AppContext.
 * @interface AppState
 */
export interface AppState {
    theme: ThemeId;
    language: 'fa' | 'en' | 'ar';
    isAuthenticated: boolean;
    authToken: string | null;
    user: User | null;
    isLoading: boolean;
    isSidebarOpen: boolean;
    isSidebarCollapsed: boolean;
    isUserMenuOpen: boolean;
    isMobileMenuOpen: boolean;
    isMobileView: boolean;
    swipeDragX: MotionValue<number> | null;
    activeContext: AppContextT;
    userRoles: Role[];
    userPermissions: Permission[];
    // --- NEW: State for the interaction system ---
    contextMenu: ContextMenuState;
    isSidebarLocked: boolean;
    userMode: userModeTypes;

    activeTour: {
        run: boolean;
        steps: Step[];
        stepIndex: number;
    };

    showBgBalls: boolean;
}




export interface ProjectSummary {
    id: string;
    title: I18nString;
    progress: number; // A number between 0 and 100
}

// Polymorphic type for the activity feed
export interface FeedItem {
    type: 'NEW_POST' | 'NEW_KUDOS' | 'NEW_MEMBER' | 'TASK_COMPLETED';
    data: any;
}

// The main structure for the dashboard's data
export interface DashboardData {
    myDay: {
        upcomingTasks: Task[];
        upcomingEvents: Event[];
    };
    quickAccess: ('CREATE_TASK' | 'CREATE_POST' | 'VIEW_TIMELINES')[];
    projectSummaries: ProjectSummary[];
    activityFeed: FeedItem[];
}


export interface ConnectTelegramRequest {
    tempToken: string;
}

// A generic success response from the backend
export interface ApiResponse<T = string> {
    success: boolean;
    data: T;
    message: string;
}


/**
 * Defines the structure for a crash course or event on the platform.
 */
export interface Course {
    /**
     * Unique identifier for the course.
     */
    id: string;

    /**
     * The title of the course.
     */
    title: string;

    /**
     * The specialized path or category of the course.
     */
    path: 'frontend' | 'backend' | 'ml' | 'infra';

    /**
     * An array of instructors for the course.
     */
    instructors: User[];

    /**
     * The introductory text or description of the course.
     */
    introText: string;

    /**
     * The URL for an introductory video. Optional.
     */
    introVideoUrl?: string;

    /**
     * The URL for an introductory poster image. Optional.
     */
    posterUrl?: string;

    /**
     * The location where the course will be held (e.g., "Online (Google Meet)").
     */
    location: string;

    /**
     * The date and time of the course, formatted as a string.
     */
    dateTime: string;

    /**
     * A list of users who have registered as participants for the course.
     */
    participants: User[];
}