/**
 * @file src/components/theme/ThemePreviewCard.tsx
 * @version 2.0.0
 * @description A presentational component that displays a single theme option.
 * It is optimized for performance and accessibility, handling user interactions
 * like previewing and selecting a theme.
 */

"use client";

import React from 'react';
import { Theme } from "@/lib/themes";
import { useAppContext } from "@/context/AppContext";
import {useTranslator} from "@/lib/useTranslator";

// ============================================================================
// SECTION: Component Props Interface
// ============================================================================

interface ThemePreviewCardProps {
    /**
     * @description The theme data object to display.
     */
    theme: Theme;
    /**
     * @description A boolean indicating if this is the currently active theme.
     */
    isActive: boolean;
    /**
     * @description Callback function triggered when the card is clicked.
     */
    onSelect: (themeId: string) => void;
    /**
     * @description Callback triggered on mouse enter or focus to preview the theme.
     */
    onPreview: (themeId: string) => void;
    /**
     * @description Callback triggered on mouse leave or blur to clear the preview.
     */
    onClearPreview: () => void;
}

// ============================================================================
// SECTION: Main Component
// ============================================================================

/**
 * @description Renders a card for a single theme. Wrapped in React.memo to prevent
 * unnecessary re-renders, which is crucial for items in a list.
 * @param {ThemePreviewCardProps} props The component props.
 */
const ThemePreviewCard = React.memo(({
                                         theme,
                                         isActive,
                                         onSelect,
                                         onPreview,
                                         onClearPreview
                                     }: ThemePreviewCardProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)

    /**
     * @description Memoize the event handlers to ensure stable props for the button element,
     * although with React.memo on the component, this is less critical unless these
     * handlers were passed further down to other components. It's good practice.
     */
    const handleSelect = () => onSelect(theme.id);
    const handlePreview = () => onPreview(theme.id);

    return (
        <button
            type="button"
            onClick={handleSelect}
            onMouseEnter={handlePreview}
            onMouseLeave={onClearPreview}
            onFocus={handlePreview} // A11y: Allow preview on keyboard focus
            onBlur={onClearPreview}  // A11y: Clear preview when focus leaves
            aria-current={isActive}  // A11y: Informs screen readers this is the current item
            className={`
                p-4 border rounded-lg w-full min-h-[100px] text-start cursor-pointer transition-all duration-200
                focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-card
                ${isActive
                ? 'border-primary ring-2 ring-primary'
                : 'border-border hover:border-primary/50'
            }
            `}
        >
            <h3 className="font-bold text-foreground pointer-events-none">
                {t(theme.nameKey)}
            </h3>
            <p className="text-sm text-muted-foreground mt-1 pointer-events-none">
                {t(theme.descriptionKey)}
            </p>
        </button>
    );
});

// Set a display name for easier debugging with React DevTools
ThemePreviewCard.displayName = 'ThemePreviewCard';

export default ThemePreviewCard;