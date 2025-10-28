"use client";

import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import {User} from "@/types";
import {useTranslator} from "@/lib/useTranslator";

const getAvatar = (url: string | null, name: string) => {
    if (url) return url;
    const firstLetter = name ? name.charAt(0).toUpperCase() : '?';
    return `https://placehold.co/80x80/161b22/8b5cf6?text=${encodeURIComponent(firstLetter)}`;
};

// تابع onMemberClick به پراپ‌های این کامپوننت اضافه شد
const SynergyColumn = ({ title, members, onMemberClick }: { title: string, members: User[], onMemberClick: (member: User) => void }) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)
    if (members.length === 0) return null;

    return (
        <div className="synergy-column">
            <h3 className="synergy-column-title">{title}</h3>
            <div className="space-y-2">
                {members.map(member => (
                    // رویداد onClick به این div اضافه شد
                    <div key={member.id} className="synergy-person-card flex items-center gap-3 cursor-pointer" onClick={() => onMemberClick(member)}>
                        <img src={getAvatar(member.avatar, member.name)} alt={member.name} className="w-10 h-10 rounded-full border-2 border-border" />
                        <div>
                            <p className="font-bold text-foreground flex items-center">
                                {member.name}
                                {member.role === 'admin' && <Icon name="Star" className="w-4 h-4 mr-2 text-yellow-400 fill-yellow-400" />}
                            </p>
                            <p className="text-sm text-muted-foreground">{t(`teamPage.synergy${member.role.charAt(0).toUpperCase() + member.role.slice(1)}`)}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};


// تابع onMemberClick به پراپ‌های این کامپوننت هم اضافه شد
const SynergyMap = ({ members, onMemberClick }: { members: User[], onMemberClick: (member: User) => void }) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)

    const teams = {
        admin: members.filter(m => m.role === 'admin'),
        backend: members.filter(m => m.role === 'backend'),
        frontend: members.filter(m => m.role === 'frontend'),
        design: members.filter(m => m.role === 'design'),
        bot: members.filter(m => m.role === 'bot'),
    };

    return (
        <div className="section-card">
            <h2 className="text-3xl font-bold mb-8 text-center">{t('teamPage.synergyMapTitle')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                {/* تابع onMemberClick به هر ستون پاس داده شد */}
                <SynergyColumn title={t('teamPage.synergyLead')} members={teams.admin} onMemberClick={onMemberClick} />
                <SynergyColumn title={t('teamPage.synergyBackend')} members={teams.backend} onMemberClick={onMemberClick} />
                <SynergyColumn title={t('teamPage.synergyFrontend')} members={teams.frontend} onMemberClick={onMemberClick} />
                <SynergyColumn title={t('teamPage.synergyDesign')} members={teams.design} onMemberClick={onMemberClick} />
                <SynergyColumn title={t('teamPage.synergyBot')} members={teams.bot} onMemberClick={onMemberClick} />
            </div>
        </div>
    );
};

export default SynergyMap;