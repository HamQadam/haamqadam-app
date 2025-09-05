/**
 * @file Workflow Hub Page
 * @description The definitive "time-travel" experience. It combines a vertical
 * timeline navigator with a content area that displays tasks and achievements for
 * the selected time period. This fulfills the "Timelines Hub" vision.
 * @version 7.0.0
 */
"use client";

import { useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import UniversalTimeline, { mockTimelineData } from "@/components/organisms/UniversalTimeline";
import WorkflowWidgetsContainer from "@/components/organisms/WorkflowWidgetsContainer";
import Icon from "@/components/atoms/Icon";
import "./workflow.css"

const WorkflowHubPage = () => {
    const { t } = useAppContext();
    const [selectedDate, setSelectedDate] = useState(
        () => mockTimelineData.find(item => item.type === 'MONTH_CURRENT')?.date || new Date()
    );

    return (
        <div className="flex flex-col h-full">
            <header className="mb-6">
                <h1 className="text-4xl font-black flex items-center gap-3">
                    <Icon name="GanttChartSquare" />
                    <span>{t('sidebar.workflowHub')}</span>
                </h1>
                <p className="text-lg text-muted-foreground mt-1">{t('workflow.description')}</p>
            </header>

            <div className="workflow-hub-layout">
                <UniversalTimeline onDateChange={setSelectedDate} />
                <main className="workflow-content-area">
                    <WorkflowWidgetsContainer selectedDate={selectedDate} />
                </main>
            </div>
        </div>
    );
};

export default WorkflowHubPage;