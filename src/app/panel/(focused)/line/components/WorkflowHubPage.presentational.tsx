// src/app/panel/workflow/WorkflowHubPage.presentational.tsx (New Component)

/**
 * @file Workflow Hub Page - Presentational
 * @description Renders the layout for the "time-travel" experience.
 * @version 8.0.0
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import UniversalTimeline from "../../../(hubs)/workflow/components/UniversalTimeline";
import WorkflowWidgetsContainer from "../../../(hubs)/workflow/components/WorkflowWidgetsContainer";
import Icon from "@/components/atoms/Icon";
import { WorkLinePageProps } from '@/types/workLine';
import "./workflow.css";
import {useTranslator} from "@/lib/useTranslator";

const WorkLinePage = ({ selectedDate, onDateChange }: WorkLinePageProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);

    return (
        <div className="flex flex-col h-full">
            <header className="mb-6">
                <h1 className="text-4xl font-black flex items-center gap-3">
                    <Icon name="SquareChartGantt" />
                    <span>{t('sidebar.workflowHub')}</span>
                </h1>
                <p className="text-lg text-muted-foreground mt-1">{t('workflow.description')}</p>
            </header>

            <div className="workflow-hub-layout">
                {/* The timeline component reports date changes upwards */}
                <UniversalTimeline onDateChange={onDateChange} />

                {/* The content area receives the currently selected date */}
                <main className="workflow-content-area">
                    <WorkflowWidgetsContainer selectedDate={selectedDate} />
                </main>
            </div>
        </div>
    );
};

export default WorkLinePage;