"use client";

import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import MemberCard from "@/components/molecules/MemberCard";
import Link from "next/link";
import LoadingComponent from "@/components/organisms/LoadingComponent";
import { User } from "@/context/AppContext"; // مسیر صحیح

// --- داده‌های شبیه‌سازی شده (Mock Data) برای ساخت ظاهر صفحه ---
// TODO: این داده‌ها بعدا باید از API واقعی دریافت شوند.
const mockTeamMembers: User[] = [
    { id: '1', name: 'سارا رضایی', avatar_url: null, confirmed: true, role: 'admin' },
    { id: '2', name: 'علی محمدی', avatar_url: 'https://i.pravatar.cc/150?u=ali', confirmed: true, role: 'member' },
    { id: '3', name: 'مریم حسینی', avatar_url: 'https://i.pravatar.cc/150?u=maryam', confirmed: false, role: 'member' },
    { id: '4', name: 'رضا قاسمی', avatar_url: null, confirmed: true, role: 'member' },
    { id: '5', name: 'زهرا احمدی', avatar_url: 'https://i.pravatar.cc/150?u=zahra', confirmed: true, role: 'member' },
];

const mockProposalSections = [
    { id: 'sec1', title: 'چشم‌انداز محصول', content: '<p>اینجا محتوای مربوط به چشم‌انداز محصول قرار می‌گیرد. هدف ما ایجاد یک پلتفرم جامع برای مدیریت پروژه‌های نرم‌افزاری است.</p>' },
    { id: 'sec2', title: 'تحلیل رقبا', content: '<p>در این بخش تحلیل دقیقی از رقبای اصلی در بازار ارائه می‌شود و نقاط قوت و ضعف آن‌ها بررسی می‌گردد.</p>' }
];
// --- پایان داده‌های شبیه‌سازی شده ---


const DashboardPage = () => {
    const { t, state } = useAppContext();

    if (state.isLoading) {
        return <LoadingComponent />;
    }

    // TODO: در آینده، این بخش باید با داده‌های واقعی از API پر شود.
    // const { data: pageData, isLoading: isPageLoading } = useFetchDashboardData();
    const teamMembers = mockTeamMembers;
    const proposalSections = mockProposalSections;

    return (
        <div>
            {/* هدر صفحه */}
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black flex items-center gap-2">
                    <span>{t('sidebar.proposal')}</span>
                    <span className="gradient-text">{t('appName')}</span>
                </h1>
                {state.user?.role === 'admin' && (
                    <button className="bg-primary text-primary-foreground font-bold py-2 px-4 rounded-lg flex items-center gap-2 transition-transform hover:scale-105">
                        <Icon name="Plus" className="w-5 h-5"/> {t('proposalPage.addNewSection')}
                    </button>
                )}
            </div>

            {/* بخش محتوای داینامیک */}
            {/* TODO: این بخش باید با کامپوننت SectionCard تکمیل شود */}
            {proposalSections.map(section => (
                <div key={section.id} className="bg-background border border-border rounded-2xl p-8 mb-8">
                    <h2 className="text-3xl font-bold mb-4">{section.title}</h2>
                    <div className="prose prose-invert max-w-none text-lg leading-relaxed text-text-secondary" dangerouslySetInnerHTML={{ __html: section.content }} />
                </div>
            ))}


            {/* بخش معرفی تیم */}
            <div className="bg-background border border-border rounded-2xl p-8 mb-8">
                <h2 className="text-2xl font-bold mb-6 text-center">{t('proposalPage.teamIntroTitle')}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                    {teamMembers.map((member) => (
                        <MemberCard key={member.id} member={member} />
                    ))}
                </div>
            </div>

            {/* بخش فراخوان برای عضویت */}
            <div className="bg-background border border-border rounded-2xl p-8 text-center">
                <h2 className="text-2xl font-bold mb-4 gradient-text">{t('proposalPage.joinSectionTitle')}</h2>
                <p className="mb-6 max-w-2xl mx-auto text-text-secondary">{t('proposalPage.joinSectionDesc')}</p>
                <Link
                    href="/join"
                    className="bg-primary text-primary-foreground font-bold py-3 px-8 text-lg inline-flex items-center gap-3 rounded-lg transition-transform hover:scale-105"
                >
                    <Icon name="ArrowRight" className="w-6 h-6" />
                    <span>{t('proposalPage.joinButton')}</span>
                </Link>
            </div>
        </div>
    );
}

export default DashboardPage;