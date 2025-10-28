// src/components/organisms/LeftSidebarFilters/index.tsx (Refactored)

/**
 * @file LeftSidebarFilters
 * @description Renders filtering controls for the collaboration feed. It's a pure
 * component that receives the active filter and an event handler from its parent.
 * @version 2.0.0
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import SectionCard from "../../../../../../components/organisms/cards/SectionCard";
import Icon from "@/components/atoms/Icon";
import { IconName } from "@/components/atoms/Icon";
import { FeedFilter } from '@/types/collaboration';
import {useTranslator} from "@/lib/useTranslator";

interface LeftSidebarFiltersProps {
    activeFilter: FeedFilter;
    onFilterChange: (filter: FeedFilter) => void;
}

const FILTERS: { id: FeedFilter, icon: IconName }[] = [
    { id: 'all', icon: 'Globe' },
    { id: 'myTeam', icon: 'Users' },
    { id: 'mentions', icon: 'AtSign' },
    { id: 'posts', icon: 'FileText' },
];

const LeftSidebarFilters = ({ activeFilter, onFilterChange }: LeftSidebarFiltersProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)

    return (
        <aside className="hidden lg:block">
            <div className="sticky top-24">
                <SectionCard>
                    <h3 className="text-xl font-bold mb-4 px-3">{t('collaboration.filters.title')}</h3>
                    <nav className="space-y-1">
                        {FILTERS.map(filter => (
                            <button
                                key={filter.id}
                                onClick={() => onFilterChange(filter.id)}
                                className={`w-full flex items-center gap-3 p-3 rounded-lg text-start transition-colors ${activeFilter === filter.id ? 'bg-primary/10 text-primary font-bold' : 'hover:bg-muted'}`}
                            >
                                <Icon name={filter.icon} className="w-5 h-5" />
                                <span>{t(`collaboration.filters.${filter.id}`)}</span>
                            </button>
                        ))}
                    </nav>
                </SectionCard>
            </div>
        </aside>
    );
};

export default LeftSidebarFilters;