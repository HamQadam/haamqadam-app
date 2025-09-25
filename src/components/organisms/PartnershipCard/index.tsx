import {Partnership, PartnershipStatus} from "@/types";
import {useAppContext} from "@/context/AppContext";
import {motion} from "framer-motion";
import SectionCard from "@/components/organisms/SectionCard";
import UserAvatar from "@/components/atoms/UserAvatar";
import Button from "@/components/atoms/Button/Button";
import {useTranslator} from "@/lib/useTranslator";

const PartnershipCard = ({ partnership }: { partnership: Partnership }) => {
    const { state } = useAppContext();
    const t = useTranslator(state.language);

    const getStatusChipClass = (status: PartnershipStatus) => {
        const map = { ACTIVE: 'role-tag-success', PENDING: 'role-tag-warning', REJECTED: 'role-tag-destructive' };
        return map[status] || 'role-tag-info';
    };

    return (
        <motion.div layout variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } }} exit={{ opacity: 0, scale: 0.9 }} className="h-full">
            <SectionCard className="h-full flex flex-col">
                <div className="flex justify-between items-start">
                    <h3 className="font-bold text-lg text-foreground">{partnership.ventureName?.[state.language]}</h3>
                    <div className={`role-tag ${getStatusChipClass(partnership.status)}`}>{t(`partnerships.statusValues.${partnership.status}`)}</div>
                </div>
                <div className="flex-grow my-4 border-y border-border py-4">
                    <div className="text-sm font-semibold text-muted-foreground mb-2">{t('partnerships.partner')}</div>
                    {/* Simplified for demo */}
                    <div className="flex items-center gap-3"><UserAvatar user={null} /><span className="font-medium text-card-foreground">تیم نوآوران</span></div>
                </div>
                <div className="flex items-center justify-end">
                    <Button variant="secondary">{t('partnerships.viewDetails')}</Button>
                </div>
            </SectionCard>
        </motion.div>
    );
};

export default PartnershipCard;