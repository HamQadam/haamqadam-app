import React from 'react';
import { User } from '@/context/AppContext'; // Adjust path as needed

interface MemberCardProps {
    member: User;
}

// Helper to generate a placeholder avatar
const getAvatar = (url: string | null, name: string) => {
    if (url) return url;
    const firstLetter = name ? name.charAt(0).toUpperCase() : '?';
    const colors = ['#34d399', '#f472b6', '#60a5fa', '#c084fc', '#f87171'];
    const color = colors[Math.floor(Math.random() * colors.length)].substring(1);
    return `https://placehold.co/80x80/161b22/${color}?text=${encodeURIComponent(firstLetter)}`;
};

const MemberCard = ({ member }: MemberCardProps) => {
    return (
        <div className="member-card">
            <img
                src={getAvatar(member.avatar, member.name)}
                alt={`${member.name}'s avatar`}
                className="member-avatar"
            />
            <h4 className="text-xl font-bold">{member.name}</h4>

            {/* --- این بخش اضافه شد --- */}
            <div className="mt-2 flex flex-wrap justify-center gap-1">
                <span className={`role-tag role-tag-${member.role}`}>{member.role}</span>
            </div>
            {/* --- پایان بخش اضافه شده --- */}

            <div className={`mt-2 text-xs font-bold ${member.confirmed ? 'text-green-400' : 'text-yellow-400'}`}>
                {member.confirmed ? 'عضویت تایید شده' : 'در انتظار تایید'}
            </div>
        </div>
    );
};

export default MemberCard;