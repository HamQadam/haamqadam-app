"use client";

import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import React from 'react';

type SectionCardProps = {
    children?: React.ReactNode;
    section?: {
        id: string;
        title: string;
        content: string;
    };
    className?: string;
};

const SectionCard = ({ children, section, className }: SectionCardProps) => {
    const { state, t } = useAppContext();

    // CHANGED: Correctly applied the 'section-card' class without string literals.
    return (
        <div className={`section-card group ${className || ''}`}>
            {state.user?.role === 'admin' && (
                <div className="absolute top-4 left-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button title={t('actions.move') as string}><Icon name="GripVertical" /></button>
                    <button title={t('actions.edit') as string}><Icon name="Pencil" /></button>
                    <button title={t('actions.delete') as string}><Icon name="Trash2" /></button>
                </div>
            )}

            {section ? (
                <>
                    <h2 className="text-3xl font-bold mb-4 text-card-foreground">{section.title}</h2>
                    {/* CHANGED: Replaced 'text-secondary' with 'text-muted-foreground' for better readability across themes. */}
                    <div
                        className="prose dark:prose-invert max-w-none text-lg leading-relaxed text-muted-foreground"
                        dangerouslySetInnerHTML={{ __html: section.content }}
                    />
                </>
            ) : (
                children
            )}
        </div>
    );
};

export default SectionCard;