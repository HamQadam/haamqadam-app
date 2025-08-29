/**
 * @file Team Management Page.
 * Displays team members and a synergy map to visualize team structure and roles.
 * @version 2.0.0
 */

"use client";

import { useState, useEffect } from 'react';
import { useAppContext } from "@/context/AppContext";
import {Team, User} from '@/types';
import LoadingComponent from "@/components/organisms/LoadingComponent";
import MemberCard from "@/components/molecules/MemberCard";
import SynergyMap from "@/components/organisms/SynergyMap";
import SectionCard from "@/components/organisms/SectionCard";
import MemberDetailModal from '@/components/organisms/MemberDetailModal';


const TeamPage = () => {
    const { t, state, apiClient } = useAppContext();
    const [selectedMember, setSelectedMember] = useState<User | null>(null);
    const [team, setTeam] = useState<Team | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchTeamData = async () => {
            if (!state.activeContext.id || state.activeContext.type !== 'TEAM') {
                setIsLoading(false);
                // Optionally show a message to select a team context
                return;
            }
            try {
                setIsLoading(true);
                alert(state.activeContext.id);
                const fetchedTeam = (await apiClient.getTeam(state.activeContext.id)).data as Team;
                setTeam(fetchedTeam);
            } catch (error) {
                console.error("Failed to fetch team data:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchTeamData();
        // Using mock data for now
        // setTeam({
        //     id: '1',
        //     name: { fa: 'تیم اصلی', en: 'Core Team', ar: '' },
        //     members: [
        //         { user: { fullName: { fa: 'سارا رضایی', en: 'Sara Rezaei', ar: '' } }, role: 'admin', confirmed: true },
        //         { user: { fullName: { fa: 'علی محمدی', en: 'Ali Mohammadi', ar: '' } }, role: 'backend', confirmed: true },
        //         { user: { fullName: { fa: 'مریم حسینی', en: 'Maryam Hosseini', ar: '' } }, role: 'frontend', confirmed: false },
        //     ]
        // } as unknown as Team);
        // setIsLoading(false);


    }, [apiClient, state.activeContext]);


    if (isLoading) {
        return <LoadingComponent />;
    }

    if (!team) {
        return (
            <SectionCard>
                <p className="text-center text-text-secondary">برای مشاهده اطلاعات، لطفاً یک تیم را از Context Switcher انتخاب کنید.</p>
            </SectionCard>
        )
    }

    return (
        <div>
            <h1 className="text-4xl font-black mb-8">{team.name.fa || t('sidebar.team')}</h1>

            <SectionCard>
                <h2 className="text-2xl font-bold mb-6 text-center">{t('teamPage.membersTitle')}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                    {team.members.map((member) => (
                        <div key={member.user.id} onClick={() => setSelectedMember(member.user as User)} className="cursor-pointer">
                            <MemberCard member={member.user as User} onClick={function (member: User): void {
                                console.log("member", member);
                            }} />
                        </div>
                    ))}
                </div>
            </SectionCard>

            <SynergyMap members={team.members.map(m => m.user as User)} onMemberClick={(member) => setSelectedMember(member)} />

            {selectedMember && (
                <MemberDetailModal
                    member={selectedMember}
                    onClose={() => setSelectedMember(null)}
                />
            )}
        </div>
    );
};

export default TeamPage;