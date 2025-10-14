// src/components/widgets/UniversalTimeline/TimelineGrid.tsx
import { memo } from 'react';
import { cn } from '@/lib/utils';

// Using memo to prevent re-renders when scrolling, as the grid itself doesn't change.
export const TimelineGrid = memo(({ totalDays, dayWidth, isRTL }: { totalDays: number; dayWidth: number; isRTL: boolean }) => {
    return (
        <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${totalDays}, ${dayWidth}px)` }}>
            {[...Array([])].map((_, i) => (
                <div
                    key={i}
                    className={cn(
                        'h-full border-border/20',
                        isRTL ? 'border-l' : 'border-r'
                    )}
                />
            ))}
        </div>
    );
});

TimelineGrid.displayName = 'TimelineGrid';