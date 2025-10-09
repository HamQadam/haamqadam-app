// --- lib/tourActions.ts ---
import { orchestratorManager } from './orchestratorManager';

/**
 * این توابع به عنوان دستورات قابل اجرا از داخل tourConfig استفاده می‌شوند.
 * آنها از orchestratorManager برای دسترسی به نمونه interaction استفاده می‌کنند.
 */
export const tourActions = {
    /**
     * یک اکشن برای باز کردن مودال انتخاب قالب ارسال می‌کند.
     * نیازمند این است که وضعیت باز/بسته بودن مودال در AppContext مدیریت شود.
     */
    openTemplateModal: () => {
        const interaction = orchestratorManager.get();
        interaction.dependencies.dispatch({
            type: 'SHOW_MODAL',
            payload: { modalType: 'templateSelection' }
        });
    },

    /**
     * یک اکشن برای بستن مودال فعال ارسال می‌کند.
     */
    closeTemplateModal: () => {
        const interaction = orchestratorManager.get();
        interaction.hideModal(); // یا dispatch({ type: 'HIDE_MODAL' })
    },

    closeModal: () => {
        // به جای یک متغیر جادویی، از مدیر برای گرفتن نمونه ارکستریتور استفاده می‌کنیم
        const interaction = orchestratorManager.get();
        interaction.hideModal();
    },

    navigateTo: (path: string) => {
        const interaction = orchestratorManager.get();
        interaction.navigateTo(path);
    }
};