/**
 * @file Analysis & Reports Page.
 * Displays charts and key metrics about project progress and team performance.
 * This is the same as the "Reports" page, unified into one.
 * @version 1.0.0
 */

"use client";

import { useAppContext } from "@/context/AppContext";
import Icon from '@/components/atoms/Icon';
import SectionCard from '@/components/organisms/SectionCard';

// This would typically be a charting library component like Recharts or Chart.js
const ChartPlaceholder = ({ title }: { title: string }) => (
    <div className="h-80 bg-bg-tertiary rounded-2xl flex items-center justify-center border border-dashed border-border-color">
        <p className="text-text-secondary">{title}</p>
    </div>
);

export const StatCard = ({ title, value, icon, iconColor }: { title: string; value: string; icon: React.ComponentProps<typeof Icon>['name']; iconColor: string; }) => (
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


const AnalysisPage = () => {
    const { t } = useAppContext();

    return (
        <div>
            <h1 className="text-4xl font-black mb-8">{t('sidebar.analysis')}</h1>

            {/* Key Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="تسک‌های انجام شده" value="۱۲۴" icon="CircleCheck" iconColor="bg-green-500" />
                <StatCard title="تسک‌های در حال انجام" value="۱۸" icon="Clock" iconColor="bg-blue-500" />
                <StatCard title="بودجه مصرف شده" value="۷۲٪" icon="Banknote" iconColor="bg-yellow-500" />
                <StatCard title="رضایت تیم" value="۹۴٪" icon="Smile" iconColor="bg-pink-500" />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <SectionCard>
                    <h2 className="text-xl font-bold mb-4">عملکرد تیم در بازه زمانی</h2>
                    <ChartPlaceholder title="نمودار تسک‌های تکمیل شده بر اساس عضو تیم" />
                </SectionCard>
                <SectionCard>
                    <h2 className="text-xl font-bold mb-4">وضعیت کلی تسک‌ها</h2>
                    <ChartPlaceholder title="نمودار دایره‌ای وضعیت تسک‌ها" />
                </SectionCard>
            </div>
        </div>
    );
};

export default AnalysisPage;