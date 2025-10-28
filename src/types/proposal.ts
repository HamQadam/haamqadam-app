// src/types/proposal.ts (A new file or add to an existing one)

import { Post, User } from '@/types';

/**
 * @interface ProposalPageProps
 * @description Defines the props for the pure ProposalPage presentational component.
 */
export interface ProposalPageProps {
    title: string;
    proposalSections: Post[];
    teamMembers: User[];
    isLoading: boolean;
    isAdmin: boolean;
    // --- Event Handlers ---
    onSelectMember: (member: User) => void;
    onAddNewSection: () => void;
}