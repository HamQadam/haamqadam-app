/**
 * @file Focus Hub Page
 * @description A revolutionary, modular workspace where users can select a specific management
 * tool (like Analytics, Financials, or Content) to "focus" on. This hub replaces a cluttered
 * management menu with a dynamic, single-page application experience, promoting deep work
 * and scalability.
 * @version 1.0.0
 */
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import SectionCard from "@/components/organisms/SectionCard";

// Import the full-page components that will act as our focus modules.
// These are assumed to be the existing pages you've already built.
import AnalysisPage from '../analysis/page';
import FinancialsPage from '../financials/page';
import ContentPage from '../content/page';
import TeamsPage from '../teams/page';
import PartnershipsPage from '../partnerships/page';

// Define the types for our focus modules
type FocusModuleId = 'analysis' | 'financials' | 'content' | 'teams' | 'partnerships';

interface FocusModule {
    id: FocusModuleId;
    icon: React.ComponentProps<typeof Icon>['name'];
    titleKey: string;
    descriptionKey: string;
    component: React.ComponentType;
}

// ============================================================================
// SECTION: Module Definitions
// A centralized list of all available modules for the Focus Hub.
// ============================================================================

const focusModules: FocusModule[] = [
    { id: 'analysis', icon: 'ChartBar', titleKey: 'focus.modules.analysis.title', descriptionKey: 'focus.modules.analysis.description', component: AnalysisPage },
    { id: 'financials', icon: 'Landmark', titleKey: 'focus.modules.financials.title', descriptionKey: 'focus.modules.financials.description', component: FinancialsPage },
    { id: 'content', icon: 'FileText', titleKey: 'focus.modules.content.title', descriptionKey: 'focus.modules.content.description', component: ContentPage },
    { id: 'teams', icon: 'Users', titleKey: 'focus.modules.teams.title', descriptionKey: 'focus.modules.teams.description', component: TeamsPage },
    { id: 'partnerships', icon: 'Handshake', titleKey: 'focus.modules.partnerships.title', descriptionKey: 'focus.modules.partnerships.description', component: PartnershipsPage },
];

// ============================================================================
// SECTION: Page-Specific Components
// ============================================================================

/**
 * @name ModuleSelector
 * @description The initial view of the Focus Hub, displaying a grid of selectable modules.
 */
const ModuleSelector = ({ onSelectModule }: { onSelectModule: (id: FocusModuleId) => void }) => {
    const { t } = useAppContext();
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.5 } }}
        >
            <header className="text-center mb-12">
                <h1 className="text-4xl font-black">{t('focus.title')}</h1>
                <p className="mt-3 text-lg text-muted-foreground">{t('focus.subtitle')}</p>
            </header>
            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                initial="hidden"
                animate="visible"
                variants={{
                    visible: { transition: { staggerChildren: 0.07 } }
                }}
            >
                {focusModules.map((module) => (
                    <motion.div
                        key={module.id}
                        variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                        whileHover={{ scale: 1.03 }}
                        className="h-full"
                    >
                        <SectionCard
                            onClick={() => onSelectModule(module.id)}
                            className="h-full flex flex-col items-center justify-center text-center p-8 cursor-pointer group hover:border-primary"
                        >
                            <div className="p-4 bg-primary/10 rounded-full mb-4">
                                <Icon name={module.icon} className="w-10 h-10 text-primary" />
                            </div>
                            <h2 className="text-2xl font-bold text-foreground">{t(module.titleKey)}</h2>
                            <p className="text-muted-foreground mt-2 group-hover:text-foreground/80 transition-colors">
                                {t(module.descriptionKey)}
                            </p>
                        </SectionCard>
                    </motion.div>
                ))}
            </motion.div>
        </motion.div>
    );
};


/**
 * @name FocusedView
 * @description The main workspace view, which renders the selected module and provides a header for switching focus.
 */
const FocusedView = ({ activeModuleId, onExitFocus }: { activeModuleId: FocusModuleId; onExitFocus: () => void }) => {
    const { t } = useAppContext();
    const ActiveModule = focusModules.find(m => m.id === activeModuleId)?.component;
    const activeModuleInfo = focusModules.find(m => m.id === activeModuleId);

    if (!ActiveModule || !activeModuleInfo) return null; // Should not happen

    return (
        <motion.div
            className="w-full h-full flex flex-col"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
        >
            <header className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <Icon name={activeModuleInfo.icon} className="w-8 h-8 text-primary" />
                    <div>
                        <p className="text-sm text-muted-foreground">{t('focus.focusedOn')}</p>
                        <h1 className="text-3xl font-bold">{t(activeModuleInfo.titleKey)}</h1>
                    </div>
                </div>
                <button
                    onClick={onExitFocus}
                    className="flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
                >
                    <Icon name="LayoutGrid" className="w-5 h-5" />
                    <span>{t('focus.changeFocus')}</span>
                </button>
            </header>
            <div className="flex-grow">
                <ActiveModule />
            </div>
        </motion.div>
    );
};


// ============================================================================
// SECTION: Main Page Component
// ============================================================================

const FocusHubPage = () => {
    const [activeModule, setActiveModule] = useState<FocusModuleId | null>(null);

    return (
        <div className="w-full">
            <AnimatePresence mode="wait">
                {activeModule ? (
                    <FocusedView
                        key="focused-view"
                        activeModuleId={activeModule}
                        onExitFocus={() => setActiveModule(null)}
                    />
                ) : (
                    <ModuleSelector
                        key="selector-view"
                        onSelectModule={(id) => setActiveModule(id)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default FocusHubPage;