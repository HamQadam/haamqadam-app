"use client";

import { useState } from 'react';
import MemberDetailModal from '@/components/organisms/MemberDetailModal';
import { useAppContext, User } from "@/context/AppContext";
import LoadingComponent from "@/components/organisms/LoadingComponent";
import MemberCard from "@/components/molecules/MemberCard";
import SynergyMap from "@/components/organisms/SynergyMap";
import SectionCard from "@/components/organisms/SectionCard"; // <-- ۱. کامپوننت را وارد می‌کنیم

// --- داده‌های شبیه‌سازی شده (Mock Data) ---
const mockTeamMembers: User[] = [
    { id: '1', name: 'سارا رضایی', avatar: null, confirmed: true, role: 'admin' },
    { id: '2', name: 'علی محمدی', avatar: 'https://i.pravatar.cc/150?u=ali', confirmed: true, role: 'backend' },
    { id: '3', name: 'مریم حسینی', avatar: 'https://i.pravatar.cc/150?u=maryam', confirmed: false, role: 'frontend' },
    { id: '4', name: 'رضا قاسمی', avatar: null, confirmed: true, role: 'frontend' },
    { id: '5', name: 'زهرا احمدی', avatar: 'https://i.pravatar.cc/150?u=zahra', confirmed: true, role: 'design' },
    { id: '6', name: 'کاربر تستی', avatar: null, confirmed: true, role: 'bot' },
];
// --- پایان داده‌های شبیه‌سازی شده ---

const TeamPage = () => {
    const { t, state } = useAppContext();

    const [selectedMember, setSelectedMember] = useState<User | null>(null);

    if (state.isLoading) {
        return <LoadingComponent />;
    }

    const teamMembers = mockTeamMembers;

    return (
        <div>
            <h1 className="text-4xl font-black mb-8">{t('sidebar.team')}</h1>

            {/* ۲. از کامپوننت SectionCard به عنوان پوسته استفاده می‌کنیم */}
            <SectionCard>
                <h2 className="text-2xl font-bold mb-6 text-center">{t('teamPage.membersTitle')}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                    {teamMembers.map((member) => (
                        <div key={member.id} onClick={() => setSelectedMember(member)} className="cursor-pointer">
                            <MemberCard member={member} />
                        </div>
                    ))}
                </div>
            </SectionCard>

            <SynergyMap members={teamMembers} onMemberClick={(member) => setSelectedMember(member)} />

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