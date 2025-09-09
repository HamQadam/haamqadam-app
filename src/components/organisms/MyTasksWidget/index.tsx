import {UserSummary} from "@/types";
import Icon from "@/components/atoms/Icon";
import SectionCard from "@/components/organisms/SectionCard";
import {motion} from 'framer-motion'
import {Task} from "@/types/tasks";


const mockTimelineItems: any[] = [
    { id: 'phase1', type: 'PHASE', title: 'فاز ۱: تحقیق', start: new Date(2025, 7, 20), end: new Date(2025, 8, 10) },
    { id: 'sprint1', type: 'SPRINT', title: 'اسپرینت ۱', start: new Date(2025, 7, 22), end: new Date(2025, 8, 5) },
    { id: 'task1', type: 'TASK', title: 'طراحی UI Kit', start: new Date(2025, 7, 25), end: new Date(2025, 8, 2), status: 'IN_REVIEW', assignee: { fullName: { fa: 'سارا' } } as UserSummary },
    { id: 'task2', type: 'TASK', title: 'پیاده‌سازی صفحه لاگین', start: new Date(2025, 8, 1), end: new Date(2025, 8, 8), status: 'IN_PROGRESS', assignee: { fullName: { fa: 'علی' } } as UserSummary },
    { id: 'event1', type: 'EVENT', title: 'دموی هفتگی', start: new Date(2025, 8, 4) },
];

/**
 * @file My Tasks Widget (Completed Version)
 * @description Provides a personalized and focused list of tasks assigned directly to the
 * current user. Each item is interactive and includes priority indicators.
 */
const MyTasksWidget = ({ onTaskClick }: { onTaskClick: (task: Task) => void }) => {
    // Filter tasks assigned to the current user
    const mockMyTasks: Task[] = mockTimelineItems.filter(item => item.type === 'TASK' && item.assignee?.fullName.fa === 'شما');

    return (
        <SectionCard>
            <h3 className="widget-header"><Icon name="ListChecks" /> وظایف من</h3>
            <div className="space-y-3">
                {mockMyTasks.length > 0 ? (
                    mockMyTasks.map(task => (
                        <motion.div
                            key={(task as any).id}
                            onClick={() => onTaskClick(task)}
                            className="flex items-center p-3 bg-muted rounded-lg cursor-pointer hover:bg-primary/10 transition-colors"
                            whileHover={{ x: 5 }} // Adds a subtle hover effect
                        >
                            <Icon name="Circle" className="w-5 h-5 text-muted-foreground" />
                            <p className="flex-1 mx-3 font-semibold text-foreground">{(task as any).title}</p>
                            <div title={`Priority: ${task.priority || 'Normal'}`} className={`w-3 h-3 rounded-full ${task.priority === 'HIGH' ? 'bg-destructive' : 'bg-warning'}`}></div>
                        </motion.div>
                    ))
                ) : (
                    <div className="text-center py-8 text-muted-foreground">
                        <Icon name="PartyPopper" className="w-8 h-8 mx-auto" />
                        <p className="mt-2 text-sm font-semibold">هیچ وظیفه‌ای به شما محول نشده است!</p>
                    </div>
                )}
            </div>
        </SectionCard>
    );
};

export default MyTasksWidget;