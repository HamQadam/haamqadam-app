/**
 * @file Main Dashboard Page.
 * This is the primary landing page for an authenticated user, showing a summary of the project proposal and team members.
 * It fetches dynamic content to replace mock data.
 * @version 2.0.0
 */

"use client";

import { useState, useEffect } from 'react';
import { useAppContext } from "@/context/AppContext";
import {Post, User} from '@/types';
import Icon from "@/components/atoms/Icon";
import Link from "next/link";
import LoadingComponent from "@/components/organisms/LoadingComponent";
import SectionCard from "@/components/organisms/SectionCard";
import MemberCard from "@/components/molecules/MemberCard";
import MemberDetailModal from '@/components/organisms/MemberDetailModal';

const DashboardPage = () => {
    const { t, state, apiClient } = useAppContext();
    const [selectedMember, setSelectedMember] = useState<User | null>(null);
    const [proposalSections, setProposalSections] = useState<Post[]>([]);
    const [teamMembers, setTeamMembers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            // Ensure there's an active context (e.g., a selected project) to fetch data for.
            // For "My Workspace", you might fetch data from multiple projects.
            if (!state.activeContext.id && state.activeContext.type !== 'MY_WORKSPACE') {
                setIsLoading(false);
                return;
            }

            try {
                setIsLoading(true);
                // Fetch proposal sections (which are 'Post' entities)
                const sections = (await apiClient.getPosts({
                    parentEntityType: 'PROJECT', // Or whatever the proposal is linked to
                    parentEntityId: state.activeContext.id,
                    postType: 'PROJECT_PROPOSAL'
                })).data as Post[];
                setProposalSections(sections);

                // Fetch team members for the current context
                // You might need a dedicated endpoint for this, e.g., apiClient.getTeamMembers(state.activeContext.id)
                // For now, we'll use a placeholder/mock.
                const members: User[] = [ // Replace with actual API call
                    { id: '1', name: 'سارا رضایی', avatar: null, confirmed: true, role: 'admin', fullName: { fa: 'سارا رضایی', en: 'Sara', ar: '' }, email: '', bio: null, skills: null, profilePictureUrl: null, accountStatus: 'ACTIVE', createdAt: '' },
                    { id: '2', name: 'علی محمدی', avatar: 'https://i.pravatar.cc/150?u=ali', confirmed: true, role: 'member', fullName: { fa: 'علی محمدی', en: 'Ali', ar: '' }, email: '', bio: null, skills: null, profilePictureUrl: null, accountStatus: 'ACTIVE', createdAt: '' },
                ];
                setTeamMembers(members);

            } catch (error) {
                console.error("Failed to fetch dashboard data:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchDashboardData();
    }, [apiClient, state.activeContext]);


    if (isLoading) {
        return <LoadingComponent />;
    }

    return (
        <div>
            {/* Page Header */}
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black flex items-center gap-2">
                    <span>{t('sidebar.proposal')}</span>
                    <span className="gradient-text">{t('appName')}</span>
                </h1>
                {state.user?.role === 'admin' && (
                    <button className="btn-primary flex items-center gap-2">
                        <Icon name="Plus" className="w-5 h-5"/> {t('proposalPage.addNewSection')}
                    </button>
                )}
            </div>

            {/* Dynamic Content Sections */}
            <div>
                {proposalSections.length > 0 ? (
                    proposalSections.map(section => (
                        <SectionCard key={section.id} section={{id: section.id, title: section.title.fa || '', content: section.contentBody}} />
                    ))
                ) : (
                    <SectionCard>
                        <p className="text-center text-text-secondary">محتوایی برای پروپوزال یافت نشد.</p>
                    </SectionCard>
                )}
            </div>


            {/* Team Introduction Section */}
            <SectionCard>
                <h2 className="text-2xl font-bold mb-6 text-center">{t('teamPage.membersTitle')}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                    {teamMembers.map((member) => (
                        <div key={member.id} onClick={() => setSelectedMember(member)} className="cursor-pointer">
                            <MemberCard member={member} onClick={function (member: User): void {
                                console.log(member);
                            }} />
                        </div>
                    ))}
                </div>
            </SectionCard>

            {/* Call to Action Section */}
            <div className="section-card text-center">
                <h2 className="text-2xl font-bold mb-4 gradient-text">{t('proposalPage.joinSectionTitle')}</h2>
                <p className="mb-6 max-w-2xl mx-auto text-text-secondary">{t('proposalPage.joinSectionDesc')}</p>
                <Link
                    href="/join"
                    className="btn-special inline-flex items-center justify-center gap-3"
                >
                    <Icon name="ArrowLeft" className="w-6 h-6 rtl:rotate-180" />
                    <span>{t('proposalPage.joinButton')}</span>
                </Link>
            </div>

            {/* Modal */}
            {selectedMember && (
                <MemberDetailModal
                    member={selectedMember}
                    onClose={() => setSelectedMember(null)}
                />
            )}
        </div>
    );
}

export default DashboardPage;