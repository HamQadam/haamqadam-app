// app/panel/settings/profile/AccountSettings.tsx
"use client";
import { useAppContext } from "@/context/AppContext";
import SectionCard from '@/components/organisms/SectionCard';

const AccountSettings = () => {
    const { t } = useAppContext();

    return (
        <div className="space-y-8">
            {/* Change Password */}
            <SectionCard>
                <h2 className="text-2xl font-bold mb-2">{t('settingsPage.account.changePassword.title')}</h2>
                <p className="text-muted-foreground mb-6">{t('settingsPage.account.changePassword.description')}</p>
                <form className="space-y-4">
                    <div>
                        <label className="input-label">{t('settingsPage.account.changePassword.current')}</label>
                        <input type="password" className="form-input" />
                    </div>
                    <div>
                        <label className="input-label">{t('settingsPage.account.changePassword.new')}</label>
                        <input type="password" className="form-input" />
                    </div>
                    <div>
                        <label className="input-label">{t('settingsPage.account.changePassword.confirm')}</label>
                        <input type="password" className="form-input" />
                    </div>
                    <div className="pt-4 flex justify-end">
                        <button type="submit" className="btn-primary">{t('actions.updatePassword')}</button>
                    </div>
                </form>
            </SectionCard>

            {/* Preferences */}
            <SectionCard>
                <h2 className="text-2xl font-bold mb-2">{t('settingsPage.account.preferences.title')}</h2>
                <p className="text-muted-foreground mb-6">{t('settingsPage.account.preferences.description')}</p>
                <div className="space-y-4">
                    <div>
                        <label className="input-label">{t('settingsPage.account.preferences.language')}</label>
                        <select className="form-input">
                            <option value="fa">فارسی</option>
                            <option value="en">English</option>
                            <option value="ar">العربية</option>
                        </select>
                    </div>
                    <div>
                        <label className="input-label">{t('settingsPage.account.preferences.theme')}</label>
                        {/* A real theme switcher would be here */}
                        <div className="flex gap-4 pt-2">
                            <button className="btn-secondary flex-1">Light</button>
                            <button className="btn-secondary flex-1">Dark</button>
                        </div>
                    </div>
                </div>
            </SectionCard>
        </div>
    );
};
export default AccountSettings;