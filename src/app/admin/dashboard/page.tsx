/**
 * @file Admin Dashboard Page.
 * Displays high-level statistics and system health information for administrators.
 * @version 1.0.0
 */

"use client";

// import { useAppContext } from "@/context/AppContext";
import SectionCard from "../../../components/organisms/cards/SectionCard";
import Icon from "@/components/atoms/Icon";

const StatCard = ({ title, value, icon, iconColor }: { title: string; value: string; icon: React.ComponentProps<typeof Icon>['name']; iconColor: string; }) => (
    <div className="bg-bg-secondary p-6 rounded-2xl flex items-center gap-4 border border-border-color">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${iconColor}`}>
            <Icon name={icon} className="w-6 h-6 text-white" />
        </div>
        <div>
            <p className="text-text-secondary font-semibold">{title}</p>
            <p className="text-3xl font-bold text-text-primary">{value}</p>
        </div>
    </div>
);


const AdminDashboardPage = () => {
    // const { t } = useAppContext();

    return (
        <div>
            <h1 className="text-4xl font-black mb-8">داشبورد ادمین</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <StatCard title="تعداد کل کاربران" value="۱,۲۴۵" icon="Users" iconColor="bg-blue-500" />
                <StatCard title="پروژه‌های فعال" value="۷۸" icon="Briefcase" iconColor="bg-green-500" />
                <StatCard title="خطاهای ۲۴ ساعت گذشته" value="۳" icon="ShieldAlert" iconColor="bg-red-500" />
            </div>
            <SectionCard>
                <h2 className="text-2xl font-bold mb-4">فعالیت‌های اخیر سیستم</h2>
                {/* A log or feed of recent admin-level activities would go here */}
                <p className="text-text-secondary">لاگ فعالیت‌های مهم سیستم در این بخش نمایش داده می‌شود.</p>
            </SectionCard>
        </div>
    );
};

export default AdminDashboardPage;