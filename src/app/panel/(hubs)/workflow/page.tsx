// src/app/panel/workflow/page.tsx (The Final Container)

/**
 * @file Workflow Hub Page - Container
 * @description Manages state for the dual-mode workflow hub.
 * @version 15.0.0
 */
"use client";

import { useState } from "react";
import TaskDetailModal from '../../../../components/organisms/modals/TaskDetailModal';
import WorkflowHubPage from './components/WorkflowHubPage.presentational';
import {Task} from "@/types/tasks";
import {useAppContext} from "@/context/AppContext";
import {useWorkflow} from "@/hooks/features/useWorkflow";

const WorkflowHubContainer = () => {
    const {state: {activeContext}} = useAppContext();
    // --- STATE MANAGEMENT ---
    const [mode, setMode] = useState<'workspace' | 'time-travel'>('workspace');
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);

    const {timelines} = useWorkflow(activeContext);

    // --- EVENT HANDLERS ---
    const handleTaskClick = (task: Task) => setSelectedTask(task);
    const handleCloseModal = () => setSelectedTask(null);

    return (
        <>
            <WorkflowHubPage
                mode={mode}
                projectName={activeContext.id}
                timelineItems={timelines}
                onSwitchMode={setMode}
                onTaskClick={handleTaskClick}
            />

            <TaskDetailModal
                isOpen={!!selectedTask}
                onClose={handleCloseModal}
                task={selectedTask}
                onUpdateTask={() => {}}
            />
        </>
    );
};

export default WorkflowHubContainer;