'use client';

import { useRef } from 'react';
import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import { useOnClickOutside } from '@/hooks/useOnClickOutside';
import { User } from "@/types";
import UserAvatar from "@/components/atoms/UserAvatar";
import { motion, AnimatePresence } from 'framer-motion';
import {useTranslator} from "@/lib/useTranslator";

type MemberDetailModalProps = {
    member: User | null; // Allow null to enable AnimatePresence exit animation
    onClose: () => void;
};

const MemberDetailModal = ({ member, onClose }: MemberDetailModalProps) => {
    const { state } = useAppContext();
    const t = useTranslator(state.language)

    const modalRef = useRef<HTMLDivElement>(null);
    useOnClickOutside(modalRef, onClose);

    const isSelf = state.user?.id === member?.id;
    const canModify = state.user?.role === 'admin' || isSelf;

    // This should come from props or API in a real app
    const responsibilities = [
        "توسعه و نگهداری بخش فرانت‌اند",
        "همکاری با تیم طراحی برای پیاده‌سازی UI/UX",
        "بهینه‌سازی سرعت و عملکرد اپلیکیشن"
    ];

    return (
        <AnimatePresence>
            {member && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
                    <motion.div
                        ref={modalRef}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        // CHANGED: Replaced 'modal-glass-effect' with standard, theme-aware classes.
                        className="relative w-full max-w-md m-4 rounded-2xl bg-card border border-border shadow-2xl flex flex-col"
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors z-10"
                            aria-label={t('common.close')}
                        >
                            <Icon name="X" size={24} />
                        </button>

                        <div className="text-center p-8">
                            <UserAvatar
                                user={member}
                                size="lg"
                                className="!w-28 !h-28 mx-auto -mt-20 border-4 border-card"
                            />
                            <h2 className="text-3xl font-bold mt-4 text-foreground">{member.name}</h2>
                            <div className="mt-3 flex flex-wrap justify-center gap-2">
                                {/* The role-tag is already theme-aware */}
                                <span className="role-tag role-tag-special">{t(`roles.${member.role}`)}</span>
                            </div>
                        </div>

                        <div className="px-8 pb-8 -mt-4">
                            <h3 className="font-bold text-lg mb-4 text-foreground">{t('memberModal.responsibilities')}</h3>
                            <ul className="space-y-3 text-muted-foreground text-base">
                                {responsibilities.map((resp, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <Icon name="CheckCheck" className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                                        <span>{resp}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {canModify && (
                            <div className="px-8 py-6 border-t border-border/50 text-center space-y-4 mt-auto">
                                {member.confirmed ? (
                                    // CHANGED: Replaced hardcoded green with 'text-success' token
                                    <p className="font-bold text-success flex items-center justify-center gap-2">
                                        <Icon name="BadgeCheck" /> {t('memberModal.roleConfirmed')}
                                    </p>
                                ) : isSelf ? (
                                    // Using the special button for a primary action [cite: 22]
                                    <button className="btn btn-special w-full">
                                        {t('memberModal.confirmRole')}
                                    </button>
                                ) : null }
                                <label htmlFor="avatar-upload" className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer block">
                                    {t('memberModal.uploadAvatar')}
                                </label>
                                <input type="file" id="avatar-upload" className="hidden" />
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default MemberDetailModal;