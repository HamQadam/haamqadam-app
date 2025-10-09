// src/app/panel/focus/FocusHubPage.presentational.tsx (New Component)

/**
 * @file Focus Hub Page - Presentational
 * @description Renders the correct view (selector or focused module) based on props.
 * @version 2.0.0
 */
"use client";

import { AnimatePresence } from 'framer-motion';
import { FocusModuleId } from '@/config/focusModules';
import ModuleSelector from '@/components/organisms/ModuleSelector';
import FocusedView from '@/components/organisms/FocusedView';

interface FocusHubPageProps {
    activeModule: FocusModuleId | null;
    onSelectModule: (id: FocusModuleId) => void;
    onExitFocus: () => void;
}

const FocusHubPage = ({ activeModule, onSelectModule, onExitFocus }: FocusHubPageProps) => {
    return (
        <div className="w-full">
            <AnimatePresence mode="wait">
                {activeModule ? (
                    <FocusedView
                        key="focused-view"
                        activeModuleId={activeModule}
                        onExitFocus={onExitFocus}
                    />
                ) : (
                    <ModuleSelector
                        key="selector-view"
                        onSelectModule={onSelectModule}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default FocusHubPage;