// src/components/widgets/UniversalTimeline/TimelineLanes.tsx
import { TimelineItem as ItemType, ItemPositioning } from '@/types/timeline';
import { TimelineItem } from './TimelineItem';

const LANES_CONFIG = {
    PHASE: { order: 1, height: 'h-8', top: 'top-2' },
    SPRINT: { order: 2, height: 'h-8', top: 'top-12' },
    TASK: { order: 3, height: 'h-10', top: 'top-24' },
    EVENT: { order: 4, type: 'point', top: 'top-[140px]' },
    MILESTONE: { order: 4, type: 'point', top: 'top-[140px]' },
};

export const TimelineLanes = ({ items, positioning }: { items: ItemType[], positioning: ItemPositioning }) => {
    // Group items by their defined lane
    const lanes = items.reduce((acc, item) => {
        const laneKey = LANES_CONFIG[item.type]?.order || 99;
        if (!acc[laneKey]) acc[laneKey] = [];
        acc[laneKey].push(item);
        return acc;
    }, {} as Record<number, ItemType[]>);

    return (
        <div className="relative p-4">
            {Object.entries(lanes).map(([laneKey, laneItems]) => (
                <div key={laneKey} className="relative w-full">
                    {laneItems.map((item, index) => (
                        <TimelineItem
                            key={item.id}
                            item={item}
                            positioning={positioning}
                            config={LANES_CONFIG[item.type]}
                            // Add a small delay for staggered animation
                            animationDelay={index * 0.05}
                        />
                    ))}
                </div>
            ))}
        </div>
    );
};