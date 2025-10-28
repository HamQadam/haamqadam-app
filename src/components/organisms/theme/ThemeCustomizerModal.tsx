/**
 * @file src/components/theme/ThemeCustomizerModal.tsx
 * @version 2.0.0
 * @description A modal component that allows users to browse, search, preview,
 * and select an application theme from a predefined list. It uses Headless UI
 * for accessibility and smooth transitions.
 */

"use client";

import { useState, useMemo, useEffect, Fragment, useRef, useCallback } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { themes } from "@/lib/themes";
import { useAppContext } from "@/context/AppContext";
import ThemePreviewCard from './ThemePreviewCard';
import Icon from '@/components/atoms/Icon';
import {useTranslator} from "@/lib/useTranslator";
import {useRouter} from "next/navigation";

// ============================================================================
// SECTION: Constants
// ============================================================================

/**
 * @description The vertical offset (in pixels) to apply when scrolling to the active theme.
 * A negative value provides some padding from the top of the scroll container.
 */
const SCROLL_OFFSET = -100;

/**
 * @description The delay (in milliseconds) before executing the scroll. This ensures
 * the DOM has fully rendered and the element's position is calculated correctly.
 */
const SCROLL_TIMEOUT_MS = 100;

// ============================================================================
// SECTION: Component Props Interface
// ============================================================================

interface ThemeCustomizerModalProps {
    /**
     * @description Controls whether the modal is open or closed.
     */
    isOpen: boolean;
    /**
     * @description A callback function to be invoked when the modal is requested to close.
     */
    onClose: () => void;
}

// ============================================================================
// SECTION: Main Component
// ============================================================================

/**
 * @description The primary component for theme customization.
 * @param {ThemeCustomizerModalProps} props - The component props.
 */
const ThemeCustomizerModal = ({ isOpen, onClose }: ThemeCustomizerModalProps) => {
    // --- Hooks: State, Context, and Refs ---
    const { state, setTheme } = useAppContext();
    const t = useTranslator(state.language)
    const [searchQuery, setSearchQuery] = useState('');
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const activeItemRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    // --- Memoized Data ---

    /**
     * @description Memoized list of themes, filtered by the user's search query.
     * This prevents re-filtering on every render unless the query or language changes.
     */
    const filteredThemes = useMemo(() => {
        if (!searchQuery) return themes;
        const lowercasedQuery = searchQuery.toLowerCase();
        return themes.filter(theme =>
            t(theme.nameKey).toLowerCase().includes(lowercasedQuery) ||
            t(theme.descriptionKey).toLowerCase().includes(lowercasedQuery)
        );
    }, [searchQuery, t]);

    // --- Memoized Event Handlers ---

    /**
     * @description Temporarily applies a theme for previewing purposes by directly
     * setting the 'data-theme' attribute on the root element.
     */
    const handlePreview = useCallback((themeId: string) => {
        document.documentElement.setAttribute('data-theme', themeId);
    }, []);

    /**
     * @description Resets the theme preview to the currently active (saved) theme.
     */
    const handleClearPreview = useCallback(() => {
        document.documentElement.setAttribute('data-theme', state.theme);
    }, [state.theme]);

    /**
     * @description Selects a new theme, persists it via the AppContext, and closes the modal.
     */
    const handleSelect = useCallback((themeId: string) => {
        // The type of setTheme from context should be correctly inferred.
        // If it accepts a broader string, this is fine. If not, casting might be needed.
        setTheme(themeId as "ham-qadam-light" | "ham-qadam-dark"); // Example of casting if needed
        onClose();
    }, [setTheme, onClose]);

    /**
     * @description Handles the closing of the modal, ensuring the search query is reset.
     */
    const handleModalClose = useCallback(() => {
        setSearchQuery('');
        onClose();
    }, [onClose]);

    // --- Side Effects ---

    /**
     * @description Effect to automatically scroll the active theme into view when the modal opens.
     */
    useEffect(() => {
        if (isOpen && activeItemRef.current && scrollContainerRef.current) {
            // A timeout is used to ensure the element is fully rendered and its
            // offsetTop is calculated correctly before initiating the scroll.
            const scrollTimer = setTimeout(() => {
                scrollContainerRef.current?.scrollTo({
                    top: activeItemRef.current!.offsetTop + SCROLL_OFFSET,
                    behavior: 'smooth'
                });
            }, SCROLL_TIMEOUT_MS);

            return () => clearTimeout(scrollTimer);
        }
    }, [isOpen]);

    // --- Render Logic ---
    return (
        <Transition appear show={isOpen} as={Fragment}>
            <Dialog as="div" className="relative z-50" onClose={handleModalClose}>
                {/* Backdrop */}
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" aria-hidden="true" />
                </Transition.Child>

                {/* Modal Panel Container */}
                <div className="fixed inset-0 flex items-center justify-center p-4">
                    <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0 scale-95"
                        enterTo="opacity-100 scale-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100 scale-100"
                        leaveTo="opacity-0 scale-95"
                    >
                        <Dialog.Panel className="w-full max-w-4xl h-[80vh] flex flex-col rounded-2xl bg-card text-card-foreground shadow-xl overflow-hidden">
                            {/* Modal Header */}
                            <header className="flex items-center justify-between p-6 border-b border-border flex-shrink-0">
                                <div>
                                    <Dialog.Title className="text-xl font-bold">{t('theme.customizeTitle')}</Dialog.Title>
                                    <Dialog.Description className="text-muted-foreground mt-1">{t('theme.customizeDescription')}</Dialog.Description>
                                </div>
                                <div>
                                    <button
                                        onClick={() => router.push('/theme')}
                                        className="p-2 rounded-full hover:bg-muted transition-colors"
                                        aria-label={t('common.close')}
                                    >
                                        <Icon name="SquarePen" className="w-6 h-6" />
                                    </button>
                                    <button
                                        onClick={handleModalClose}
                                        className="p-2 rounded-full hover:bg-muted transition-colors"
                                        aria-label={t('common.close')}
                                    >
                                        <Icon name="X" className="w-6 h-6" />
                                    </button>
                                </div>

                            </header>

                            {/* Search Input */}
                            <div className="p-6 border-b border-border flex-shrink-0">
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none">
                                        <Icon name="Search" />
                                    </span>
                                    <input
                                        type="text"
                                        placeholder={t('theme.searchPlaceholder')}
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full pl-10 pr-4 py-2 rounded-md bg-background border border-border focus:ring-2 focus:ring-primary focus:outline-none transition-colors"
                                    />
                                </div>
                            </div>

                            {/* Scrollable Theme Grid */}
                            <main ref={scrollContainerRef} className="flex-grow overflow-y-auto p-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {filteredThemes.map(theme => {
                                        const isActive = state.theme === theme.id;
                                        return (
                                            <div  key={theme.id} ref={isActive ? activeItemRef : null}>
                                                <ThemePreviewCard
                                                    theme={theme}
                                                    isActive={isActive}
                                                    onSelect={handleSelect}
                                                    onPreview={handlePreview}
                                                    onClearPreview={handleClearPreview}
                                                />
                                            </div>
                                        );
                                    })}
                                    {filteredThemes.length === 0 && (
                                        <p className="text-muted-foreground col-span-full text-center py-8">
                                            {t('theme.noResultsFound')}
                                        </p>
                                    )}
                                </div>
                            </main>
                        </Dialog.Panel>
                    </Transition.Child>
                </div>
            </Dialog>
        </Transition>
    );
};

export default ThemeCustomizerModal;