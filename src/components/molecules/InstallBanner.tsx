// In file: src/components/organisms/InstallBanner/index.tsx (or wherever you place this component)
'use client';

import { motion } from 'framer-motion';
import { useAppContext } from '@/context/AppContext';
import Icon from '@/components/atoms/Icon';
import Button from '@/components/atoms/Button/Button';
import {useTranslator} from "@/lib/useTranslator";

/**
 * @interface InstallBannerProps
 * @description Defines the props for the InstallBanner component.
 * @property {() => void} onInstall - Callback function triggered when the install button is clicked.
 * @property {() => void} onDismiss - Callback function triggered when the dismiss button is clicked.
 */
interface InstallBannerProps {
    onInstall: () => void;
    onDismiss: () => void;
}

/**
 * @name InstallBanner
 * @description A responsive banner component that prompts the user to install the PWA.
 * It displays a stacked layout on mobile and a horizontal layout on desktop.
 * @param {InstallBannerProps} props - The props for the component.
 * @returns {JSX.Element} The rendered InstallBanner component.
 */
const InstallBanner = ({ onInstall, onDismiss }: InstallBannerProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)


    return (
        <motion.div
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            // --- RESPONSIVE STYLING ---
            // Base styles: Fixed position at the bottom, padding, background, border, and shadow.
            // Mobile layout (`flex-col`): Stacks the content and action sections vertically.
            // Desktop layout (`md:flex-row`): Arranges content and actions horizontally for wider screens.
            className="fixed bottom-4 start-4 end-4 md:bottom-5 md:start-auto md:end-5 z-50 p-4 bg-background border border-border shadow-2xl rounded-lg flex flex-col md:flex-row items-center justify-between gap-4 max-w-md md:max-w-none"
        >
            {/* --- Content Section (Icon + Text) --- */}
            <div className="flex items-center gap-4 w-full">
                <Icon name="Download" className="w-8 h-8 text-primary flex-shrink-0" />
                {/* Text alignment is responsive: centered on mobile, left-aligned on desktop. */}
                <div className="text-start md:text-start">
                    <h3 className="font-bold text-foreground">{t('pwa.install_title')}</h3>
                    <p className="text-sm text-muted-foreground">{t('pwa.install_description')}</p>
                </div>
            </div>

            {/* --- Actions Section (Buttons) --- */}
            {/* `w-full md:w-auto`: Takes full width on mobile for larger tap targets, and auto width on desktop. */}
            {/* `flex-shrink-0`: Prevents this container from shrinking when space is limited on desktop. */}
            <div className="flex items-center gap-2 w-full md:w-auto flex-shrink-0">
                {/* The main install button grows to fill the available space on mobile. */}
                <Button variant="special" onClick={onInstall} className="flex-grow">
                    {t('pwa.install_button')}
                </Button>
                <button
                    onClick={onDismiss}
                    aria-label={t('pwa.dismiss_button') as string}
                    className="p-2 rounded-full hover:bg-muted transition-colors flex-shrink-0"
                >
                    <Icon name="X" className="w-5 h-5 text-muted-foreground" />
                </button>
            </div>
        </motion.div>
    );
};

export default InstallBanner;