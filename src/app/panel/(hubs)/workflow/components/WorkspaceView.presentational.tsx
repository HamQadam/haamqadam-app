// src/app/panel/workflow/WorkspaceView.presentational.tsx (New Component)

/**
 * @file Workspace View for Workflow Hub
 * @description Renders the default dashboard-like view with all the widgets.
 * @version 1.0.0
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import { Task } from '@/types/tasks';
import { TimelineItem } from '@/types/workflow';
import KeyDocumentsWidget from "../../../../../components/organisms/widgets/KeyDocumentsWidget";
import KanbanWidget from "../../../../../components/organisms/widgets/KanbanWidget";
import MyTasksWidget from "../../../../../components/organisms/widgets/MyTasksWidget";
import {useTranslator} from "@/lib/useTranslator";
import {MasterTimelineWidget} from "../../../../../components/organisms/widgets/MasterTimelineWidget";
import Button from "@/components/atoms/Button";

interface WorkspaceViewProps {
    projectName: string;
    timelineItems: TimelineItem[];
    onSwitchMode: () => void;
    onTaskClick: (task: Task) => void;
}

const WorkspaceView = ({ projectName, timelineItems, onSwitchMode, onTaskClick }: WorkspaceViewProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);

    return (
        <div>
            <header className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
                <div>
                    <h1 className="text-4xl font-black">
                        {t('sidebar.workflowHub')}: <span className="text-primary">{projectName}</span>
                    </h1>
                    <p className="mt-2 text-lg text-muted-foreground">{t('workflow.workspace.description')}</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="secondary" iconName="Plus">{t('workflow.workspace.newItem')}</Button>
                    <Button variant="special" iconName="Footprints" onClick={onSwitchMode}>
                        {t('workflow.workspace.timeTravelButton')}
                    </Button>
                </div>
            </header>

            <div className="space-y-8">
                <MasterTimelineWidget initialData={{items: timelineItems as any, timelines: []}} onTaskClick={onTaskClick} />
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <KanbanWidget onTaskClick={onTaskClick} />
                    <div className="space-y-8">
                        <MyTasksWidget onTaskClick={onTaskClick} />
                        <KeyDocumentsWidget router={undefined} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WorkspaceView;