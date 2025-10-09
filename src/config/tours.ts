import type { Step } from 'react-joyride';
import {tourActions} from "@/lib/tourActions";

export interface Tour {
    id: string;
    steps: TourStep[];
}
// --- config/tours.ts ---
export interface TourStep extends Step {
    path?: string; // برای نویگیشن
    // پراپرتی جدید برای تعریف نوع تعامل
    action?: 'AWAIT_CLICK' | 'AWAIT_SELECT';
    // پراپرتی جدید برای تعریف اینکه بعد از اکشن، منتظر چه چیزی باشیم
    waitForElement?: string; // مثلا '#my-modal'
    // پراپرتی جدید برای اجرای یک دستور قبل از نمایش مرحله
    preAction?: () => void | Promise<void>;
    // پراپرتی جدید برای اجرای یک دستور هنگام زدن دکمه "قبلی"
    prevAction?: () => void | Promise<void>;
}

export const tourConfig: { [key: string]: Tour } = {
    modalTour: {
        id: 'modalTour',
        steps: [
            { // مرحله ۱: به کاربر بگو روی دکمه کلیک کند
                target: '#open-modal-btn',
                content: 'برای ادامه، روی این دکمه کلیک کنید تا مودال باز شود.',
                action: 'AWAIT_CLICK', // تور منتظر کلیک کاربر می‌ماند
                waitForElement: '#my-modal', // بعد از کلیک، منتظر این المان می‌ماند
                hideFooter: true, // دکمه بعدی تور را مخفی می‌کنیم
                disableOverlayClose: true,
            },
            { // مرحله ۲: داخل مودال
                target: '#some-element-in-modal',
                content: 'عالی! حالا می‌توانید در داخل مودال ادامه دهید.',
                // تعریف می‌کنیم که دکمه "قبلی" این مرحله چه کاری انجام دهد
                prevAction: tourActions.closeModal, // یک تابع برای بستن مودال
            },
            // ...
        ]
    },
    /**
     * A comprehensive tour for first-time users, guiding them from the main list
     * to creating their first assistant.
     */
    firstAssistantTour: {
        id: 'firstAssistantTour',
        steps: [
            // --- STEP 1: کلیک برای باز کردن مودال ---
            // این مرحله در صفحه لیست دستیارها اجرا می‌شود
            {
                target: '#create-new-assistant-btn',
                content: 'tour.firstAssistant.step1.content.new', // متن راهنما: «برای شروع، روی دکمه "ایجاد دستیار جدید" کلیک کنید.»
                placement: 'bottom',
                disableBeacon: true,

                // --- منطق جدید ---
                action: 'AWAIT_CLICK', // به موتور تور می‌گوییم منتظر کلیک کاربر بماند
                waitForElement: '#template-selection-modal', // و پس از کلیک، منتظر این المان باشد
                spotlightClicks: true,
                disableOverlayClose: true, // از بسته شدن تور با کلیک کاربر جلوگیری می‌کند
                hideFooter: true, // دکمه "بعدی" خود تور را مخفی می‌کند
            },

            // --- STEP 2: معرفی مودال ---
            // این مرحله بعد از باز شدن مودال نمایش داده می‌شود
            {
                target: '#template-selection-modal',
                content: 'tour.firstAssistant.step2.content',

                // --- منطق جدید برای دکمه بازگشت ---
                // اگر کاربر از این مرحله به عقب برگردد، مودال باید بسته شود
                prevAction: tourActions.closeTemplateModal,
            },

            // --- STEP 3: کلیک برای نویگیشن ---
            // این مرحله هنوز داخل مودال است
            {
                target: '#template-selection-modal',
                content: 'tour.firstAssistant.step3.content',
                placement: 'right',

                spotlightClicks: true,
                disableOverlayClose: true,
                // --- منطق جدید ---
                action: 'AWAIT_CLICK', // منتظر کلیک کاربر روی گزینه "شروع از صفر"
                // waitForPath: '/assistants/new', // و پس از کلیک، منتظر تغییر URL به این آدرس می‌ماند
                // disableOverlayClicks: true,
                hideFooter: true,

                // اگر کاربر از صفحه بعد به این مرحله برگردد، این اکشن اجرا می‌شود
                // تا مودال دوباره باز شود
                preAction: tourActions.openTemplateModal,
            },

            // --- STEP 4: معرفی فرم ساخت دستیار ---
            // این مرحله در صفحه جدید اجرا می‌شود
            {
                target: '#assistant-form-basic-tab',
                title: 'tour.firstAssistant.step4.title',
                content: 'tour.firstAssistant.step4.content',
                path: '/assistants/new', // مشخص می‌کند که این مرحله در چه صفحه‌ای است
            },

            // --- مراحل بعدی ساده هستند و فقط اطلاعات نمایش می‌دهند ---
            {
                target: '#assistant-name-input',
                content: 'tour.firstAssistant.step5.content',
                path: '/assistants/new',
            },
            {
                target: '#assistant-prompt-textarea',
                content: 'tour.firstAssistant.step6.content',
                placement: 'top',
                path: '/assistants/new',
            },
            {
                target: '#assistant-form-instructions-tab',
                title: 'tour.firstAssistant.step7.title',
                content: 'tour.firstAssistant.step7.content',
                path: '/assistants/new',
            },
            {
                target: '#add-instruction-btn',
                title: 'tour.firstAssistant.step8.title',
                content: 'tour.firstAssistant.step8.content',
                placement: 'bottom',
                path: '/assistants/new',
            },
            {
                target: 'button[type="submit"]',
                title: 'tour.firstAssistant.step9.title',
                content: 'tour.firstAssistant.step9.content',
                placement: 'top',
                path: '/assistants/new',
            }
        ],
    },
    /**
     * A tour focusing on the advanced configuration tabs within the assistant form.
     */
    advancedSettingsTour: {
        id: 'advancedSettingsTour',
        steps: [
            {
                target: '#assistant-form-knowledge-tab',
                title: 'tour.advanced.step1.title',
                content: 'tour.advanced.step1.content',
            },
            {
                target: '#assistant-form-workflow-tab',
                title: 'tour.advanced.step2.title',
                content: 'tour.advanced.step2.content',
            },
            {
                target: '#assistant-form-rules-tab',
                title: 'tour.advanced.step3.title',
                content: 'tour.advanced.step3.content',
                placement: 'top',
            },
        ],
    },

    /**
     * A micro-tour explaining how to manage (add, edit, reorder) instructions.
     */
    instructionsManagementTour: {
        id: 'instructionsManagementTour',
        steps: [
            {
                target: '#add-instruction-btn',
                content: 'tour.instructions.step1.content',
                placement: 'bottom',
            },
            {
                target: '.instruction-list-item:first-child', // Target the first instruction item
                content: 'tour.instructions.step2.content',
            },
            {
                target: '.instruction-drag-handle:first-child', // Target the drag handle
                content: 'tour.instructions.step3.content',
                placement: 'left',
            },
        ],
    },
};