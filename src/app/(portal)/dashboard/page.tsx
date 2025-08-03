"use client";

// ۱. نیازمندی‌های مودال را وارد می‌کنیم
import { useState } from 'react';
import MemberDetailModal from '@/components/organisms/MemberDetailModal';

import { useAppContext, User } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import MemberCard from "@/components/molecules/MemberCard";
import Link from "next/link";
import LoadingComponent from "@/components/organisms/LoadingComponent";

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

    // ۲. یک state برای مدیریت عضو انتخاب شده و وضعیت مودال ایجاد می‌کنیم
    const [selectedMember, setSelectedMember] = useState<User | null>(null);

    if (state.isLoading) {
        return <LoadingComponent />;
    }

    const teamMembers = mockTeamMembers;
    const proposalSections = mockProposalSections;

    return (
        <div>
            {/* Page Header (بدون تغییر) */}
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black flex items-center gap-2">
                    <span>{t('sidebar.proposal')}</span>
                    <span className="gradient-text">{t('appName')}</span>
                </h1>
                {state.user?.role === 'admin' && (
                    <button className="bg-primary text-primary-foreground font-bold py-2 px-4 rounded-lg flex items-center gap-2 transition-transform hover:scale-105 shadow-[0_0_15px_rgba(114,47,255,0.5)] hover:shadow-[0_0_25px_rgba(114,47,255,0.8)]">
                        <Icon name="Plus" className="w-5 h-5"/> {t('proposalPage.addNewSection')}
                    </button>
                )}
            </div>

            {/* Dynamic Content Sections (بدون تغییر) */}
            {proposalSections.map(section => (
                <div key={section.id} className="section-card">
                    <h2 className="text-3xl font-bold mb-4">{section.title}</h2>
                    <div className="prose prose-inver dark:prose-invert max-w-none text-lg leading-relaxed text-secondary" dangerouslySetInnerHTML={{ __html: section.content }} />
                </div>
            ))}


            {/* Team Introduction Section */}
            <div className="section-card">
                <h2 className="text-2xl font-bold mb-6 text-center">{t('proposalPage.teamIntroTitle')}</h2>
                <div className="grid grid-cols-1 sm-grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                    {teamMembers.map((member) => (
                        // ۳. به هر کارت یک onClick اضافه می‌کنیم تا مودال باز شود
                        <div key={member.id} onClick={() => setSelectedMember(member)} className="cursor-pointer">
                            <MemberCard member={member} />
                        </div>
                    ))}
                </div>
            </div>

            {/* Call to Action Section (بدون تغییر) */}
            <div className="section-card text-center">
                <h2 className="text-2xl font-bold mb-4 gradient-text">{t('proposalPage.joinSectionTitle')}</h2>
                <p className="mb-6 max-w-2xl mx-auto text-secondary">{t('proposalPage.joinSectionDesc')}</p>
                <Link
                    href="/join"
                    className="bg-primary text-primary-foreground font-bold py-3 px-8 text-lg inline-flex items-center gap-3 rounded-lg transition-transform hover:scale-105 shadow-[0_0_15px_rgba(114,47,255,0.5)] hover:shadow-[0_0_25px_rgba(114,47,255,0.8)]"
                >
                    <Icon name="ArrowLeft" className="w-6 h-6" />
                    <span>{t('proposalPage.joinButton')}</span>
                </Link>
            </div>

            {/* ۴. مودال را به صورت شرطی در انتهای صفحه رندر می‌کنیم */}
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