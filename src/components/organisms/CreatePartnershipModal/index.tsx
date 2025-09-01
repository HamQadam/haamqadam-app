/**
 * @file Create Partnership Modal
 * @description A modal for proposing a new partnership.
 * @version 1.0.0
 */
"use client";
import { useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import Modal from '@/components/organisms/Modal';
import { Partnership } from '@/types';

type CreatePartnershipModalProps = {
    isOpen: boolean;
    onClose: () => void;
    onCreate: (newPartnership: Partnership) => void;
};

const CreatePartnershipModal = ({ isOpen, onClose, onCreate }: CreatePartnershipModalProps) => {
    const { t } = useAppContext();
    const [partnerName, setPartnerName] = useState('');
    const [proposal, setProposal] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!partnerName.trim()) return;
        onCreate({
            id: `part-${Date.now()}`,
            partner: { name: partnerName },
            proposal,
            status: 'PROPOSED',
        } as any);
        setPartnerName('');
        setProposal('');
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="ایجاد مشارکت جدید">
            <form onSubmit={handleSubmit}>
                <div className="p-6 space-y-4">
                    <div>
                        <label className="input-label">نام شریک (تیم یا پروژه)</label>
                        <input
                            type="text"
                            value={partnerName}
                            onChange={(e) => setPartnerName(e.target.value)}
                            placeholder="مثلاً: تیم گاما"
                            className="form-input mt-1"
                        />
                    </div>
                    <div>
                        <label className="input-label">متن پیشنهاد (اختیاری)</label>
                        <textarea
                            value={proposal}
                            onChange={(e) => setProposal(e.target.value)}
                            className="form-input mt-1 h-24"
                            placeholder="شرح مختصری از اهداف این مشارکت..."
                        />
                    </div>
                </div>
                <footer className="px-6 py-4 bg-muted/50 flex justify-end gap-2 border-t border-border">
                    <button type="button" onClick={onClose} className="btn-secondary">لغو</button>
                    <button type="submit" className="btn-primary">ارسال پیشنهاد</button>
                </footer>
            </form>
        </Modal>
    );
};
export default CreatePartnershipModal;