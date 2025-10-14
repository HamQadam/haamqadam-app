// src/components/widgets/UniversalTimeline/TimelineItem.tsx
import { motion } from 'framer-motion';
import Icon from '@/components/atoms/Icon';
import UserAvatar from '@/components/atoms/UserAvatar';
import { cn } from '@/lib/utils'; // A utility for combining class names (clsx + tailwind-merge)

const ITEM_STYLES = {
    PHASE: { icon: 'Milestone', color: 'bg-blue-500/20' },
    SPRINT: { icon: 'Rocket', color: 'bg-indigo-500/20' },
    TASK: { icon: 'CheckSquare', color: 'bg-card border-2 border-border' },
    EVENT: { icon: 'CalendarDays', color: 'border-special text-special' },
    MILESTONE: { icon: 'Trophy', color: 'border-amber-400 text-amber-400' },
    ROUTINE: { icon: 'Repeat', color: 'border-green-500 text-green-500' },
};

export const TimelineItem = ({ item, positioning, config, animationDelay }) => {
    const styleConfig = ITEM_STYLES[item.type] || {};

    const style = {
        [positioning.isRTL ? 'right' : 'left']: `${positioning.getPosition(item.start)}px`,
        width: item.end ? `${positioning.getWidth(item.start, item.end)}px` : undefined,
    };

    // Render a "bar" for items with a duration
    if (item.end) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: animationDelay }}
                title={item.title}
                className={cn(
                    'absolute flex items-center px-3 rounded-md text-xs font-bold truncate cursor-pointer',
                    config.height,
                    config.top,
                    styleConfig.color
                )}
                style={style}
                onClick={() => console.log(`Maps to ${item.id}`)}
            >
                {item.type === 'TASK' && item.assignee && <UserAvatar user={item.assignee} size="sm" className="mr-2" />}
                {item.title}
            </motion.div>
        );
    }

    // Render a "point" for items without a duration (Events, Milestones)
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: animationDelay }}
            title={item.title}
            className={cn('absolute flex flex-col items-center group cursor-pointer', config.top)}
            style={style}
            onClick={() => console.log(`Maps to ${item.id}`)}
        >
            <div className="w-px h-6 bg-border"></div>
            <Icon name={styleConfig.icon} className={cn('w-6 h-6 p-1 bg-card border-2 rounded-full', styleConfig.color)} />
            <span className="absolute -top-8 text-xs bg-popover text-popover-foreground p-1 px-2 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-30">
                {item.title}
            </span>
        </motion.div>
    );
};