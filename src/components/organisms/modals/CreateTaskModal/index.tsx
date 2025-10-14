/**
 * @file Create Task Modal Component
 * @description A modal form for creating a new task, using the generic Modal component.
 * @version 2.0.0
 */
"use client";

import { useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import { UserSummary } from '@/types';
import AssigneeSelector from "../../../molecules/AssigneeSelector";
import Modal from '@/components/organisms/modals/Modal';
import Button from '@/components/atoms/Button';
import {Task} from "@/types/tasks";
import {useTranslator} from "@/lib/useTranslator";

type CreateTaskModalProps = {
    isOpen: boolean;
    onClose: () => void;
    onTaskCreate: (newTask: Omit<Task, 'id' | 'createdAt'>) => void;
};

// Mock Data for demonstration until API is connected
const mockUsers: UserSummary[] = [
    // { id: 'user-123', fullName: { fa: 'سارا رضایی', en: 'Sara Rezaei' } } as UserSummary,
    // { id: 'user-456', fullName: { fa: 'علی محمدی', en: 'Ali Mohammadi' } } as UserSummary,
];

const CreateTaskModal = ({ isOpen, onClose, onTaskCreate }: CreateTaskModalProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)

    const [title, setTitle] = useState('');
    const [priority, setPriority] = useState<'LOW' | 'MEDIUM' | 'HIGH'>('MEDIUM');
    const [assignee, setAssignee] = useState<UserSummary | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;

        onTaskCreate({
            title: {fa: title, en: title, ar: title},
            status: 'TODO',
            priority: priority,
            assignee: assignee,
            project: { id: '', name: undefined },
            updatedAt: ''
        });

        // Reset form and close
        setTitle('');
        setPriority('MEDIUM');
        setAssignee(null);
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={t('board.newTask')}>
            <form onSubmit={handleSubmit}>
                <div className="p-6 space-y-4">
                    <div>
                        <label className="input-label">{t('tasks.titleLabel')}</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder={t('tasks.titlePlaceholder')}
                            className="form-input mt-1"
                            required
                        />
                    </div>
                    <div>
                        <label className="input-label">{t('tasks.assigneeLabel')}</label>
                        <AssigneeSelector
                            allMembers={mockUsers}
                            currentAssignee={assignee}
                            onSelect={setAssignee}
                        />
                    </div>
                    <div>
                        <label className="input-label">{t('tasks.priorityLabel')}</label>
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
                <footer className="px-6 py-4 bg-muted/50 flex justify-end gap-2 border-t border-border">
                    <Button type="button" variant="secondary" onClick={onClose}>
                        {t('actions.cancel')}
                    </Button>
                    <Button type="submit" variant="primary">
                        {t('tasks.createTask')}
                    </Button>
                </footer>
            </form>
        </Modal>
    );
};

export default CreateTaskModal;