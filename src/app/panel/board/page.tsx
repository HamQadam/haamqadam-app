/**
 * @file Task Board (Kanban) Page
 * @version 2.1.0
 * @description A full-featured, interactive Kanban board.
 * Now fetches real task data from the API based on the active context.
 */

"use client";

import { useEffect, useState } from 'react';
import {DragDropContext, Droppable, Draggable, DropResult} from '@hello-pangea/dnd';
import { useAppContext } from "@/context/AppContext";
import { Task } from '@/types'; // Assuming types are defined
import Icon from '@/components/atoms/Icon';
import UserAvatar from '@/components/atoms/UserAvatar'; // Using the atom component
import LoadingComponent from '@/components/organisms/LoadingComponent';
// import TaskModal from '@/components/organisms/TaskModal';

// --- Sub-components ---

const TaskCard = ({ task, index, onCardClick }: { task: Task; index: number; onCardClick: (task: Task) => void }) => {
    const { t, state: { language: currentLang } } = useAppContext();
    const priorityStyles = {
        HIGH: 'bg-destructive/10 border-l-destructive',
        MEDIUM: 'bg-warning/10 border-l-warning',
        LOW: 'bg-info/10 border-l-info',
    };

    return (
        <Draggable draggableId={task.id} index={index}>
            {(provided, snapshot) => (
                <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    onClick={() => onCardClick(task)}
                    className={`rounded-lg border bg-card p-4 shadow-sm transition-all duration-200 cursor-pointer border-l-4 ${priorityStyles[task.status]} ${snapshot.isDragging ? 'scale-105 shadow-2xl' : ''}`}
                >
                    <p className="font-bold text-foreground mb-3">{task.title[currentLang]}</p>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Icon name="Calendar" className="h-4 w-4" />
                            <span>{task.createdAt || t('board.noDueDate')}</span>
                        </div>
                        {task.assignee ? (
                            <UserAvatar user={task.assignee} size="sm" />
                        ) : (
                            <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center" title={t('board.unassigned')}>
                                <Icon name="UserX" className="h-4 w-4 text-muted-foreground" />
                            </div>
                        )}
                    </div>
                </div>
            )}
        </Draggable>
    );
};

type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'IN_REVIEW' | 'DONE';
const TaskColumn = ({ status, tasks, onCardClick }: { status: TaskStatus; tasks: Task[]; onCardClick: (task: Task) => void }) => {
    const { t } = useAppContext();
    return (
        <div className="flex flex-col rounded-lg border bg-muted/50">
            <h3 className="p-4 text-center font-bold uppercase text-muted-foreground border-b">
                {t(`board.status.${status}`)} ({tasks.length})
            </h3>
            <Droppable droppableId={status}>
                {(provided, snapshot) => (
                    <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={`flex-grow p-3 space-y-3 transition-colors duration-200 min-h-[60vh] ${snapshot.isDraggingOver ? 'bg-primary/5' : ''}`}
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

// --- Main Page Component ---

const TaskBoardPage = () => {
    const { t, apiClient, state } = useAppContext();
    const [columns, setColumns] = useState<Record<TaskStatus, Task[]>>({ TODO: [], IN_PROGRESS: [], IN_REVIEW: [], DONE: [] });
    const [isLoading, setIsLoading] = useState(true);
    // const [isModalOpen, setIsModalOpen] = useState(false);
    // const [selectedTask, setSelectedTask] = useState<Task | null>(null);

    const taskStatuses: TaskStatus[] = ['TODO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE'];

    useEffect(() => {
        const fetchTasks = async () => {
            if (!state.activeContext?.id) {
                // If there's no project/team context, don't fetch anything.
                setColumns({ TODO: [], IN_PROGRESS: [], IN_REVIEW: [], DONE: [] });
                setIsLoading(false);
                return;
            }
            try {
                setIsLoading(true);
                // --- FIXED: Replaced mock data with actual API call ---
                const fetchedTasks = (await apiClient.getTasksForContext({
                    contextType: state.activeContext.type,
                    contextId: state.activeContext.id,
                })).data as Task[];


                // Group tasks by status
                const groupedTasks = taskStatuses.reduce((acc, status) => {
                    acc[status] = fetchedTasks.filter(task => task.status === status)
                        .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
                    return acc;
                }, {} as Record<TaskStatus, Task[]>);

                setColumns(groupedTasks);
            } catch (error) {
                console.error("Failed to fetch tasks:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchTasks();
    }, [state.activeContext, apiClient]);

    const onDragEnd = async (result: DropResult) => {
        const { source, destination, draggableId } = result;
        if (!destination) return;



        const startColumnKey = source.droppableId as TaskStatus;
        const endColumnKey = destination.droppableId as TaskStatus;

        // --- Optimistic UI Update ---
        const startColumn = Array.from(columns[startColumnKey]);
        const endColumn = Array.from(columns[endColumnKey]);
        const task = startColumn.find(t => t.id === draggableId);
        const [movedTask] = startColumn.splice(source.index, 1);
        const newColumns = { ...columns, [startColumnKey]: startColumn };


        if (startColumnKey === endColumnKey) {
            startColumn.splice(destination.index, 0, movedTask);
        } else {
            const endColumn = Array.from(columns[endColumnKey]);
            endColumn.splice(destination.index, 0, movedTask);
            newColumns[endColumnKey] = endColumn;
        }

        setColumns(newColumns);

        if (!task) return;

        // --- API Call to Persist Change ---
        try {
            await apiClient.updateTask(draggableId, { status: endColumnKey });
        } catch (error) {
            console.error("Failed to update task status:", error);
            // Revert UI on failure
            setColumns(columns);
        }

        // Optimistic UI update
        if (source.droppableId === destination.droppableId) {
            // Reordering in the same column
            const newTasks = Array.from(startColumn);
            newTasks.splice(source.index, 1);
            newTasks.splice(destination.index, 0, task);
            setColumns({ ...columns, [source.droppableId]: newTasks });
        } else {
            // Moving to a different column
            const newStartTasks = Array.from(startColumn);
            newStartTasks.splice(source.index, 1);
            const newEndTasks = Array.from(endColumn);
            newEndTasks.splice(destination.index, 0, task);
            setColumns({
                ...columns,
                [source.droppableId]: newStartTasks,
                [destination.droppableId]: newEndTasks,
            });
        }

        // API call to persist the change
        // apiClient.put(`/tasks/${draggableId}`, { status: destination.droppableId, order: destination.index });
    };

    if (isLoading) return <LoadingComponent message={t('board.loading')} />;

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.board')}</h1>
                <button className="btn-special flex items-center gap-2">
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
                            onCardClick={() => { /* setSelectedTask(task); setIsModalOpen(true); */ }}
                        />
                    ))}
                </div>
            </DragDropContext>

            {/*
            <TaskModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                task={selectedTask}
                onSave={() => { // fetchTasks(); }}
            />
            */}
        </div>
    );
};

export default TaskBoardPage;