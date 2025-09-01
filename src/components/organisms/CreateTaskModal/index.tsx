/**
 * @file Create Task Modal Component
 * @description A modal form for creating a new task.
 * @version 1.0.0
 */
"use client";

import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { useOnClickOutside } from '@/hooks/useOnClickOutside';
import { Task } from '@/types';
import AssigneeSelector from "../../molecules/AssigneeSelector";

type CreateTaskModalProps = {
    isOpen: boolean;
    onClose: () => void;
    onTaskCreate: (newTask: Omit<Task, 'id' | 'createdAt'>) => void;
};
// Mock Data
const mockUsers: UserSummary[] = [
    { id: 'user-123', fullName: { fa: 'سارا رضایی' } } as UserSummary,
    { id: 'user-456', fullName: { fa: 'علی محمدی' } } as UserSummary,
];

const CreateTaskModal = ({ isOpen, onClose, onTaskCreate }: CreateTaskModalProps) => {
    const { t } = useAppContext();
    const modalRef = useRef<HTMLDivElement>(null);
    useOnClickOutside(modalRef, onClose);

    const [title, setTitle] = useState('');
    const [priority, setPriority] = useState<'LOW' | 'MEDIUM' | 'HIGH'>('MEDIUM');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;

        onTaskCreate({
            title: {fa: title, en: title, ar: title},
            status: 'TODO',
            priority: priority,
            assignee: null,
            project: {
                id: '',
                name: undefined
            },
            updatedAt: ''
        });

        // Reset form and close
        setTitle('');
        setPriority('MEDIUM');
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
                >
                    <motion.div
                        ref={modalRef}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="w-full max-w-lg bg-card rounded-2xl shadow-2xl border border-border"
                    >
                        <form onSubmit={handleSubmit}>
                            <div className="p-6">
                                <h2 className="text-xl font-bold text-foreground mb-4">{t('board.newTask')}</h2>
                                <div className="space-y-4">
                                    <div>
                                        <label className="input-label">عنوان تسک</label>
                                        <input
                                            type="text"
                                            value={title}
                                            onChange={(e) => setTitle(e.target.value)}
                                            placeholder="مثلاً: طراحی صفحه اصلی..."
                                            className="form-input mt-1"
                                        />
                                    </div>
                                    <div className="meta-item">
                                        <span className="input-label">مسئول</span>
                                        {/* INTEGRATION of AssigneeSelector */}
                                        <AssigneeSelector
                                            allMembers={mockUsers}
                                            currentAssignee={null}
                                            onSelect={(assignee) => {}}
                                        />
                                    </div>
                                    <div>
                                        <label className="input-label">اولویت</label>
                                        <div className="grid grid-cols-3 gap-2 mt-1">
                                            {(['LOW', 'MEDIUM', 'HIGH'] as const).map(p => (
                                                <button
                                                    key={p}
                                                    type="button"
                                                    onClick={() => setPriority(p)}
                                                    className={`py-2 rounded-md font-semibold transition-colors ${priority === p ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-muted/80'}`}
                                                >
                                                    {t(`board.priority.${p}`)}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="px-6 py-4 bg-muted/50 flex justify-end gap-4 rounded-b-2xl">
                                <button type="button" onClick={onClose} className="btn-secondary">
                                    {t('actions.cancel')}
                                </button>
                                <button type="submit" className="btn-primary">
                                    ایجاد تسک
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default CreateTaskModal;