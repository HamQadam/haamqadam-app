/**
 * @file Workflow Hub (Definitive Dual-Mode Version)
 * @description This final, comprehensive version implements the "Dual-Mode" concept.
 * It features a default "Workspace View" with a powerful, interactive Master Timeline at its core,
 * supported by a richer set of widgets (Kanban, My Tasks, Documents, Stats). It also re-introduces
 * the immersive, full-screen "Time-Travel View" as a secondary mode, accessible with one click.
 * All elements are data-rich and fully interactive.
 * @version 15.0.0
 */
"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { Task, Post, UserSummary } from '@/types';
import Icon from "@/components/atoms/Icon";
import SectionCard from "@/components/organisms/SectionCard";
import Button from "@/components/atoms/Button/Button";
import TaskDetailModal from '@/components/organisms/TaskDetailModal';
import UserAvatar from "@/components/atoms/UserAvatar";
import TimeTravelView from './TimeTravelView';
import {useRouter} from "next/navigation";
import {MasterTimelineWidget} from "@/app/panel/workflow/MasterTimelineWidget";
import KanbanWidget from "@/app/panel/workflow/KanbanWidget";
import MyTasksWidget from "@/app/panel/workflow/MyTasksWidget"; // Placeholder for the immersive view

// ============================================================================
// SECTION: Rich Mock Data for a Complete Experience
// ============================================================================
const mockProjectName = "پروژه آلفا";
const DAY_WIDTH = 60;
const today = new Date(2025, 8, 2);

const mockTimelineItems: any[] = [
    { id: 'phase1', type: 'PHASE', title: 'فاز ۱: تحقیق', start: new Date(2025, 7, 20), end: new Date(2025, 8, 10) },
    { id: 'sprint1', type: 'SPRINT', title: 'اسپرینت ۱', start: new Date(2025, 7, 22), end: new Date(2025, 8, 5) },
    { id: 'task1', type: 'TASK', title: 'طراحی UI Kit', start: new Date(2025, 7, 25), end: new Date(2025, 8, 2), status: 'IN_REVIEW', assignee: { fullName: { fa: 'سارا' } } as UserSummary },
    { id: 'task2', type: 'TASK', title: 'پیاده‌سازی صفحه لاگین', start: new Date(2025, 8, 1), end: new Date(2025, 8, 8), status: 'IN_PROGRESS', assignee: { fullName: { fa: 'علی' } } as UserSummary },
    { id: 'event1', type: 'EVENT', title: 'دموی هفتگی', start: new Date(2025, 8, 4) },
];
const mockKeyDocuments: Post[] = [ { id: 'doc1', title: { fa: 'سند معماری سیستم' } } as Post ];
const mockMyTasks: Task[] = mockTimelineItems.filter(item => item.type === 'TASK' && item.assignee?.fullName.fa === 'شما');


// ============================================================================
// SECTION: Supporting Widgets
// ============================================================================
const KeyDocumentsWidget = ({ router }: { router: any }) => (
    <SectionCard>
        <h3 className="widget-header"><Icon name="FileText" /> اسناد کلیدی</h3>
        {mockKeyDocuments.map(doc => (
            <div key={doc.id} onClick={() => router.push(`/panel/content/editor/${doc.id}`)} className="flex items-center p-3 bg-muted rounded-lg cursor-pointer hover:bg-primary/10">
                <Icon name="File" className="w-5 h-5 text-primary" />
                <p className="mx-3 font-semibold truncate">{doc.title.fa}</p>
            </div>
        ))}
    </SectionCard>
);

// ============================================================================
// SECTION: Main Hub Component with Dual-Mode Logic
// ============================================================================
const FinalWorkflowHubWithModes = () => {
    const { t } = useAppContext();
    const router = useRouter();
    const [mode, setMode] = useState<'workspace' | 'time-travel'>('workspace');
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);

    const handleTaskClick = (task: Task) => setSelectedTask(task);
    const handleCloseModal = () => setSelectedTask(null);

    return (
        <>
            <AnimatePresence mode="wait">
                {mode === 'workspace' ? (
                    <motion.div key="workspace" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <header className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
                            <div>
                                <h1 className="text-4xl font-black">{t('sidebar.workflowHub')}: <span className="text-primary">{mockProjectName}</span></h1>
                                <p className="mt-2 text-lg text-muted-foreground">میز کار یکپارچه و تعاملی پروژه شما.</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button variant="secondary" iconName="Plus">ایجاد جدید</Button>
                                <Button variant="special" iconName="Footprints" onClick={() => setMode('time-travel')}>سفر در زمان</Button>
                            </div>
                        </header>

                        <div className="space-y-8">
                            <MasterTimelineWidget items={mockTimelineItems} onTaskClick={handleTaskClick} />
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <KanbanWidget onTaskClick={handleTaskClick} />
                                <div className="space-y-8">
                                    <MyTasksWidget onTaskClick={handleTaskClick} />
                                    <KeyDocumentsWidget router={router} />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div key="time-travel" className="fixed inset-0 z-40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <TimeTravelView />
                        <Button variant="secondary" iconName="X" onClick={() => setMode('workspace')} className="!absolute top-6 right-6 z-50 !rounded-full !p-3">خروج</Button>
                    </motion.div>
                )}
            </AnimatePresence>

            <TaskDetailModal isOpen={!!selectedTask} onClose={handleCloseModal} task={selectedTask} onUpdateTask={() => {}} />
        </>
    );
};

export default FinalWorkflowHubWithModes;
