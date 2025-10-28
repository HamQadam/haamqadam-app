// src/types/roadmaps.ts (New File)

import { I18nString } from '@/types';

/**
 * @file Type definitions for the Roadmaps feature.
 */

// --- Content Block Types (Polymorphic) ---

export type VideoPlatform = 'YOUTUBE' | 'APARAT' | 'SELF_HOSTED';

export interface VideoContent {
    type: 'VIDEO';
    platform: VideoPlatform;
    url: string; // URL or Video ID
}

export interface TextContent {
    type: 'TEXT';
    body: string; // Can be Markdown
}

export interface ImageContent {
    type: 'IMAGE';
    url: string;
    alt: I18nString;
}

export type RoadmapNodeContent = VideoContent | TextContent | ImageContent;

// --- Roadmap Structure Types ---

/**
 * @interface RoadmapNode
 * @description Represents a single node or step in a roadmap.
 * It's a recursive structure to allow for nested topics.
 */
export interface RoadmapNode {
    id: string;
    title: I18nString;
    description?: I18nString;
    content: RoadmapNodeContent[]; // A node can have multiple pieces of content
    children: RoadmapNode[]; // Nested nodes for sub-topics
    position: { x: number, y: number }; // For visual rendering
}

/**
 * @interface Roadmap
 * @description The main entity for a learning roadmap.
 */
export interface Roadmap {
    id: string;
    title: I18nString;
    description: I18nString;
    nodes: RoadmapNode[]; // The root nodes of the roadmap tree
}