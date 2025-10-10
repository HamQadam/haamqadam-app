// src/app/panel/home/page.tsx (Final Version with Hook)

/**
 * @file Home Page (User Cockpit) - Container
 * @description Manages state and data fetching for the user's personal dashboard using the useDashboardData hook.
 * @version 7.0.0
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import { I18nString, Event } from '@/types';
import HomePage from './HomePage.presentational';
import { useDashboardData } from '@/hooks/features/useDashboardData'; // <-- Import the hook
import LoadingComponent from '@/components/organisms/LoadingComponent';
import {useState} from "react";
import useJourneys from "@/hooks/features/useJourneys";

const HomePageContainer = () => {
    const { state } = useAppContext();

    // --- All data logic is now encapsulated in our powerful hook ---
    const { dashboardData, isLoading, error, refresh } = useDashboardData();
    const [events] = useState<Event[]>([]);

    const {
        myJourney,
        reservation,
        inviteInfo,
    } = useJourneys();

    if (!state.user) {
        return <LoadingComponent />;
    }

    if (error) {
        // A simple error state, can be improved with a dedicated error component
        return (
            <div className="text-center py-20 text-destructive">
                <p>{error}</p>
                <button onClick={refresh} className="btn-primary mt-4">Try Again</button>
            </div>
        );
    }

    // Event handlers are defined in the parent
    const handleToggleTask = (taskId: string) => {
        console.log(taskId);
        // setTasks(currentTasks =>
        //     currentTasks.map(task =>
        //         task.id === taskId
        //             ? { ...task, status: task.status === 'DONE' ? 'IN_PROGRESS' : 'DONE' }
        //             : task
        //     )
        // );
        // Here you would also call an API to update the task status on the backend
        // apiClient.updateTaskStatus(taskId, newStatus);
    };

    const handleEventClick = (eventId: string) => {
        console.log(`Event with ID: ${eventId} was clicked. Opening details...`);
        // Logic to open an event detail modal would go here
    };


    return (
        <HomePage
            isLoading={isLoading || !dashboardData}
            userName={state.user.fullName?.[state.language as keyof I18nString] || ''}
            myDay={{
                tasks: dashboardData?.myDay.upcomingTasks || [],
                events: dashboardData?.myDay.upcomingEvents || [],
            }}
            actionItems={dashboardData?.actionItems || []}
            projectSummaries={dashboardData?.projectSummaries || []}
            notifications={dashboardData?.notifications || []}
            myRecentActivity={dashboardData?.myRecentActivity || []}
            events={events}
            onToggleTask={handleToggleTask}
            onEventClick={handleEventClick}
        />
    );
};

export default HomePageContainer;