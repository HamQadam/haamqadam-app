import {useAppContext} from "@/context/AppContext";
import SectionCard from "@/components/organisms/SectionCard";
import UserAvatar from "@/components/atoms/UserAvatar";
import Index from "@/components/atoms/Button";
import Icon from "@/components/atoms/Icon";
import {useTranslator} from "@/lib/useTranslator";

/**
 * @name CreatorComponent
 * @description A component for creating new content, placed at the top of the central feed.
 */
const CreatorComponent = () => {
    const { state } = useAppContext();
    const t = useTranslator(state.language)
    return (
        <SectionCard className="mb-6">
            <div className="flex items-start gap-4">
                <UserAvatar user={state.user} />
                <textarea
                    placeholder={t('collaboration.creator.placeholder')}
                    className="w-full bg-muted border border-border rounded-lg p-3 h-24 resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                />
            </div>
            <div className="flex justify-between items-center mt-4">
                <div className="flex items-center gap-2">
                    <Index variant="secondary" className="!p-2" title={t('collaboration.creator.addImage')}>
                        <Icon name="Image" />
                    </Index>
                    <Index variant="secondary" className="!p-2" title={t('collaboration.creator.addPoll')}>
                        <Icon name="ListChecks" />
                    </Index>
                    <Index variant="secondary" className="!p-2" title={t('collaboration.creator.mentionTeam')}>
                        <Icon name="Users" />
                    </Index>
                </div>
                <Index variant="primary">{t('actions.post')}</Index>
            </div>
        </SectionCard>
    );
};

export default CreatorComponent;