// src/app/panel/focus/page.tsx (The Final Container)

/**
 * @file Focus Hub Page - Container
 * @description Manages the state for the Focus Hub, determining which module is active.
 * @version 2.0.0
 */
"use client";

import { useState } from "react";
import { FocusModuleId } from "@/config/focusModules";
import FocusHubPage from './components/FocusHubPage.presentational';

const FocusHubContainer = () => {
    const [activeModule, setActiveModule] = useState<FocusModuleId | null>(null);

    const handleSelectModule = (id: FocusModuleId) => {
        setActiveModule(id);
    };

    const handleExitFocus = () => {
        setActiveModule(null);
    };

    return (
        <FocusHubPage
            activeModule={activeModule}
            onSelectModule={handleSelectModule}
            onExitFocus={handleExitFocus}
        />
    );
};

export default FocusHubContainer;