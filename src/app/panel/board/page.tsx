/**
 * @file Task Board (Kanban) Page
 * @version 5.0.0
 * @description Fully interactive Kanban board with corrected drag & drop logic
 * and full modal integration for creating and updating tasks.
 */
"use client";

import { useEffect, useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { motion } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { Task, UserSummary } from '@/types';
import Icon from '@/components/atoms/Icon';
import UserAvatar from '@/components/atoms/UserAvatar';
import LoadingComponent from '@/components/organisms/LoadingComponent';
import TaskDetailModal from '@/components/organisms/TaskDetailModal';
import CreateTaskModal from '@/components/organisms/CreateTaskModal';

// ... (Mock Data remains the same)
type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'IN_REVIEW' | 'DONE';
const taskStatuses: TaskStatus[] = ['TODO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE'];


const TaskCard = ({ task, index, onCardClick }: { task: Task; index: number; onCardClick: (task: Task) => void }) => {
    const { t, state: { language: currentLang } } = useAppContext();
    const priorityStyles = {
        HIGH: 'border-l-destructive',
        MEDIUM: 'border-l-warning',
        LOW: 'border-l-info',
    };

    return (
        <Draggable draggableId={task.id} index={index}>
            {(provided, snapshot) => (
                <motion.div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    onClick={() => onCardClick(task)}
                    className={`task-card ${priorityStyles[task.priority]} ${snapshot.isDragging ? 'is-dragging' : ''}`}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                >
                    <p className="font-bold text-foreground mb-3">{task.title[currentLang]}</p>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Icon name="Calendar" className="h-4 w-4" />
                            <span>{new Date(task.createdAt).toLocaleDateString('fa-IR')}</span>
                        </div>
                        {task.assignee ? (
                            <UserAvatar user={task.assignee} size="sm" />
                        ) : (
                            <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center" title={t('board.unassigned')}>
                                <Icon name="UserX" className="h-4 w-4 text-muted-foreground" />
                            </div>
                        )}
                    </div>
                </motion.div>
            )}
        </Draggable>
    );
};

const TaskColumn = ({ status, tasks, onCardClick }: { status: TaskStatus; tasks: Task[]; onCardClick: (task: Task) => void }) => {
    const { t } = useAppContext();
    return (
        <div className="task-column">
            <h3 className="column-header">{t(`board.status.${status}`)} ({tasks.length})</h3>
            <Droppable droppableId={status}>
                {(provided, snapshot) => (
                    <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={`column-content ${snapshot.isDraggingOver ? 'is-dragging-over' : ''}`}
                    >
                        {tasks.map((task, index) => (
                            <TaskCard key={task.id} task={task} index={index} onCardClick={onCardClick} />
                        ))}
                        {provided.placeholder}
                    </div>
                )}
            </Droppable>
        </div>
    );
};


const TaskBoardPage = () => {
    const { t } = useAppContext();
    const [columns, setColumns] = useState<Record<TaskStatus, Task[]>>({ TODO: [], IN_PROGRESS: [], IN_REVIEW: [], DONE: [] });
    const [isLoading, setIsLoading] = useState(true);
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    useEffect(() => {
        // Mock data fetching
        const mockTasks: Task[] = [
            {
                id: 'task-1',
                title: {fa: 'طراحی UI Kit جدید'},
                status: 'TODO',
                priority: 'HIGH',
                assignee: {fullName: {fa: 'سارا رضایی'}} as any,
                createdAt: new Date().toISOString(),
                project: {
                    id: '',
                    name: undefined
                },
                updatedAt: ''
            },
            {
                id: 'task-2',
                title: {fa: 'پیاده‌سازی صفحه لاگین'},
                status: 'IN_PROGRESS',
                priority: 'HIGH',
                assignee: {fullName: {fa: 'علی محمدی'}} as any,
                createdAt: new Date().toISOString(),
                project: {
                    id: '',
                    name: undefined
                },
                updatedAt: ''
            },
            {
                id: 'task-3',
                title: {fa: 'نوشتن مستندات API'},
                status: 'IN_PROGRESS',
                priority: 'MEDIUM',
                assignee: null,
                createdAt: new Date().toISOString(),
                project: {
                    id: '',
                    name: undefined
                },
                updatedAt: ''
            },
            {
                id: 'task-4',
                title: {fa: 'بازبینی کدهای بخش پروفایل'},
                status: 'IN_REVIEW',
                priority: 'LOW',
                assignee: {fullName: {fa: 'سارا رضایی'}} as any,
                createdAt: new Date().toISOString(),
                project: {
                    id: '',
                    name: undefined
                },
                updatedAt: ''
            },
            {
                id: 'task-5',
                title: {fa: 'رفع باگ‌های گزارش شده'},
                status: 'DONE',
                priority: 'MEDIUM',
                assignee: {fullName: {fa: 'علی محمدی'}} as any,
                createdAt: new Date().toISOString(),
                project: {
                    id: '',
                    name: undefined
                },
                updatedAt: ''
            },
        ];

        const groupedTasks = taskStatuses.reduce((acc, status) => {
            acc[status] = mockTasks.filter(task => task.status === status);
            return acc;
        }, {} as Record<TaskStatus, Task[]>);
        setColumns(groupedTasks);
        setIsLoading(false);
    }, []);

    const handleUpdateTask = (updatedTask: Task) => {
        const newColumns = { ...columns };
        let oldStatus: TaskStatus | null = null;

        for (const status of taskStatuses) {
            if (newColumns[status].some(t => t.id === updatedTask.id)) {
                oldStatus = status;
                break;
            }
        }

        if (oldStatus) {
            if (oldStatus !== updatedTask.status) {
                newColumns[oldStatus] = newColumns[oldStatus].filter(t => t.id !== updatedTask.id);
                newColumns[updatedTask.status] = [updatedTask, ...newColumns[updatedTask.status].filter(t=>t.id !== updatedTask.id)];
            } else {
                newColumns[oldStatus] = newColumns[oldStatus].map(t => t.id === updatedTask.id ? updatedTask : t);
            }
            setColumns(newColumns);
        }
        setSelectedTask(updatedTask);
    };

    const handleCreateTask = (newTaskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'project'>) => {
        const newTask: Task = {
            ...newTaskData,
            id: `task-${Date.now()}`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            project: {id: '', name: {fa: '', en: '', ar: ''}}
        };

        const newColumns = { ...columns };
        newColumns.TODO.push(newTask);
        setColumns(newColumns);
    };

    const onDragEnd = (result: DropResult) => {
        const { source, destination } = result;
        if (!destination) return;

        const sourceColKey = source.droppableId as TaskStatus;
        const destColKey = destination.droppableId as TaskStatus;

        const sourceCol = [...columns[sourceColKey]];
        const destCol = (sourceColKey === destColKey) ? sourceCol : [...columns[destColKey]];

        const [movedTask] = sourceCol.splice(source.index, 1);

        if (sourceColKey !== destColKey) {
            movedTask.status = destColKey;
        }

        destCol.splice(destination.index, 0, movedTask);

        const newColumns = {
            ...columns,
            [sourceColKey]: sourceCol,
            [destColKey]: destCol,
        };

        setColumns(newColumns);
    };

    if (isLoading) return <LoadingComponent message={t('board.loading')} />;

    return (
        <>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.board')}</h1>
                <button onClick={() => setIsCreateModalOpen(true)} className="btn-special flex items-center gap-2">
                    <Icon name="Plus" className="w-5 h-5" />
                    {t('board.newTask')}
                </button>
            </div>

            <DragDropContext onDragEnd={onDragEnd}>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-start">
                    {taskStatuses.map(status => (
                        <TaskColumn
                            key={status}
                            status={status}
                            tasks={columns[status]}
                            onCardClick={(task) => setSelectedTask(task)}
                        />
                    ))}
                </div>
            </DragDropContext>

            <TaskDetailModal
                isOpen={!!selectedTask}
                onClose={() => setSelectedTask(null)}
                task={selectedTask}
                onUpdateTask={handleUpdateTask}
            />

            <CreateTaskModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onTaskCreate={handleCreateTask}
            />
        </>
    );
};

export default TaskBoardPage;