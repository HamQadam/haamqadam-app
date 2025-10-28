/**
 * @file Account Settings Tab
 * @description Contains forms for changing password and application preferences.
 * @version 2.0.0
 */
"use client";
import { useAppContext } from "@/context/AppContext";
import SectionCard from '../../../../../components/organisms/cards/SectionCard';
import LanguageSwitcher from '@/components/layout/LanguageSwitcher';
import ThemeSwitcher from '@/components/organisms/theme/ThemeSwitcher';
import Button from '@/components/atoms/Button';
import {useTranslator} from "@/lib/useTranslator";

const AccountSettings = () => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);

    return (
        <div className="space-y-8">
            <SectionCard>
                <h2 className="text-2xl font-bold mb-2">{t('settingsPage.account.changePassword.title')}</h2>
                <p className="text-muted-foreground mb-6">{t('settingsPage.account.changePassword.description')}</p>
                <form className="space-y-4 w-full" onSubmit={e => e.preventDefault()}>
                    <div>
                        <label className="input-label">{t('settingsPage.account.changePassword.current')}</label>
                        <input type="password" className="form-input mt-1" />
                    </div>
                    <div>
                        <label className="input-label">{t('settingsPage.account.changePassword.new')}</label>
                        <input type="password" className="form-input mt-1" />
                    </div>
                    <div>
                        <label className="input-label">{t('settingsPage.account.changePassword.confirm')}</label>
                        <input type="password" className="form-input mt-1" />
                    </div>
                    <div className="pt-4 flex justify-end">
                        <Button type="submit" variant="primary">{t('actions.updatePassword')}</Button>
                    </div>
                </form>
            </SectionCard>

            <SectionCard>
                <h2 className="text-2xl font-bold mb-2">{t('settingsPage.account.preferences.title')}</h2>
                <p className="text-muted-foreground mb-6">{t('settingsPage.account.preferences.description')}</p>
                <div className="space-y-6 w-full">
                    <div className="flex items-center justify-between">
                        <label className="input-label font-semibold">{t('settingsPage.account.preferences.language')}</label>
                        <div className="w-48">
                            <LanguageSwitcher />
                        </div>
                    </div>
                    <div className="flex items-center justify-between">
                        <label className="input-label font-semibold">{t('settingsPage.account.preferences.theme')}</label>
                        <ThemeSwitcher variant="compact" />
                    </div>
                </div>
            </SectionCard>
        </div>
    );
};
export default AccountSettings;