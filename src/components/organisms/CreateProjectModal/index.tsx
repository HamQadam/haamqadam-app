/**
 * @file Create Project Modal
 * @description A modal for creating a new project, refactored to use the robust generic Modal component.
 * @version 2.0.0
 */
"use client";

import { useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import Modal from '@/components/organisms/Modal';
import { Project } from '@/types';
import Button from '@/components/atoms/Button/Button';
import {useTranslator} from "@/lib/useTranslator"; // <-- Import the new Button component

type CreateProjectModalProps = {
    isOpen: boolean;
    onClose: () => void;
    onCreate: (newProject: Project) => void;
};

const CreateProjectModal = ({ isOpen, onClose, onCreate }: CreateProjectModalProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;

        // The logic for creating the project object remains the same.
        onCreate({
            id: `proj-${Date.now()}`,
            name: { fa: name, en: name, ar: name },
            description: { fa: description, en: description, ar: description },
            progress: 0,
        } as any);

        // Reset state and close the modal
        setName('');
        setDescription('');
        onClose();
    };

    return (
        // REFACTOR: The entire component is now wrapped in the generic <Modal>.
        // All props like isOpen, onClose, and title are passed to it.
        <Modal isOpen={isOpen} onClose={onClose} title={t('projects.newProjectTitle')}>
            <form onSubmit={handleSubmit}>
                {/* The form content is now the 'children' of the Modal */}
                <div className="p-6 space-y-4">
                    <div>
                        <label className="input-label">{t('projects.projectNameLabel')}</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder={t('projects.projectNamePlaceholder')}
                            className="form-input mt-1"
                            required
                        />
                    </div>
                    <div>
                        <label className="input-label">{t('projects.descriptionLabel')}</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="form-input mt-1 h-24"
                            placeholder={t('projects.descriptionPlaceholder')}
                        />
                    </div>
                </div>
                {/* REFACTOR: The footer now uses the standardized <Button> components */}
                <footer className="px-6 py-4 bg-muted/50 flex justify-end gap-2 border-t border-border">
                    <Button type="button" variant="secondary" onClick={onClose}>
                        {t('actions.cancel')}
                    </Button>
                    <Button type="submit" variant="primary">
                        {t('actions.createProject')}
                    </Button>
                </footer>
            </form>
        </Modal>
    );
};

export default CreateProjectModal;