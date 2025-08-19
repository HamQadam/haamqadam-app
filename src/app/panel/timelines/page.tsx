/**
 * @file Timelines Hub Page.
 * Displays project phases and timelines in a visual format.
 * @version 1.0.0
 */

"use client";

import { useEffect, useState } from 'react';
import { useAppContext } from "@/context/AppContext";
// import { Timeline } from '@/types';
import Icon from '@/components/atoms/Icon';
import LoadingComponent from '@/components/organisms/LoadingComponent';
import SectionCard from '@/components/organisms/SectionCard';

// Mock data for phases - replace with API call
const mockPhases = [
    { id: 'p1', name: 'فاز اول: تحقیق و طراحی', progress: 100, color: 'bg-blue-500' },
    { id: 'p2', name: 'فاز دوم: توسعه بک‌اند', progress: 70, color: 'bg-purple-500' },
    { id: 'p3', name: 'فاز سوم: توسعه فرانت‌اند', progress: 25, color: 'bg-pink-500' },
    { id: 'p4', name: 'فاز چهارم: تست و انتشار', progress: 0, color: 'bg-green-500' },
];


const TimelinesPage = () => {
    const { t, apiClient, state } = useAppContext();
    // const [timelines, setTimelines] = useState<Timeline[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // const fetchTimelines = async () => {
        //     if (!state.activeContext.id) {
        //         setIsLoading(false);
        //         return;
        //     }
        //     try {
        //         setIsLoading(true);
        //         const fetchedData = await apiClient.getTimelines({
        //             ownerType: state.activeContext.type,
        //             ownerId: state.activeContext.id,
        //         }) as Timeline[];
        //         setTimelines(fetchedData);
        //     } catch (error) {
        //         console.error("Failed to fetch timelines:", error);
        //     } finally {
        //         setIsLoading(false);
        //     }
        // };

        // For now we use mock data as the API isn't fully connected
        // fetchTimelines();
        setIsLoading(false);
    }, [state.activeContext, apiClient]);

    if (isLoading) {
        return <LoadingComponent />;
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.timeline')}</h1>
                <button className="primary-button flex items-center gap-2">
                    <Icon name="Plus" className="w-5 h-5" />
                    تعریف فاز جدید
                </button>
            </div>

            <SectionCard>
                <h2 className="text-2xl font-bold mb-6">نمای کلی فازهای پروژه</h2>
                <div className="space-y-6">
                    {mockPhases.map(phase => (
                        <div key={phase.id}>
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-bold text-text-primary">{phase.name}</span>
                                <span className="font-mono text-sm text-text-secondary">{phase.progress}%</span>
                            </div>
                            <div className="w-full bg-bg-tertiary rounded-full h-4">
                                <div
                                    className={`${phase.color} h-4 rounded-full transition-all duration-500`}
                                    style={{ width: `${phase.progress}%` }}
                                ></div>
                            </div>
                        </div>
                    ))}
                </div>
            </SectionCard>
        </div>
    );
};

export default TimelinesPage;