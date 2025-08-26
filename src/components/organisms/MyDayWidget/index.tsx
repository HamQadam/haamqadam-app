// components/organisms/Dashboard/MyDayWidget.tsx

import { useState } from 'react';
import { Task, Event } from '@/types';
import { useAppContext } from "@/context/AppContext";
import SectionCard from '@/components/organisms/SectionCard';
import UserAvatar from '@/components/atoms/UserAvatar';
import Icon from '@/components/atoms/Icon';

// Interactive Task Item sub-component
const TaskItem = ({ task }: { task: Task }) => {
    const { state: { language: currentLang } } = useAppContext();
    const [isCompleted, setIsCompleted] = useState(false);

    const handleToggle = () => {
        setIsCompleted(!isCompleted);
        // In a real app: apiClient.put(`/tasks/${task.id}/toggle`);
    };

    return (
        <div className="flex items-center p-3 bg-muted/50 rounded-lg transition-opacity duration-300" style={{ opacity: isCompleted ? 0.5 : 1 }}>
            <button onClick={handleToggle} className="text-muted-foreground hover:text-primary">
                <Icon name={isCompleted ? "CircleCheckBig" : "Circle"} className={isCompleted ? "text-success" : ""} />
            </button>
            <p className={`flex-1 mx-4 font-semibold ${isCompleted ? 'line-through text-muted-foreground' : ''}`}>
                {task.title[currentLang]}
            </p>
            {task.assignee && <UserAvatar user={task.assignee} size="sm" />}
        </div>
    );
};

export const MyDayWidget = ({ tasks, events }: { tasks: Task[], events: Event[] }) => {
    const { t, state: { language: currentLang } } = useAppContext();

    return (
        <SectionCard>
            <h2 className="text-2xl font-bold mb-4">{t('dashboard.myDay.title')}</h2>

            <h3 className="font-semibold text-muted-foreground mb-3">{t('dashboard.myDay.tasks')}</h3>
            <div className="space-y-3 mb-6">
                {tasks.map(task => <TaskItem key={task.id} task={task} />)}
            </div>

            <h3 className="font-semibold text-muted-foreground mb-3">{t('dashboard.myDay.events')}</h3>
            <div className="space-y-4">
                {events.map(event => (
                    <div key={event.id} className="flex items-center gap-4 group cursor-pointer">
                        <div className="w-16 text-center bg-primary/10 text-primary p-2 rounded-lg font-bold group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                            {event.startTime}
                        </div>
                        <div>
                            <p className="font-bold group-hover:text-primary transition-colors">{event.title[currentLang]}</p>
                            <p className="text-sm text-muted-foreground">{t('actions.viewDetails')}</p>
                        </div>
                    </div>
                ))}
            </div>
        </SectionCard>
    );
};