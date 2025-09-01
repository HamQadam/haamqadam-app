/**
 * @file Create Conversation Modal
 * @description A modal to start a new conversation with one or more users.
 * @version 1.0.0
 */
"use client";
import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { useOnClickOutside } from '@/hooks/useOnClickOutside';
import { UserSummary, Conversation } from '@/types';
import Icon from '@/components/atoms/Icon';
import UserAvatar from '@/components/atoms/UserAvatar';

type CreateConversationModalProps = {
    isOpen: boolean;
    onClose: () => void;
    onCreate: (newConversation: Conversation) => void;
};

// Mock Data
const mockUsers: UserSummary[] = [
    { id: 'user-123', fullName: { fa: 'سارا رضایی' } } as UserSummary,
    { id: 'user-456', fullName: { fa: 'علی محمدی' } } as UserSummary,
    { id: 'user-789', fullName: { fa: 'مریم حسینی' } } as UserSummary,
];

const CreateConversationModal = ({ isOpen, onClose, onCreate }: CreateConversationModalProps) => {
    const { t } = useAppContext();
    const modalRef = useRef<HTMLDivElement>(null);
    useOnClickOutside(modalRef, onClose);

    const handleCreate = (user: UserSummary) => {
        const newConversation: Conversation = {
            id: `conv-${Date.now()}`,
            name: user.fullName.fa || 'New Chat',
            lastMessage: 'گفتگوی جدید ایجاد شد.',
            unread: 0,
            participants: [user],
        } as any;
        onCreate(newConversation);
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
                >
                    <motion.div
                        ref={modalRef}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="w-full max-w-md bg-card rounded-2xl shadow-2xl border border-border"
                    >
                        <div className="p-6 border-b border-border">
                            <h2 className="text-xl font-bold text-foreground">{t('communicationPage.newConversation')}</h2>
                        </div>
                        <div className="p-4">
                            <ul className="space-y-2 max-h-80 overflow-y-auto">
                                {mockUsers.map(user => (
                                    <li key={user.id}>
                                        <button onClick={() => handleCreate(user)} className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors text-start">
                                            <UserAvatar user={user} />
                                            <span className="font-semibold">{user.fullName.fa}</span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
export default CreateConversationModal;