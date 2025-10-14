// src/components/organisms/StatCard/index.tsx (Refactored)

/**
 * @file StatCard Component
 * @description A comprehensive, theme-aware card for displaying key statistics
 * with multiple layout options.
 * @version 2.0.0
 */
"use client";

import Icon, { IconName } from '@/components/atoms/Icon';
import SectionCard from '@/components/organisms/cards/SectionCard';

export type StatCardVariant = 'success' | 'info' | 'warning' | 'special' | 'primary';

interface StatCardProps {
    title: string;
    value: string;
    icon: IconName;
    variant?: StatCardVariant;
    /** Defines the visual arrangement of the card's content. */
    layout?: 'default' | 'compact';
    className?: string;
}

const StatCard = ({ title, value, icon, variant = 'info', layout = 'default', className }: StatCardProps) => {
    const variantClasses = {
        success: 'bg-success/10 text-success',
        info: 'bg-info/10 text-info',
        warning: 'bg-warning/10 text-warning',
        special: 'bg-special/10 text-special',
        primary: 'bg-primary/10 text-primary',
    };

    // --- Compact Layout (Icon on top, centered) ---
    if (layout === 'compact') {
        return (
            <SectionCard className={`!p-6 ${className}`}>
                <div className="flex items-center justify-between text-muted-foreground">
                    <span className="font-semibold">{title}</span>
                    <Icon name={icon} className={`w-6 h-6 ${variantClasses[variant].split(' ')[1]}`} />
                </div>
                <p className="text-4xl font-bold text-foreground mt-2">{value}</p>
            </SectionCard>
        );
    }

    // --- Default Layout (Icon on the side) ---
    return (
        <div className={`flex items-center gap-4 rounded-lg border bg-card p-6 ${className}`}>
            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${variantClasses[variant]}`}>
                <Icon name={icon} className="h-6 w-6" />
            </div>
            <div>
                <p className="font-semibold text-muted-foreground">{title}</p>
                <p className="text-3xl font-bold text-foreground">{value}</p>
            </div>
        </div>
    );
};

export default StatCard;