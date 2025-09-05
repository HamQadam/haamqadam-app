import {useAppContext} from "@/context/AppContext";
import SectionCard from "@/components/organisms/SectionCard";
import Icon from "@/components/atoms/Icon";
import Button from "@/components/atoms/Button/Button";
import {motion} from "framer-motion";

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
};

/**
 * @name ActionItemsWidget
 * @description A critical new widget showing items that are awaiting the user's direct action,
 * such as approvals or reviews. This makes the dashboard highly actionable.
 */
export const ActionItemsWidget = ({ items }: { items: any[] }) => {
    const { t } = useAppContext();
    const getIconForType = (type: string) => {
        switch (type) {
            case 'REVIEW_REQUEST': return 'FileCheck';
            case 'EXPENSE_APPROVAL': return 'Banknote';
            default: return 'AlertTriangle';
        }
    };

    return (
        <SectionCard>
            <h2 className="text-2xl font-bold mb-4">{t('dashboard.actionItems.title')}</h2>
            <div className="space-y-3">
                {items.map((item, index) => (
                    <motion.div
                        key={index}
                        variants={itemVariants}
                        className="flex items-center gap-4 p-3 bg-muted/80 rounded-lg"
                    >
                        <Icon name={getIconForType(item.type) as any} className="w-6 h-6 text-warning" />
                        <div className="flex-grow">
                            <p className="font-semibold text-foreground">{item.title}</p>
                            {item.from && <p className="text-sm text-muted-foreground">از طرف: {item.from.fullName.fa}</p>}
                        </div>
                        <Button variant='secondary' className="!py-1 !px-3 !text-xs">{t('actions.view')}</Button>
                    </motion.div>
                ))}
            </div>
        </SectionCard>
    );
};
