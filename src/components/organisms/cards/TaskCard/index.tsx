import {useAppContext} from "@/context/AppContext";
import {Draggable} from "@hello-pangea/dnd";
import Icon from "@/components/atoms/Icon";
import UserAvatar from "@/components/atoms/UserAvatar";
import {Task} from "@/types/tasks";
import {useTranslator} from "@/lib/useTranslator";

export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'IN_REVIEW' | 'DONE';
export const TASK_STATUSES: TaskStatus[] = ['TODO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE'];

const TaskCard = ({ task, index, onCardClick }: { task: Task; index: number; onCardClick: (task: Task) => void }) => {
    const { state: { language: currentLang } } = useAppContext();
    const t = useTranslator(currentLang)

    const priorityStyles = {
        HIGH: 'border-l-destructive',
        MEDIUM: 'border-l-warning',
        LOW: 'border-l-info',
    };

    return (
        <Draggable draggableId={task.id} index={index}>
            {(provided, snapshot) => (
                <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    onClick={() => onCardClick(task)}
                    className={`task-card ${priorityStyles[task.priority]} ${snapshot.isDragging ? 'is-dragging' : ''}`}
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
                </div>
            )}
        </Draggable>
    );
};

export default TaskCard;