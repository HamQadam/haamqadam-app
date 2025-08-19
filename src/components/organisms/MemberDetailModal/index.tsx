'use client';

import { useRef } from 'react';
import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import { useOnClickOutside } from '@/hooks/useOnClickOutside';
import {User} from "@/types";

type MemberDetailModalProps = {
    member: User;
    onClose: () => void;
};

const getAvatar = (url: string | null, name: string) => {
    if (url) return url;
    const firstLetter = name ? name.charAt(0).toUpperCase() : '?';
    return `https://placehold.co/100x100/72f/fff?text=${encodeURIComponent(firstLetter)}`;
};

const MemberDetailModal = ({ member, onClose }: MemberDetailModalProps) => {
    const { t, state } = useAppContext();
    const modalRef = useRef<HTMLDivElement>(null);
    useOnClickOutside(modalRef, onClose);

    const isSelf = state.user?.id === member.id;
    const canModify = state.user?.role === 'admin' || isSelf;

    const responsibilities = [
        "توسعه و نگهداری بخش فرانت‌اند",
        "همکاری با تیم طراحی برای پیاده‌سازی UI/UX",
        "بهینه‌سازی سرعت و عملکرد اپلیکیشن"
    ];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 animate-fadeIn backdrop-blur-sm">
            <div ref={modalRef} className="modal-glass-effect w-full max-w-md m-4 animate-scaleIn">

                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-text-secondary hover:text-foreground transition-colors z-10"
                >
                    <Icon name="X" size={24} />
                </button>

                <div className="text-center p-8">
                    <img
                        src={getAvatar(member.avatar, member.name)}
                        alt={member.name}
                        className="w-28 h-28 rounded-full mx-auto -mt-20 border-4"
                        style={{ borderColor: 'var(--accent-secondary)' }}
                    />
                    <h2 className="text-3xl font-bold mt-4">{member.name}</h2>
                    <div className="mt-3 flex flex-wrap justify-center gap-2">
                        <span className={`role-tag role-tag-${member.role}`}>{member.role}</span>
                    </div>
                </div>

                <div className="px-8 pb-8 -mt-4">
                    <h3 className="font-bold text-lg mb-4 text-foreground">{t('memberModal.responsibilities')}</h3>
                    <ul className="space-y-3 text-text-secondary text-base">
                        {responsibilities.map((resp, index) => (
                            <li key={index} className="flex items-start gap-3">
                                {/* نام آیکون در این خط اصلاح شد */}
                                <Icon name="CheckCheck" className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                                <span>{resp}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {canModify && (
                    <div className="px-8 py-6 border-t border-border/50 text-center space-y-4">
                        {!member.confirmed && isSelf && (
                            <button className="w-full bg-primary text-primary-foreground font-bold py-2.5 rounded-lg transition-transform hover:scale-105 shadow-[0_0_15px_rgba(114,47,255,0.5)] hover:shadow-[0_0_25px_rgba(114,47,255,0.8)]">
                                {t('memberModal.confirmRole')}
                            </button>
                        )}
                        {member.confirmed && (
                            <p className="font-bold text-green-400 flex items-center justify-center gap-2">
                                <Icon name="BadgeCheck" /> {t('memberModal.roleConfirmed')}
                            </p>
                        )}
                        <label htmlFor="avatar-upload" className="text-sm text-text-secondary hover:text-primary transition-colors cursor-pointer">
                            {t('memberModal.uploadAvatar')}
                        </label>
                        <input type="file" id="avatar-upload" className="hidden" />
                    </div>
                )}
            </div>
        </div>
    );
};

export default MemberDetailModal;