import React from 'react';
import { User } from "@/types";
import { useAppContext } from "@/context/AppContext";
import {useInteractable} from "@/hooks/useInteractable";

interface MemberCardProps {
    member: User;
    onClick: (member: User) => void;
}

const getAvatar = (url: string | null, name: string) => {
    if (url) return url;
    const firstLetter = name ? name.charAt(0).toUpperCase() : '?';
    // Using a consistent color scheme for placeholders
    return `https://placehold.co/80x80/1f2937/a78bfa?text=${encodeURIComponent(firstLetter)}`;
};

const MemberCard = ({ member, onClick }: MemberCardProps) => {
    const { t } = useAppContext();
    const { wrapperProps } = useInteractable({
        entity: { type: 'USER', id: member.id }
    });

    return (
        <div {...wrapperProps} // Spread the interaction props here
            className="member-card" onClick={() => onClick(member)}>
            <img
                src={getAvatar(member.avatar, member.name)}
                alt={`${member.name}'s avatar`}
                className="member-avatar"
            />
            <h4 className="text-xl font-bold text-foreground">{member.name}</h4>

            <div className="mt-2 flex flex-wrap justify-center gap-1">
                {/* role-tag is already theme-aware from globals.css */}
                <span className={`role-tag role-tag-special`}>{t(`roles.${member.role}`)}</span>
            </div>

            {/*
              CHANGED: Replaced hardcoded text and colors with translation keys and semantic tokens.
              Now uses 'text-success' for confirmed and 'text-warning' for pending status.
            */}
            <div className={`mt-2 text-xs font-bold ${member.confirmed ? 'text-success' : 'text-warning'}`}>
                {member.confirmed ? t('members.confirmed') : t('members.pending')}
            </div>
        </div>
    );
};

export default MemberCard;