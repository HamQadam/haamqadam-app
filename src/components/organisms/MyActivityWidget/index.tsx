import {useAppContext} from "@/context/AppContext";
import SectionCard from "@/components/organisms/SectionCard";
import Icon from "@/components/atoms/Icon";
import {motion} from "framer-motion";

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
};

/**
 * @name MyActivityWidget
 * @description A personalized feed summarizing only the current user's recent activities,
 * reinforcing a sense of personal progress.
 */
export const MyActivityWidget = ({ items }: { items: any[] }) => {
    const { t } = useAppContext();
    const getIconForType = (type: string) => {
        switch (type) {
            case 'TASK_COMPLETED': return 'CircleCheck';
            case 'KUDOS_RECEIVED': return 'Sparkles';
            case 'COMMENT_ADDED': return 'MessageSquare';
            default: return 'History';
        }
    };
    return (
        <SectionCard>
            <h3 className="text-xl font-bold mb-4">{t('dashboard.myActivity.title')}</h3>
            <ul className="space-y-4">
                {items.map((item, index) => (
                    <motion.li key={index} variants={itemVariants} className="flex items-start gap-3">
                        <Icon name={getIconForType(item.type)} className="w-5 h-5 text-primary mt-1" />
                        <p className="text-muted-foreground text-sm">{item.title || item.message}</p>
                    </motion.li>
                ))}
            </ul>
        </SectionCard>
    );
};
