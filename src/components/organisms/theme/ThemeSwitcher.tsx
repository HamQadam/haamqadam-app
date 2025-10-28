/**
 * @file src/components/theme/ThemeSwitcher.tsx
 * @version 2.0.0
 * @description A component that allows users to switch between themes.
 * It offers two variants: a default stacked layout and a compact horizontal layout.
 * It also provides a button to open a more detailed theme customization modal.
 */

"use client";

import {useState, useCallback, Fragment, Dispatch} from 'react';
import { useAppContext } from "@/context/AppContext";
import Icon from "../../atoms/Icon";
import ThemeCustomizerModal from './ThemeCustomizerModal';
import {useTranslator} from "@/lib/useTranslator";

// ============================================================================
// SECTION: Component Props Interface
// ============================================================================

interface ThemeSwitcherProps {
    /**
     * @description Determines the layout of the switcher.
     * 'default': A stacked layout suitable for sidebars or menus.
     * 'compact': A horizontal layout suitable for headers or toolbars.
     * @default 'default'
     */
    variant?: 'default' | 'compact';

    onModalChange?: Dispatch<React.SetStateAction<boolean>>;
}

// ============================================================================
// SECTION: Main Component
// ============================================================================

/**
 * @description Renders theme switching controls based on the selected variant.
 * @param {ThemeSwitcherProps} props - The component props.
 */
const ThemeSwitcher = ({ variant = 'default', onModalChange }: ThemeSwitcherProps) => {
    // --- Hooks: State and Context ---
    const { state, setTheme } = useAppContext();
    const t = useTranslator(state.language)
    const [isModalOpen, setIsModalOpen] = useState(false);

    // --- Memoized Event Handlers ---

    const openModal = useCallback(() => {
        setIsModalOpen(true);
        onModalChange?.(true);
    }, [onModalChange]);
    const closeModal = useCallback(() => {
        setIsModalOpen(false);
        onModalChange?.(false);
    }, [onModalChange]);

    // Explicitly type the theme argument for better type safety with the context function.
    const handleSetTheme = useCallback((theme: 'ham-qadam-light' | 'ham-qadam-dark') => {
        setTheme(theme);
    }, [setTheme]);

    // --- Render Logic ---

    // Common props for the quick-switch buttons to reduce repetition.
    const lightButtonProps = {
        onClick: () => handleSetTheme('ham-qadam-light'),
        'aria-label': t('theme.lightMode'),
        'aria-pressed': state.theme === 'ham-qadam-light',
        className: `flex items-center justify-center p-2 rounded-md transition-colors ${
            state.theme === 'ham-qadam-light' ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-secondary'
        }`
    };

    const darkButtonProps = {
        onClick: () => handleSetTheme('ham-qadam-dark'),
        'aria-label': t('theme.darkMode'),
        'aria-pressed': state.theme === 'ham-qadam-dark',
        className: `flex items-center justify-center p-2 rounded-md transition-colors ${
            state.theme === 'ham-qadam-dark' ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-secondary'
        }`
    };

    const customizeButtonProps = {
        onClick: openModal,
        'aria-label': t('theme.customize'),
    };

    return (
        <Fragment>
            {/* The Fragment wrapper is used to return the UI and the modal sibling */}

            {variant === 'compact' ? (
                // --- Compact Variant (for headers/toolbars) ---
                <div className="flex items-center space-x-1 gap-2">
                    <button {...lightButtonProps}>
                        <Icon name="Sun" className="w-5 h-5" />
                    </button>
                    <button {...darkButtonProps}>
                        <Icon name="Moon" className="w-5 h-5" />
                    </button>
                    <button {...customizeButtonProps} className="flex items-center justify-center rounded-md transition-colors bg-muted hover:bg-secondary">
                        <Icon name="Palette" className="w-5 h-5 m-2" />
                    </button>
                </div>
            ) : (
                // --- Default Variant (for menus/sidebars) ---
                <div className="flex flex-col items-center w-full p-2 pt-0 space-y-2">
                    <button {...customizeButtonProps} className="flex items-center justify-start w-full menu-item">
                        <Icon name="Palette" className="w-4 h-4 me-2" />
                        <span>{t('theme.customize')}</span>
                    </button>
                    <div className="grid grid-cols-2 gap-2 w-full">
                        <button {...lightButtonProps}>
                            <Icon name="Sun" className="w-5 h-5" />
                        </button>
                        <button {...darkButtonProps}>
                            <Icon name="Moon" className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            )}

            {/* The modal is rendered outside the variant logic, but its state is controlled from within. */}
            <ThemeCustomizerModal isOpen={isModalOpen} onClose={closeModal} />
        </Fragment>
    );
};

export default ThemeSwitcher;