"use client";

import { useState } from 'react';
import MemberDetailModal from '@/components/organisms/MemberDetailModal';
import { useAppContext, User } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import MemberCard from "@/components/molecules/MemberCard";
import Link from "next/link";
import LoadingComponent from "@/components/organisms/LoadingComponent";
import SectionCard from "@/components/organisms/SectionCard"; // <-- ۱. کامپوننت را وارد می‌کنیم

// --- Mock Data ---
const mockTeamMembers: User[] = [
    { id: '1', name: 'سارا رضایی', avatar: null, confirmed: true, role: 'admin' },
    { id: '2', name: 'علی محمدی', avatar: 'https://i.pravatar.cc/150?u=ali', confirmed: true, role: 'member' },
    { id: '3', name: 'مریم حسینی', avatar: 'https://i.pravatar.cc/150?u=maryam', confirmed: false, role: 'member' },
    { id: '4', name: 'رضا قاسمی', avatar: null, confirmed: true, role: 'member' },
    { id: '5', name: 'زهرا احمدی', avatar: 'https://i.pravatar.cc/150?u=zahra', confirmed: true, role: 'member' },
];

const mockProposalSections = [
    { id: 'sec1', title: 'چشم‌انداز محصول', content: '<p>اینجا محتوای مربوط به چشم‌انداز محصول قرار می‌گیرد. هدف ما ایجاد یک پلتفرم جامع برای مدیریت پروژه‌های نرم‌افزاری است.</p>' },
    { id: 'sec2', title: 'تحلیل رقبا', content: '<p>در این بخش تحلیل دقیقی از رقبای اصلی در بازار ارائه می‌شود و نقاط قوت و ضعف آن‌ها بررسی می‌گردد.</p>' }
];
// --- End Mock Data ---


const DashboardPage = () => {
    const { t, state } = useAppContext();
    const [selectedMember, setSelectedMember] = useState<User | null>(null);

    if (state.isLoading) {
        return <LoadingComponent />;
    }

    const teamMembers = mockTeamMembers;
    const proposalSections = mockProposalSections;

    return (
        <div>
            {/* Page Header */}
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black flex items-center gap-2">
                    <span>{t('sidebar.proposal')}</span>
                    <span className="gradient-text">{t('appName')}</span>
                </h1>
                {state.user?.role === 'admin' && (
                    <button className="primary-button flex items-center gap-2 w-auto px-4">
                        <Icon name="Plus" className="w-5 h-5"/> {t('proposalPage.addNewSection')}
                    </button>
                )}
            </div>

            {/* Dynamic Content Sections */}
            <div>
                {proposalSections.map(section => (
                    // ۲. از کامپوننت آماده استفاده می‌کنیم
                    <SectionCard key={section.id} section={section} />
                ))}
            </div>


            {/* Team Introduction Section */}
            <div className="section-card">
                <h2 className="text-2xl font-bold mb-6 text-center">{t('teamPage.teamIntroTitle')}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                    {teamMembers.map((member) => (
                        <div key={member.id} onClick={() => setSelectedMember(member)} className="cursor-pointer">
                            <MemberCard member={member} />
                        </div>
                    ))}
                </div>
            </div>

            {/* Call to Action Section */}
            <div className="section-card text-center">
                <h2 className="text-2xl font-bold mb-4 gradient-text">{t('proposalPage.joinSectionTitle')}</h2>
                <p className="mb-6 max-w-2xl mx-auto text-secondary">{t('proposalPage.joinSectionDesc')}</p>
                <Link
                    href="/join"
                    className="primary-button inline-flex items-center justify-center gap-3 w-auto px-8 py-3"
                >
                    <Icon name="ArrowLeft" className="w-6 h-6" />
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