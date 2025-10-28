"use client";
import { useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import { Timeline } from '@/types';
import Modal from '@/components/organisms/modals/Modal';
import {useTranslator} from "@/lib/useTranslator"; // <-- ایمپورت کامپوننت بی‌نقص

type CreateTimelineModalProps = {
    isOpen: boolean;
    onClose: () => void;
    onCreate: (newTimeline: Timeline) => void;
};

const CreateTimelineModal = ({ isOpen, onClose, onCreate }: CreateTimelineModalProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)
    const [title, setTitle] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;
        onCreate({
            id: `tl-${Date.now()}`,
            title: { fa: title, en: title, ar: title },
        } as any);
        setTitle('');
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={t('timelines.new')}>
            <form onSubmit={handleSubmit}>
                <div className="p-6">
                    <label className="input-label">عنوان تایم‌لاین</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="مثلاً: تایم‌لاین لانچ محصول..."
                        className="form-input mt-1"
                    />
                </div>
                <footer className="px-6 py-4 bg-muted/50 flex justify-end gap-2 border-t border-border">
                    <button type="button" onClick={onClose} className="btn-secondary">لغو</button>
                    <button type="submit" className="btn-primary">ایجاد</button>
                </footer>
            </form>
        </Modal>
    );
};
export default CreateTimelineModal;