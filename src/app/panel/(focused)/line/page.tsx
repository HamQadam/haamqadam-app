// src/app/panel/workflow/page.tsx (The Final Container)

/**
 * @file Workflow Hub Page - Container
 * @description Manages the shared state (selectedDate) for the workflow hub.
 * @version 8.0.0
 */
"use client";

import { useState } from 'react';
import WorkLinePage from "./components/WorkflowHubPage.presentational";

const WorkLinePageContainer = () => {
    // The container now owns the state.
    // It initializes to the current date, removing the dependency on child mock data.
    const [selectedDate, setSelectedDate] = useState(new Date());

    const handleDateChange = (newDate: Date) => {
        setSelectedDate(newDate);
    };

    return (
        <WorkLinePage
            selectedDate={selectedDate}
            onDateChange={handleDateChange}
        />
    );
};

export default WorkLinePageContainer;