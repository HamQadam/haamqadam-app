// src/components/molecules/InstallBanner/index.tsx

/**
 * @file PWA Install Banner Component
 * @version 1.0.0
 * @description A theme-aware, animated, and dismissible banner to prompt users to install the PWA.
 * It is designed to be non-intrusive and align with the Ham-Qadam UI philosophy.
 */
'use client';

import { motion } from 'framer-motion';
import { useAppContext } from '@/context/AppContext';
import Icon from '@/components/atoms/Icon';
import Button from '@/components/atoms/Button/Button';

interface InstallBannerProps {
    /**
     * Function to trigger the installation prompt.
     */
    onInstall: () => void;
    /**
     * Function to dismiss the banner.
     */
    onDismiss: () => void;
}

const InstallBanner = ({ onInstall, onDismiss }: InstallBannerProps) => {
    const { t } = useAppContext();

    return (
        <motion.div
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="install-banner"
        >
            <div className="install-banner-content">
                <Icon name="Download" className="w-8 h-8 text-primary" />
                <div className="text-center md:text-start">
                    <h3 className="font-bold text-foreground">{t('pwa.install_title')}</h3>
                    <p className="text-sm text-muted-foreground">{t('pwa.install_description')}</p>
                </div>
            </div>
            <div className="install-banner-actions">
                <Button variant="special" onClick={onInstall}>
                    {t('pwa.install_button')}
                </Button>
                <button
                    onClick={onDismiss}
                    aria-label={t('pwa.dismiss_button') as string}
                    className="p-2 rounded-full hover:bg-muted transition-colors"
                >
                    <Icon name="X" className="w-5 h-5 text-muted-foreground" />
                </button>
            </div>
        </motion.div>
    );
};

export default InstallBanner;