// src/app/panel/workflow/WorkflowHubPage.presentational.tsx (New Component)

/**
 * @file Workflow Hub Page - Presentational
 * @description Switches between Workspace and Time-Travel views.
 * @version 9.0.0
 */
"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { WorkflowHubPageProps } from '@/types/workflow';
import Button from "@/components/atoms/Button/Button";
import TimeTravelView from "@/components/organisms/TimeTravelView";
import WorkspaceView from './WorkspaceView.presentational';

const WorkflowHubPage = ({ mode, projectName, timelineItems, onSwitchMode, onTaskClick }: WorkflowHubPageProps) => {
    return (
        <AnimatePresence mode="wait">
            {mode === 'workspace' ? (
                <motion.div key="workspace" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <WorkspaceView
                        projectName={projectName}
                        timelineItems={timelineItems}
                        onSwitchMode={() => onSwitchMode('time-travel')}
                        onTaskClick={onTaskClick}
                    />
                </motion.div>
            ) : (
                <motion.div key="time-travel" className="fixed inset-0 z-40 bg-background" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <TimeTravelView />
                    <Button variant="secondary" iconName="X" onClick={() => onSwitchMode('workspace')} className="!absolute top-6 right-6 z-50 !rounded-full !p-3">
                        {/* No text needed for an icon-only close button */}
                    </Button>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default WorkflowHubPage;