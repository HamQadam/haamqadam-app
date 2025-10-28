/**
 * @file Member Card Molecule
 * @description A theme-aware, interactive card for displaying a team member.
 * @version 2.0.0
 */
import React from 'react';
import { User } from "@/types";
import { useAppContext } from "@/context/AppContext";
import { useInteractable } from "@/hooks/useInteractable";
import UserAvatar from '@/components/atoms/UserAvatar';
import {useTranslator} from "@/lib/useTranslator";

interface MemberCardProps {
    member: User;
    onClick: (member: User) => void;
}

const MemberCard = ({ member, onClick }: MemberCardProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)
    const { wrapperProps } = useInteractable({
        entity: { type: 'USER', id: member.id }
    });

    return (
        // REFACTORED: Now uses the .member-card class from globals.css for all styling.
        <div {...wrapperProps} className="member-card" onClick={() => onClick(member)}>
            <UserAvatar user={member} size="lg" className="member-avatar" />
            <h4 className="text-xl font-bold text-foreground">{member.name}</h4>

            <div className="mt-2 flex flex-wrap justify-center gap-1">
                <span className={`role-tag role-tag-special`}>{t(`roles.${member.role}`)}</span>
            </div>

            <div className={`mt-3 text-xs font-bold ${member.confirmed ? 'text-success' : 'text-warning'}`}>
                {member.confirmed ? t('members.confirmed') : t('members.pending')}
            </div>
        </div>
    );
};

export default MemberCard;