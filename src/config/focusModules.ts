// src/config/focusModules.ts (New File)

/**
 * @file Focus Hub Modules Configuration
 * @description Centralized definition of all available modules for the Focus Hub.
 * This makes it easy to add, remove, or modify modules without touching component logic.
 * @version 1.0.0
 */

import { ComponentType } from 'react';
import { IconName } from '@/components/atoms/Icon';

// Import the page containers that will act as our focus modules
import AnalysisPage from '@/app/panel/(focused)/analysis/page';
import FinancialsPage from '@/app/panel/(focused)/financials/page';
import ContentPage from '@/app/panel/(focused)/content/page';
import TeamsPage from '@/app/panel/(focused)/teams/page';
import PartnershipsPage from '@/app/panel/(focused)/partnerships/page';

export type FocusModuleId = 'analysis' | 'financials' | 'content' | 'teams' | 'partnerships' | 'customers' | 'infrastructure' | 'staffs' | 'planning' | 'product';

export interface FocusModule {
    id: FocusModuleId;
    icon: IconName;
    titleKey: string;
    descriptionKey: string;
    component: ComponentType;
}

export const focusModules: FocusModule[] = [
    { id: 'analysis', icon: 'ChartBar', titleKey: 'focus.modules.analysis.title', descriptionKey: 'focus.modules.analysis.description', component: AnalysisPage },
    { id: 'financials', icon: 'Landmark', titleKey: 'focus.modules.financials.title', descriptionKey: 'focus.modules.financials.description', component: FinancialsPage },
    { id: 'content', icon: 'FileText', titleKey: 'focus.modules.content.title', descriptionKey: 'focus.modules.content.description', component: ContentPage },
    { id: 'teams', icon: 'Users', titleKey: 'focus.modules.teams.title', descriptionKey: 'focus.modules.teams.description', component: TeamsPage },
    { id: 'partnerships', icon: 'Handshake', titleKey: 'focus.modules.partnerships.title', descriptionKey: 'focus.modules.partnerships.description', component: PartnershipsPage },
    { id: 'customers', icon: 'User', titleKey: 'focus.modules.customers.title', descriptionKey: 'focus.modules.customers.description', component: PartnershipsPage },
    { id: 'infrastructure', icon: 'Server', titleKey: 'focus.modules.infrastructure.title', descriptionKey: 'focus.modules.infrastructure.description', component: PartnershipsPage },
    // { id: 'staffs', icon: 'User', titleKey: 'focus.modules.staffs.title', descriptionKey: 'focus.modules.staffs.description', component: PartnershipsPage },
    { id: 'planning', icon: 'Map', titleKey: 'focus.modules.planning.title', descriptionKey: 'focus.modules.planning.description', component: PartnershipsPage },
    { id: 'product', icon: 'Tag', titleKey: 'focus.modules.product.title', descriptionKey: 'focus.modules.product.description', component: PartnershipsPage },
];