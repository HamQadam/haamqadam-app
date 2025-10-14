// src/types/focus-center.ts

/**
 * @file Type definitions for the Focus Center application.
 */

export interface Note {
    id: string;
    content: string;
    clusterId: string;
}

export interface Cluster {
    id: string;
    title: string;
}

export interface Session {
    id: string;
    title: string;
    notes: Note[];
    clusters: Cluster[];
    synthesisText: string;
    createdAt: number;
}