// src/app/panel/workflow/page.tsx (The Final Container)

/**
 * @file Workflow Hub Page - Container
 * @description Manages state for the dual-mode workflow hub.
 * @version 15.0.0
 */
"use client";

import { useState } from "react";
import { UserSummary } from '@/types';
import { TimelineItem } from '@/types/workflow';
import TaskDetailModal from '../../../../components/organisms/modals/TaskDetailModal';
import WorkflowHubPage from './components/WorkflowHubPage.presentational';
import {Task} from "@/types/tasks";

// MOCK DATA
const MOCK_PROJECT_NAME = "پروژه آلفا";
const MOCK_TIMELINE_ITEMS: TimelineItem[] = [
    { id: 'phase1', type: 'PHASE', title: 'فاز ۱: تحقیق', start: new Date(2025, 7, 20), end: new Date(2025, 8, 10) },
    { id: 'sprint1', type: 'SPRINT', title: 'اسپرینت ۱', start: new Date(2025, 7, 22), end: new Date(2025, 8, 5) },
    { id: 'task1', type: 'TASK', title: 'طراحی UI Kit', start: new Date(2025, 7, 25), end: new Date(2025, 8, 2), status: 'IN_REVIEW', assignee: { fullName: { fa: 'سارا' } } as UserSummary },
    { id: 'task2', type: 'TASK', title: 'پیاده‌سازی صفحه لاگین', start: new Date(2025, 8, 1), end: new Date(2025, 8, 8), status: 'IN_PROGRESS', assignee: { fullName: { fa: 'علی' } } as UserSummary },
    { id: 'event1', type: 'EVENT', title: 'دموی هفتگی', start: new Date(2025, 8, 4) },
];

const WorkflowHubContainer = () => {
    // --- STATE MANAGEMENT ---
    const [mode, setMode] = useState<'workspace' | 'time-travel'>('workspace');
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);

    // --- EVENT HANDLERS ---
    const handleTaskClick = (task: Task) => setSelectedTask(task);
    const handleCloseModal = () => setSelectedTask(null);

    return (
        <>
            <WorkflowHubPage
                mode={mode}
                projectName={MOCK_PROJECT_NAME}
                timelineItems={MOCK_TIMELINE_ITEMS}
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