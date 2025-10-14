// src/app/panel/board/TaskBoardPage.presentational.tsx

/**
 * @file Task Board (Kanban) Page - Presentational Component
 * @description Renders the interactive Kanban board UI. This component is "dumb"
 * and receives all its data and handlers via props. It has no internal state or business logic.
 * @version 7.0.0
 */
"use client";

import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import Button from '@/components/atoms/Button';
import TaskCard, { TASK_STATUSES } from "../../../../../components/organisms/cards/TaskCard";
import LoadingComponent from '../../../../../components/organisms/share/LoadingComponent';
import { TaskBoardPageProps } from '@/types/tasks';
import {useTranslator} from "@/lib/useTranslator";

const TaskBoardPage = ({ columns, isLoading, onDragEnd, onTaskClick, onNewTaskClick }: TaskBoardPageProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);

    if (isLoading) {
        return <LoadingComponent message={t('board.loading')} />;
    }

    return (
        <>
            {/* Page Header */}
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-black">{t('sidebar.board')}</h1>
                <Button variant="special" iconName="Plus" onClick={onNewTaskClick}>
                    {t('board.newTask')}
                </Button>
            </div>

            {/* Kanban Board */}
            <DragDropContext onDragEnd={onDragEnd}>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-start">
                    {TASK_STATUSES.map(status => (
                        <div key={status} className="bg-card/50 rounded-lg p-4">
                            <h3 className="text-lg font-bold p-2 mb-4 sticky top-0 bg-card/50 z-10">
                                {t(`board.status.${status}`)}
                                <span className="text-sm font-normal text-muted-foreground ml-2">({columns[status].length})</span>
                            </h3>
                            <Droppable droppableId={status}>
                                {(provided, snapshot) => (
                                    <div
                                        ref={provided.innerRef}
                                        {...provided.droppableProps}
                                        className={`min-h-[400px] rounded-md transition-colors duration-200 ${snapshot.isDraggingOver ? 'bg-primary/10' : ''}`}
                                    >
                                        <AnimatePresence>
                                            {columns[status].map((task, index) => (
                                                <motion.div
                                                    key={task.id}
                                                    layout
                                                    initial={{ opacity: 0, y: -20 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, transition: { duration: 0.1 } }}
                                                >
                                                    <TaskCard task={task} index={index} onCardClick={onTaskClick} />
                                                </motion.div>
                                            ))}
                                        </AnimatePresence>
                                        {provided.placeholder}
                                    </div>
                                )}
                            </Droppable>
                        </div>
                    ))}
                </div>
            </DragDropContext>
        </>
    );
};

export default TaskBoardPage;