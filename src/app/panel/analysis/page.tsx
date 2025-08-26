/**
 * @file Analysis & Reports Page
 * @version 2.0.0
 * @description A dynamic, context-aware dashboard that displays key metrics and
 * charts using data fetched from the API. It uses the Recharts library for
 * responsive and theme-aware data visualizations.
 */

"use client";

import { useState, useEffect, useCallback } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useAppContext } from "@/context/AppContext";
// import { DashboardData } from '@/types'; // Assuming a type for the dashboard API response
import Icon from '@/components/atoms/Icon';
import SectionCard from '@/components/organisms/SectionCard';
import LoadingComponent from '@/components/organisms/LoadingComponent';

// --- Reusable, Theme-Aware Components ---

type StatCardVariant = 'success' | 'info' | 'warning' | 'special';

/**
 * A theme-aware card for displaying a key statistic.
 */
const StatCard = ({ title, value, icon, variant = 'info' }: { title: string; value: string; icon: React.ComponentProps<typeof Icon>['name']; variant?: StatCardVariant; }) => {
    const variantClasses = {
        success: 'bg-success/10 text-success',
        info: 'bg-info/10 text-info',
        warning: 'bg-warning/10 text-warning',
        special: 'bg-special/10 text-special',
    };

    return (
        <div className="flex items-center gap-4 rounded-lg border bg-card p-6">
            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${variantClasses[variant]}`}>
                <Icon name={icon} className="h-6 w-6" />
            </div>
            <div>
                <p className="font-semibold text-muted-foreground">{title}</p>
                <p className="text-3xl font-bold text-foreground">{value}</p>
            </div>
        </div>
    );
};

// --- Main Page Component ---

const AnalysisPage = () => {
    const { t, state: { activeContext } } = useAppContext();
    const [dashboardData, setDashboardData] = useState<any | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Get theme colors from CSS variables for charts
    const primaryColor = `hsl(var(--primary))`;
    const secondaryColor = `hsl(var(--secondary))`;
    const PIE_CHART_COLORS = [primaryColor, secondaryColor, `hsl(var(--warning))`, `hsl(var(--success))`];

    /**
     * Fetches the comprehensive dashboard data based on the current active context.
     * Aligns with the blueprint's Reporting Subsystem API.
     */
    const fetchDashboardData = useCallback(async () => {
        if (!activeContext) return;
        setIsLoading(true);
        setError(null);
        try {
            // const { data } = await apiClient.get('/dashboard', {
            //     params: { contextType: activeContext.type, contextId: activeContext.id }
            // });
            // Mock data for demonstration
            const mockData: any = {
                stats: [
                    { key: 'completedTasks', title: t('analysis.completedTasks'), value: '124', icon: 'CircleCheck', variant: 'success' },
                    { key: 'activeTasks', title: t('analysis.activeTasks'), value: '18', icon: 'Clock', variant: 'info' },
                    { key: 'budgetUsed', title: t('analysis.budgetUsed'), value: '72%', icon: 'Banknote', variant: 'warning' },
                    { key: 'teamSatisfaction', title: t('analysis.teamSatisfaction'), value: '94%', icon: 'Smile', variant: 'special' },
                ],
                performanceData: [
                    { name: t('users.sara'), completed: 30 },
                    { name: t('users.ali'), completed: 25 },
                    { name: t('users.maryam'), completed: 40 },
                    { name: t('users.reza'), completed: 29 },
                ],
                tasksByStatusData: [
                    { name: t('tasks.status.todo'), value: 15 },
                    { name: t('tasks.status.inProgress'), value: 18 },
                    { name: t('tasks.status.done'), value: 124 },
                    { name: t('tasks.status.backlog'), value: 5 },
                ],
            };
            setDashboardData(mockData);
        } catch (err) {
            setError(t('errors.fetchDashboardFailed'));
            console.error("Failed to fetch dashboard data:", err);
        } finally {
            setIsLoading(false);
        }
    }, [activeContext, t]);

    useEffect(() => {
        fetchDashboardData();
    }, [fetchDashboardData]);

    if (isLoading) return <LoadingComponent message={t('analysis.loading')} />;
    if (error) return <div className="text-center text-destructive">{error}</div>;
    if (!dashboardData) return null;

    return (
        <div>
            <h1 className="text-4xl font-black mb-8">{t('sidebar.analysis')}</h1>

            {/* Key Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {dashboardData.stats.map(stat => (
                    <StatCard key={stat.key} title={stat.title} value={stat.value} icon={stat.icon as any} variant={stat.variant as StatCardVariant} />
                ))}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                <SectionCard className="lg:col-span-3">
                    <h2 className="text-xl font-bold mb-6">{t('analysis.teamPerformance')}</h2>
                    <ResponsiveContainer width="100%" height={400}>
                        <BarChart data={dashboardData.performanceData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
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

                <SectionCard className="lg:col-span-2">
                    <h2 className="text-xl font-bold mb-6">{t('analysis.tasksByStatus')}</h2>
                    <ResponsiveContainer width="100%" height={400}>
                        <PieChart>
                            <Pie
                                data={dashboardData.tasksByStatusData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                outerRadius={120}
                                fill="#8884d8"
                                dataKey="value"
                                nameKey="name"
                                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                            >
                                {dashboardData.tasksByStatusData.map((entry, index) => (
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

export default AnalysisPage;