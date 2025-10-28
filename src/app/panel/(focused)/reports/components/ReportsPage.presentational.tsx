// src/app/panel/reports/ReportsPage.presentational.tsx
"use client";
import { useAppContext } from "@/context/AppContext";
import SectionCard from '../../../../../components/organisms/cards/SectionCard';
import StatCard from '../../../../../components/organisms/cards/StatCard';
import { IconName } from '@/components/atoms/Icon';
import {useTranslator} from "@/lib/useTranslator";

// This would typically be a charting library component
const ChartPlaceholder = ({ title }: { title: string }) => (
    <div className="h-80 bg-bg-tertiary rounded-2xl flex items-center justify-center">
        <p className="text-text-secondary">{title}</p>
    </div>
);

interface ReportStat { title: string; value: string; icon: IconName; variant: 'success' | 'info' | 'warning' | 'special'; }
interface ChartData { id: string; title: string; description: string; }

interface ReportsPageProps {
    stats: ReportStat[];
    charts: ChartData[];
}

const ReportsPage = ({ stats, charts }: ReportsPageProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);
    return (
        <div>
            <h1 className="text-4xl font-black mb-8">{t('sidebar.reports')}</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map(stat => (
                    <StatCard key={stat.title} {...stat} layout="compact" />
                ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {charts.map(chart => (
                    <SectionCard key={chart.id}>
                        <h2 className="text-xl font-bold mb-4">{chart.title}</h2>
                        <ChartPlaceholder title={chart.description} />
                    </SectionCard>
                ))}
            </div>
        </div>
    );
};
export default ReportsPage;