import {Timeline as HamQadamTimeline, TimelineEntry, UserSummary} from "@/types";
import {useAppContext} from "@/context/AppContext";
import UserAvatar from "@/components/atoms/UserAvatar";
import Icon from "@/components/atoms/Icon";
import {motion} from "framer-motion";

const getPositionAndWidth = (start: string, end: string, month: number) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const daysInMonth = 30; // Simplified for mock

    const startDay = startDate.getMonth() === month ? startDate.getDate() : 1;
    const endDay = endDate.getMonth() === month ? endDate.getDate() : daysInMonth;

    const left = ((startDay - 1) / daysInMonth) * 100;
    const width = ((endDay - startDay) / daysInMonth) * 100;

    return { left: `${left}%`, width: `${width}%` };
};

const Timeline = ({ timeline, entries }: { timeline: HamQadamTimeline & { members: UserSummary[] }, entries: (TimelineEntry & { color: string })[]}) => {
    const { state: { language: currentLang } } = useAppContext();
    const currentMonth = 8; // August (for mock data)

    return (
        <div className="timeline-lane">
            <header className="flex items-center justify-between mb-2">
                <h4 className="text-lg font-bold text-foreground">{timeline.title[currentLang]}</h4>
                <div className="flex items-center -space-x-2 rtl:space-x-reverse">
                    {timeline.members?.map(m => <UserAvatar key={m.id} user={m} size="sm" />)}
                    <button className="w-8 h-8 rounded-full bg-muted border-2 border-card flex items-center justify-center hover:bg-primary/20 transition-colors" title="دعوت اعضا">
                        <Icon name="Plus" className="w-4 h-4" />
                    </button>
                </div>
            </header>
            <div className="relative h-12 w-full bg-background rounded-md">
                {entries.map(entry => {
                    const { left, width } = getPositionAndWidth(entry.startTime, entry.endTime, currentMonth - 1);
                    return (
                        <motion.div
                            key={entry.id}
                            title={entry.title[currentLang] || ''}
                            className={`timeline-entry ${entry.entryEntityType.toLowerCase() === 'phase' ? 'h-12 rounded-md' : ''} ${entry.color}`}
                            style={{ left, width }}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            <span className="truncate">{entry.title[currentLang]}</span>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
};

export default Timeline;