"use client";

import { useAppContext, User } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";

const getAvatar = (url: string | null, name: string) => {
    if (url) return url;
    const firstLetter = name ? name.charAt(0).toUpperCase() : '?';
    return `https://placehold.co/80x80/161b22/8b5cf6?text=${encodeURIComponent(firstLetter)}`;
};

const MemberCard = ({ member }: { member: User }) => {
    const { t } = useAppContext();

    return (
        // افکت شیشه‌ای با bg-tertiary/80 و backdrop-blur اضافه شد
        <div className="bg-tertiary/80 backdrop-blur-sm border border-border rounded-xl p-6 text-center transition-all duration-300 ease-in-out hover:transform hover:-translate-y-1.5 hover:shadow-2xl hover:border-accent cursor-pointer flex flex-col justify-between">
            <div>
                <img
                    src={getAvatar(member.avatar, member.name)}
                    alt={`Avatar of ${member.name}`}
                    className="w-20 h-20 rounded-full mx-auto mb-4 object-cover border-4 border-border"
                />
                <h4 className="font-bold text-xl text-foreground">{member.name}</h4>
                <div className="mt-2 flex flex-wrap justify-center gap-1">
                    {/* استفاده از کلاس CSS جدید برای تگ نقش */}
                    <span className={`role-tag role-tag-${member.role}`}>{member.role}</span>
                </div>
            </div>
            <div className={`mt-4 text-xs font-bold ${member.confirmed ? 'text-green-400' : 'text-yellow-400'}`}>
                {member.confirmed ? (
                    <span className="flex items-center justify-center">
                        <Icon name="BadgeCheck" className="w-4 h-4 mr-1" /> {t('memberModal.roleConfirmed')}
                    </span>
                ) : (
                    <span className="flex items-center justify-center">
                        <Icon name="Hourglass" className="w-4 h-4 mr-1" /> {t('memberModal.waitingConfirm')}
                    </span>
                )}
            </div>
        </div>
    );
};

export default MemberCard;