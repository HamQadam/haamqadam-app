/**
 * @file Section Card Organism
 * @description A standardized, theme-aware container for dashboard widgets and content sections.
 * @version 2.1.0 (Patched to accept all standard div props, including onClick)
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import React from 'react';

// Extend the props to include all standard HTML attributes for a div element.
// This allows us to pass props like onClick, onMouseEnter, etc.
type SectionCardProps = React.HTMLAttributes<HTMLDivElement> & {
    children?: React.ReactNode;
    className?: string;
    // Admin controls can be passed in as a React node for better composition
    adminControls?: React.ReactNode;
};

const SectionCard = ({ children, className, adminControls, ...props }: SectionCardProps) => {
    const { state } = useAppContext();

    return (
        // The "...props" here is the fix. It applies any extra props (like onClick)
        // passed to the SectionCard directly to this div element.
        <div className={`section-card group ${className || ''}`} {...props}>
            {state.user?.role === 'admin' && adminControls && (
                <div className="absolute top-4 left-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {adminControls}
                </div>
            )}
            {children}
        </div>
    );
};

export default SectionCard;