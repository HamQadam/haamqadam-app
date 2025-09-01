/**
 * @file Assignee Selector Popover
 * @description A popover for searching and selecting a user to assign to a task.
 * @version 1.0.0
 */
"use client";

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { useOnClickOutside } from '@/hooks/useOnClickOutside';
import { UserSummary } from '@/types';
import Icon from '@/components/atoms/Icon';
import UserAvatar from '@/components/atoms/UserAvatar';

type AssigneeSelectorProps = {
    allMembers: UserSummary[];
    currentAssignee: UserSummary | null;
    onSelect: (assignee: UserSummary | null) => void;
};

const AssigneeSelector = ({ allMembers, currentAssignee, onSelect }: AssigneeSelectorProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const popoverRef = useRef<HTMLDivElement>(null);
    useOnClickOutside(popoverRef, () => setIsOpen(false));

    return (
        <div className="relative" ref={popoverRef}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 p-2 bg-muted rounded-lg hover:bg-muted/80 w-full text-start"
            >
                {currentAssignee ? (
                    <UserAvatar user={currentAssignee} size="sm" />
                ) : (
                    <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center">
                        <Icon name="UserPlus" className="w-5 h-5 text-muted-foreground" />
                    </div>
                )}
                <span className="font-bold text-foreground truncate">
                    {currentAssignee?.fullName.fa || 'بدون مسئول'}
                </span>
                <Icon name="ChevronsUpDown" className="w-4 h-4 text-muted-foreground ms-auto" />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute bottom-full mb-2 w-full bg-card border border-border rounded-lg shadow-lg z-10 p-2"
                    >
                        <ul className="space-y-1 max-h-48 overflow-y-auto">
                            <li key="unassign">
                                <button onClick={() => { onSelect(null); setIsOpen(false); }} className="w-full flex items-center gap-2 p-2 rounded hover:bg-muted text-start">
                                    <Icon name="UserX" className="w-5 h-5 text-destructive" />
                                    <span>حذف مسئول</span>
                                </button>
                            </li>
                            {allMembers.map(member => (
                                <li key={member.id}>
                                    <button onClick={() => { onSelect(member); setIsOpen(false); }} className="w-full flex items-center gap-2 p-2 rounded hover:bg-muted text-start">
                                        <UserAvatar user={member} size="sm" />
                                        <span>{member.fullName.fa}</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AssigneeSelector;