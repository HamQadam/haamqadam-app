/**
 * @file Create Expense Modal
 * @description A modal for submitting a new expense record, using the generic Modal component.
 * @version 2.0.0
 */
"use client";
import { useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import Modal from '@/components/organisms/modals/Modal';
import Button from '@/components/atoms/Button';
import {useTranslator} from "@/lib/useTranslator";

type CreateExpenseModalProps = {
    isOpen: boolean;
    onClose: () => void;
    onCreate: (newExpense: any) => void;
};

const CreateExpenseModal = ({ isOpen, onClose, onCreate }: CreateExpenseModalProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!description.trim() || !amount) return;
        onCreate({
            id: `exp-${Date.now()}`,
            description,
            amount: parseFloat(amount),
            status: 'PENDING',
            submittedBy: { fullName: { fa: 'شما' } }, // This should be replaced with actual user data
            createdAt: new Date().toISOString(),
        });
        setDescription('');
        setAmount('');
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={t('financials.newExpenseTitle')}>
            <form onSubmit={handleSubmit}>
                <div className="p-6 space-y-4">
                    <div>
                        <label className="input-label">{t('financials.descriptionLabel')}</label>
                        <input
                            type="text"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder={t('financials.descriptionPlaceholder')}
                            className="form-input mt-1"
                            required
                        />
                    </div>
                    <div>
                        <label className="input-label">{t('financials.amountLabel')}</label>
                        <input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder={t('financials.amountPlaceholder')}
                            className="form-input mt-1"
                            required
                        />
                    </div>
                </div>
                <footer className="px-6 py-4 bg-muted/50 flex justify-end gap-2 border-t border-border">
                    <Button type="button" variant="secondary" onClick={onClose}>{t('actions.cancel')}</Button>
                    <Button type="submit" variant="primary">{t('actions.submitExpense')}</Button>
                </footer>
            </form>
        </Modal>
    );
};
export default CreateExpenseModal;