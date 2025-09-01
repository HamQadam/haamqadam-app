/**
 * @file Create Expense Modal
 * @description A modal for submitting a new expense record using the robust generic Modal component.
 * @version 1.0.0
 */
"use client";
import { useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import Modal from '@/components/organisms/Modal';

type CreateExpenseModalProps = {
    isOpen: boolean;
    onClose: () => void;
    onCreate: (newExpense: any) => void;
};

const CreateExpenseModal = ({ isOpen, onClose, onCreate }: CreateExpenseModalProps) => {
    const { t } = useAppContext();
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
            submittedBy: { fullName: { fa: 'شما' } },
            createdAt: new Date().toISOString(),
        });
        setDescription('');
        setAmount('');
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="ثبت هزینه جدید">
            <form onSubmit={handleSubmit}>
                <div className="p-6 space-y-4">
                    <div>
                        <label className="input-label">شرح هزینه</label>
                        <input
                            type="text"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="مثلاً: هزینه خرید لایسنس نرم‌افزار..."
                            className="form-input mt-1"
                        />
                    </div>
                    <div>
                        <label className="input-label">مبلغ (تومان)</label>
                        <input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="مثلاً: 1,200,000"
                            className="form-input mt-1"
                        />
                    </div>
                </div>
                <footer className="px-6 py-4 bg-muted/50 flex justify-end gap-2 border-t border-border">
                    <button type="button" onClick={onClose} className="btn-secondary">لغو</button>
                    <button type="submit" className="btn-primary">ثبت هزینه</button>
                </footer>
            </form>
        </Modal>
    );
};
export default CreateExpenseModal;