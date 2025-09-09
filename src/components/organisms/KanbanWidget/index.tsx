import SectionCard from "@/components/organisms/SectionCard";
import {UserSummary} from "@/types";
import Icon from "@/components/atoms/Icon";
import {motion} from "framer-motion";
import UserAvatar from "@/components/atoms/UserAvatar";
import {Task} from "@/types/tasks";

const mockTimelineItems: any[] = [
    { id: 'phase1', type: 'PHASE', title: 'فاز ۱: تحقیق', start: new Date(2025, 7, 20), end: new Date(2025, 8, 10) },
    { id: 'sprint1', type: 'SPRINT', title: 'اسپرینت ۱', start: new Date(2025, 7, 22), end: new Date(2025, 8, 5) },
    { id: 'task1', type: 'TASK', title: 'طراحی UI Kit', start: new Date(2025, 7, 25), end: new Date(2025, 8, 2), status: 'IN_REVIEW', assignee: { fullName: { fa: 'سارا' } } as UserSummary },
    { id: 'task2', type: 'TASK', title: 'پیاده‌سازی صفحه لاگین', start: new Date(2025, 8, 1), end: new Date(2025, 8, 8), status: 'IN_PROGRESS', assignee: { fullName: { fa: 'علی' } } as UserSummary },
    { id: 'event1', type: 'EVENT', title: 'دموی هفتگی', start: new Date(2025, 8, 4) },
];

/**
 * @file Kanban Widget (Completed Version)
 * @description Displays team tasks in a classic, three-column Kanban board.
 * Each task card is interactive, showing key information and opening a detail modal on click.
 */
const KanbanWidget = ({ onTaskClick }: { onTaskClick: (task: Task) => void }) => {
    // We use the same mock data source to ensure consistency across the hub
    const mockKanbanTasks: Task[] = mockTimelineItems.filter(item => item.type === 'TASK');

    return (
        <SectionCard>
            <h3 className="widget-header"><Icon name="SquareKanban" /> بورد تسک‌های تیم</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                {/* We map over the statuses to create the columns dynamically */}
                {(['TODO', 'IN_PROGRESS', 'IN_REVIEW'] as const).map(status => (
                    <div key={status} className="bg-muted p-3 rounded-lg min-h-[200px]">
                        <h4 className="font-bold text-sm text-center mb-3 uppercase">{status}</h4>
                        <div className="space-y-3">
                            {mockKanbanTasks.filter(t => t.status === status).map(task => (
                                <motion.div
                                    key={(task as any).id}
                                    onClick={() => onTaskClick(task)}
                                    className="bg-card p-3 rounded-lg shadow-sm cursor-pointer hover:bg-primary/10 transition-colors"
                                    whileHover={{ scale: 1.03 }}
                                >
                                    <p className="font-semibold text-sm leading-relaxed">{(task as any).title}</p>
                                    <div className="flex justify-end mt-3">
                                        <UserAvatar user={(task as any).assignee} size="sm" className="!w-6 !h-6" />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </SectionCard>
    );
};

export default KanbanWidget;