// src/types/docs.ts (A new file or add to an existing one)

import { Post } from '@/types';

/**
 * @interface DocsPageProps
 * @description Defines the props for the pure DocsPage presentational component.
 */
export interface DocsPageProps {
    docsSections: Post[];
    isLoading: boolean;
    isAdmin: boolean;
    // --- Event Handlers ---
    onAddNewSection: () => void;
    onEditSection: (sectionId: string) => void;
    onDeleteSection: (sectionId: string) => void;
}