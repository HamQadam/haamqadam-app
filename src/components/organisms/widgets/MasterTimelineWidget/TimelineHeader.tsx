// src/components/widgets/UniversalTimeline/TimelineHeader.tsx
import { useTranslator } from '@/lib/useTranslator';
import { useAppContext } from '@/context/AppContext';
import Button from '@/components/atoms/Button';
import Icon from '@/components/atoms/Icon';
// You would use a custom Dropdown component, possibly built with HeadlessUI
import { FilterDropdown } from './FilterDropdown';

export const TimelineHeader = ({ timelines, filters, setFilters, onAddClick, scrollRef, positioning }) => {
    const { state: { language } } = useAppContext();
    const t = useTranslator(language);

    const handleGoToToday = () => {
        if (scrollRef.current) {
            const todayPosition = positioning.getPosition(new Date());
            scrollRef.current.scrollTo({
                [positioning.isRTL ? 'right' : 'left']: todayPosition - (scrollRef.current.offsetWidth / 2),
                behavior: 'smooth',
            });
        }
    };

    return (
        <div className="flex justify-between items-center p-4 border-b border-border-muted">
            <h3 className="text-lg font-bold flex items-center gap-2">
                <Icon name="SquareChartGantt" />
                {t('timeline.title')}
            </h3>
            <div className="flex items-center gap-2">
                {/* Timeline Source Filter */}
                <FilterDropdown
                    label={t('timeline.filter.source')}
                    options={[
                        { id: 'all', name: t('timeline.filter.allTimelines') },
                        ...timelines
                    ]}
                    selected={filters.source}
                    onChange={(id) => setFilters(f => ({ ...f, source: id }))}
                />

                {/* Item Type Filter would be another dropdown here */}

                <Button variant="secondary" onClick={handleGoToToday}>
                    <Icon name="Calendar" />
                    {t('timeline.goToToday')}
                </Button>
                <Button variant="primary" onClick={onAddClick}>
                    <Icon name="Plus" />
                    {t('timeline.addItem')}
                </Button>
            </div>
        </div>
    );
};