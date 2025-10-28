// src/app/panel/analysis/page.tsx

/**
 * @file Analysis & Reports Page
 * @version 3.0.0
 * @description A pure presentation component for the analysis dashboard. It receives
 * all data and state as props and is responsible for rendering the layout and charts.
 * Business logic, state management, and data fetching are handled by a dedicated hook.
 */

"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useAppContext } from "@/context/AppContext";
import SectionCard from '../../../../components/organisms/cards/SectionCard';
import LoadingComponent from '../../../../components/organisms/share/LoadingComponent';
import StatCard from "../../../../components/organisms/cards/StatCard";
import { AnalysisPageProps } from '@/types/analysis';
import {useTranslator} from "@/lib/useTranslator";

// --- Color constants for charts, derived from CSS variables ---
const primaryColor = `hsl(var(--primary))`;
const secondaryColor = `hsl(var(--secondary))`;
const PIE_CHART_COLORS = [primaryColor, secondaryColor, `hsl(var(--warning))`, `hsl(var(--success))`];


// --- Main Page Component ---

const AnalysisPage = ({ stats, performanceData, tasksByStatusData, isLoading, error }: AnalysisPageProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);

    // --- Render states ---
    if (isLoading) {
        return <LoadingComponent message={t('analysis.loading')} />;
    }

    if (error) {
        return <div className="text-center text-destructive">{error}</div>;
    }

    // In a real scenario, the parent would likely not render this component if all data is null.
    if (!stats || !performanceData || !tasksByStatusData) {
        return null;
    }

    return (
        <div>
            <h1 className="text-4xl font-black mb-8">{t('sidebar.analysis')}</h1>

            {/* Key Statistics Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {stats.map(stat => (
                    <StatCard
                        key={stat.key}
                        title={stat.title}
                        value={stat.value}
                        icon={stat.icon}
                        variant={stat.variant}
                    />
                ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                {/* Team Performance Bar Chart */}
                <SectionCard className="lg:col-span-3">
                    <h2 className="text-xl font-bold mb-6">{t('analysis.teamPerformance')}</h2>
                    <ResponsiveContainer width="100%" height={400}>
                        <BarChart data={performanceData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'hsl(var(--card))',
                                    borderColor: 'hsl(var(--border))',
                                    color: 'hsl(var(--card-foreground))',
                                    borderRadius: 'var(--radius)',
                                }}
                            />
                            <Legend />
                            <Bar dataKey="completed" name={t('analysis.completedTasks')} fill={primaryColor} radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </SectionCard>

                {/* Tasks by Status Pie Chart */}
                <SectionCard className="lg:col-span-2">
                    <h2 className="text-xl font-bold mb-6">{t('analysis.tasksByStatus')}</h2>
                    <ResponsiveContainer width="100%" height={400}>
                        <PieChart>
                            <Pie
                                data={tasksByStatusData as any}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                outerRadius={120}
                                fill="#8884d8"
                                dataKey="value"
                                nameKey="name"
                                label={({ name }) => `${name} ${(10 * 100).toFixed(0)}%`}
                            >
                                {tasksByStatusData.map((_entry, index) => (
                                    <Cell key={`cell-${index}`} fill={PIE_CHART_COLORS[index % PIE_CHART_COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'hsl(var(--card))',
                                    borderColor: 'hsl(var(--border))',
                                    borderRadius: 'var(--radius)',
                                }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </SectionCard>
            </div>
        </div>
    );
};

// This wrapper component would be responsible for using the hook and passing props.
// In Next.js App Router, this logic might live in the `page.tsx` itself if it's a client component.
const AnalysisPageContainer = () => {
    // const { stats, performanceData, tasksByStatusData, isLoading, error } = useAnalysisData(); // PSEUDO-CODE

    // For now, we use mock data to demonstrate the structure.
    // This mock data will be removed once the hook is implemented.
    const mockProps: AnalysisPageProps = {
        isLoading: false,
        error: null,
        stats: [
            { key: 'completedTasks', title: 'Completed Tasks', value: '124', icon: 'CircleCheck', variant: 'success' },
            { key: 'activeTasks', title: 'Active Tasks', value: '18', icon: 'Clock', variant: 'info' },
            { key: 'budgetUsed', title: 'Budget Used', value: '72%', icon: 'Banknote', variant: 'warning' },
            { key: 'teamSatisfaction', title: 'Team Satisfaction', value: '94%', icon: 'Smile', variant: 'special' },
        ],
        performanceData: [
            { name: 'Sara', completed: 30 },
            { name: 'Ali', completed: 25 },
            { name: 'Maryam', completed: 40 },
            { name: 'Reza', completed: 29 },
        ],
        tasksByStatusData: [
            { name: 'To Do', value: 15 },
            { name: 'In Progress', value: 18 },
            { name: 'Done', value: 124 },
            { name: 'Backlog', value: 5 },
        ],
    };

    return <AnalysisPage {...mockProps} />;
}


export default AnalysisPageContainer;