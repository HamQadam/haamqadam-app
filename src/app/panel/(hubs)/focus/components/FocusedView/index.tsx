import {FocusModuleId, focusModules} from "@/config/focusModules";
import {useAppContext} from "@/context/AppContext";
import {motion} from "framer-motion";
import Icon from "@/components/atoms/Icon";
import {useTranslator} from "@/lib/useTranslator";

/**
 * @name FocusedView
 * @description The main workspace view, which renders the selected module and provides a header for switching focus.
 */
const FocusedView = ({ activeModuleId, onExitFocus }: { activeModuleId: FocusModuleId; onExitFocus: () => void }) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)
    const ActiveModule = focusModules.find(m => m.id === activeModuleId)?.component;
    const activeModuleInfo = focusModules.find(m => m.id === activeModuleId);

    if (!ActiveModule || !activeModuleInfo) return null; // Should not happen

    return (
        <motion.div
            className="w-full h-full flex flex-col"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
        >
            <header className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <Icon name={activeModuleInfo.icon} className="w-8 h-8 text-primary" />
                    <div>
                        <p className="text-sm text-muted-foreground">{t('focus.focusedOn')}</p>
                        <h1 className="text-3xl font-bold">{t(activeModuleInfo.titleKey)}</h1>
                    </div>
                </div>
                <button
                    onClick={onExitFocus}
                    className="flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
                >
                    <Icon name="LayoutGrid" className="w-5 h-5" />
                    <span>{t('focus.changeFocus')}</span>
                </button>
            </header>
            <div className="flex-grow">
                <ActiveModule />
            </div>
        </motion.div>
    );
};

export default FocusedView;