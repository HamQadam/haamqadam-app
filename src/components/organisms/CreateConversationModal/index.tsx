// src/components/organisms/CreateConversationModal/index.tsx (Refactored)

/**
 * @file Create Conversation Modal
 * @description A pure presentational modal to select a user to start a new conversation with.
 * It receives the list of users and reports the selected user's ID.
 * @version 2.0.0
 */
"use client";
import { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from "@/context/AppContext";
import { useOnClickOutside } from '@/hooks/useOnClickOutside';
import Icon from '@/components/atoms/Icon';
import UserAvatar from '@/components/atoms/UserAvatar';
import { CreateConversationModalProps } from '@/types/communication'; // Using our central types
import { UserSummary } from '@/types';
import Button from '@/components/atoms/Button/Button';
import {useTranslator} from "@/lib/useTranslator"; // Assuming our new Button is available

const CreateConversationModal = ({
                                     isOpen,
                                     onClose,
                                     onCreate,
                                     users,
                                     isCreating
                                 }: CreateConversationModalProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)
    const modalRef = useRef<HTMLDivElement>(null);

    // Close modal if user clicks outside of it
    useOnClickOutside(modalRef, () => {
        if (!isCreating) {
            onClose();
        }
    });

    const handleSelectUser = (user: UserSummary) => {
        // Only emit the ID of the selected user. The container will handle the creation logic.
        onCreate(user.id);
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
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="w-full max-w-md bg-card rounded-2xl shadow-2xl border border-border flex flex-col"
                    >
                        {/* Modal Header */}
                        <div className="flex items-center justify-between p-4 border-b border-border">
                            <h2 className="text-xl font-bold text-foreground">{t('communicationPage.newConversation')}</h2>
                            <Button variant="ghost" size="icon" onClick={onClose} disabled={isCreating}>
                                <Icon name="X" />
                            </Button>
                        </div>

                        {/* User List */}
                        <div className="p-2">
                            <ul className="space-y-1 max-h-[60vh] overflow-y-auto">
                                {users.map(user => (
                                    <li key={user.id}>
                                        <button
                                            onClick={() => handleSelectUser(user)}
                                            disabled={isCreating}
                                            className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors text-start disabled:opacity-50"
                                        >
                                            <UserAvatar user={user} />
                                            <span className="font-semibold">{user.fullName.fa}</span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {isCreating && (
                            <div className="p-4 border-t border-border text-center text-sm text-muted-foreground">
                                {t('communicationPage.creatingConversation')}...
                            </div>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
export default CreateConversationModal;