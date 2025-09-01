/**
 * @file Create Project Modal
 * @description A modal for creating a new project.
 * @version 1.0.0
 */
"use client";
import { useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import Modal from '@/components/organisms/Modal';
import { Project } from '@/types';

type CreateProjectModalProps = {
    isOpen: boolean;
    onClose: () => void;
    onCreate: (newProject: Project) => void;
};

const CreateProjectModal = ({ isOpen, onClose, onCreate }: CreateProjectModalProps) => {
    const { t } = useAppContext();
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;
        onCreate({
            id: `proj-${Date.now()}`,
            name: { fa: name, en: name, ar: name },
            description: { fa: description, en: description, ar: description },
            progress: 0,
        } as any);
        setName('');
        setDescription('');
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="ایجاد پروژه جدید">
            <form onSubmit={handleSubmit}>
                <div className="p-6 space-y-4">
                    <div>
                        <label className="input-label">نام پروژه</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="مثلاً: پروژه آلفا"
                            className="form-input mt-1"
                        />
                    </div>
                    <div>
                        <label className="input-label">توضیحات (اختیاری)</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="form-input mt-1 h-24"
                            placeholder="توضیح مختصری درباره اهداف این پروژه..."
                        />
                    </div>
                </div>
                <footer className="px-6 py-4 bg-muted/50 flex justify-end gap-2 border-t border-border">
                    <button type="button" onClick={onClose} className="btn-secondary">لغو</button>
                    <button type="submit" className="btn-primary">ایجاد پروژه</button>
                </footer>
            </form>
        </Modal>
    );
};
export default CreateProjectModal;