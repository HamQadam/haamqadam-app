/**
 * @file Create Partnership Modal
 * @description A modal for proposing a new partnership, using the generic Modal component.
 * @version 2.0.0
 */
"use client";
import { useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import Modal from '@/components/organisms/Modal';
import { Partnership } from '@/types';
import Button from '@/components/atoms/Button/Button';
import {useTranslator} from "@/lib/useTranslator";

type CreatePartnershipModalProps = {
    isOpen: boolean;
    onClose: () => void;
    onCreate: (newPartnership: Partnership) => void;
};

const CreatePartnershipModal = ({ isOpen, onClose, onCreate }: CreatePartnershipModalProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)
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
        <Modal isOpen={isOpen} onClose={onClose} title={t('partnerships.newPartnershipTitle')}>
            <form onSubmit={handleSubmit}>
                <div className="p-6 space-y-4">
                    <div>
                        <label className="input-label">{t('partnerships.partnerNameLabel')}</label>
                        <input
                            type="text"
                            value={partnerName}
                            onChange={(e) => setPartnerName(e.target.value)}
                            placeholder={t('partnerships.partnerNamePlaceholder')}
                            className="form-input mt-1"
                            required
                        />
                    </div>
                    <div>
                        <label className="input-label">{t('partnerships.proposalLabel')}</label>
                        <textarea
                            value={proposal}
                            onChange={(e) => setProposal(e.target.value)}
                            className="form-input mt-1 h-24"
                            placeholder={t('partnerships.proposalPlaceholder')}
                        />
                    </div>
                </div>
                <footer className="px-6 py-4 bg-muted/50 flex justify-end gap-2 border-t border-border">
                    <Button type="button" variant="secondary" onClick={onClose}>{t('actions.cancel')}</Button>
                    <Button type="submit" variant="primary">{t('actions.sendProposal')}</Button>
                </footer>
            </form>
        </Modal>
    );
};
export default CreatePartnershipModal;