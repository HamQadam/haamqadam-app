import {FocusModuleId, focusModules} from "@/config/focusModules";
import {useAppContext} from "@/context/AppContext";
import {motion} from "framer-motion";
import SectionCard from "../../../../../../components/organisms/cards/SectionCard";
import Icon from "@/components/atoms/Icon";
import {useTranslator} from "@/lib/useTranslator";


/**
 * @name ModuleSelector
 * @description The initial view of the Focus Hub, displaying a grid of selectable modules.
 */
const ModuleSelector = ({ onSelectModule }: { onSelectModule: (id: FocusModuleId) => void }) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.5 } }}
        >
            <header className="text-center mb-12">
                <h1 className="text-4xl font-black">{t('focus.title')}</h1>
                <p className="mt-3 text-lg text-muted-foreground">{t('focus.subtitle')}</p>
            </header>
            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                initial="hidden"
                animate="visible"
                variants={{
                    visible: { transition: { staggerChildren: 0.07 } }
                }}
            >
                {focusModules.map((module) => (
                    <motion.div
                        key={module.id}
                        variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                        whileHover={{ scale: 1.03 }}
                        className="h-full"
                    >
                        <SectionCard
                            onClick={() => onSelectModule(module.id)}
                            className="h-full flex flex-col items-center justify-center text-center p-8 cursor-pointer group hover:border-primary"
                        >
                            <div className="p-4 bg-primary/10 rounded-full mb-4">
                                <Icon name={module.icon} className="w-10 h-10 text-primary" />
                            </div>
                            <h2 className="text-2xl font-bold text-foreground">{t(module.titleKey)}</h2>
                            <p className="text-muted-foreground mt-2 group-hover:text-foreground/80 transition-colors">
                                {t(module.descriptionKey)}
                            </p>
                        </SectionCard>
                    </motion.div>
                ))}
            </motion.div>
        </motion.div>
    );
};

export default ModuleSelector;