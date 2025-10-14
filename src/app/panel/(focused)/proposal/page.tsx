// src/app/panel/proposal/page.tsx (New component path)

/**
 * @file Proposal Page - Container
 * @description Manages state and logic for viewing a proposal page.
 * @version 1.0.0
 */
"use client";

import { useState, useEffect, useCallback } from 'react';
import { useAppContext } from "@/context/AppContext";
import { Post, User } from '@/types';
import ProposalPage from './components/ProposalPage.presentational';
import MemberDetailModal from '../../../../components/organisms/modals/MemberDetailModal';

const MOCK_TEAM_MEMBERS: User[] = [
    { id: '1', name: 'سارا رضایی', avatar: null, confirmed: true, role: 'admin', fullName: { fa: 'سارا رضایی' }, email: '', bio: null, skills: null, profilePictureUrl: null, accountStatus: 'ACTIVE', createdAt: '' },
    { id: '2', name: 'علی محمدی', avatar: 'https://i.pravatar.cc/150?u=ali', confirmed: true, role: 'member', fullName: { fa: 'علی محمدی' }, email: '', bio: null, skills: null, profilePictureUrl: null, accountStatus: 'ACTIVE', createdAt: '' },
];
const MOCK_SECTIONS: Post[] = [
    { id: '1', title: { fa: 'چشم‌انداز پروژه' }, contentBody: '<p>این بخش به توصیف چشم‌انداز و اهداف بلندمدت پروژه می‌پردازد...</p>', status: 'PUBLISHED', createdAt: '', author: {} } as any,
    { id: '2', title: { fa: 'راه حل پیشنهادی' }, contentBody: '<p>راه حل ما برای چالش مطرح شده، استفاده از یک پلتفرم یکپارچه است...</p>', status: 'PUBLISHED', createdAt: '', author: {} } as any,
];

const ProposalPageContainer = () => {
    const { state } = useAppContext();

    // --- STATE MANAGEMENT ---
    const [selectedMember, setSelectedMember] = useState<User | null>(null);
    const [proposalSections, setProposalSections] = useState<Post[]>([]);
    const [teamMembers, setTeamMembers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // --- DATA FETCHING ---
    const fetchProposalData = useCallback(async () => {
        if (!state.activeContext.id && state.activeContext.type !== 'MY_WORKSPACE') {
            setIsLoading(false);
            return;
        }

        setIsLoading(true);
        try {
            // In a real app, fetch data. Using mock for now.
            // const sections = (await apiClient.getPosts({ parentEntityId: state.activeContext.id, postType: 'PROJECT_PROPOSAL' })).data as Post[];
            // const members = (await apiClient.getTeamMembers(state.activeContext.id)).data as User[];
            setProposalSections(MOCK_SECTIONS);
            setTeamMembers(MOCK_TEAM_MEMBERS);
        } catch (error) {
            console.error("Failed to fetch proposal data:", error);
        } finally {
            setIsLoading(false);
        }
    }, [state.activeContext]);

    useEffect(() => {
        fetchProposalData();
    }, [fetchProposalData]);

    // --- EVENT HANDLERS ---
    const handleAddNewSection = () => {
        // This would likely navigate to the post editor page with a specific context
        console.log("Navigating to create a new proposal section...");
    };

    return (
        <>
            <ProposalPage
                title={state.activeContext.name.fa || ''}
                proposalSections={proposalSections}
                teamMembers={teamMembers}
                isLoading={isLoading}
                isAdmin={state.user?.role === 'admin'}
                onSelectMember={setSelectedMember}
                onAddNewSection={handleAddNewSection}
            />

            {/* Modal is managed by the container */}
            <MemberDetailModal
                member={selectedMember}
                onClose={() => setSelectedMember(null)}
            />
        </>
    );
};

export default ProposalPageContainer;