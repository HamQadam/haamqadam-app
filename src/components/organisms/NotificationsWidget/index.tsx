import {useAppContext} from "@/context/AppContext";
import SectionCard from "@/components/organisms/SectionCard";
import {motion} from "framer-motion";

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
};

/**
 * @name NotificationsWidget
 * @description A compact summary of the most important unread notifications.
 */
export const NotificationsWidget = ({ items }: { items: any[] }) => {
    const { t } = useAppContext();
    return (
        <SectionCard>
            <h3 className="text-xl font-bold mb-4">{t('dashboard.notifications.title')}</h3>
            <div className="space-y-3">
                {items.map((item, index) => (
                    <motion.div key={index} variants={itemVariants} className="p-3 bg-primary/10 rounded-lg text-sm font-semibold text-primary">
                        {item.text}
                    </motion.div>
                ))}
            </div>
        </SectionCard>
    );
};