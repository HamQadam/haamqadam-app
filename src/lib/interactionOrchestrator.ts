import React from 'react';
import {Step} from "react-joyride";
import {NotifierContextType} from "@/context/NotifierContext";
import {AppState} from "@/types";
import {tourConfig} from "@/config/tours"; // این را بعدا میسازیم

// تعریف وابستگی‌هایی که کلاس ما از AppContext می‌گیرد
interface OrchestratorDependencies {
    router: any; // تایپ دقیق روتر next/navigation
    dispatch: React.Dispatch<any>;
    notifier: NotifierContextType;
    t: (key: string) => string;
    getState: () => AppState; // تابعی برای گرفتن آخرین وضعیت
}

export class InteractionOrchestrator {
    public dependencies: OrchestratorDependencies;
    private navigationStack: { path: string; state?: any }[] = [];


    constructor(dependencies: OrchestratorDependencies) {
        this.dependencies = dependencies;
    }

// --- 1. NAVIGATION API ---
    public startProcess(newPath: string, stateToSave?: any) {
        // ۱. وضعیت فعلی فرم را در AppContext ذخیره کن
        if (stateToSave) {
            this.dependencies.dispatch({ type: 'SAVE_PROCESS_STATE', payload: stateToSave });
        }

        // ۲. مسیر فعلی را برای بازگشت در پشته ذخیره کن
        const currentPath = window.location.pathname;
        this.navigationStack.push({ path: currentPath });

        // ۳. به صفحه جدید برو
        this.dependencies.router.push(newPath);
    }

    public endProcess() {
        const lastProcess = this.navigationStack.pop();
        if (lastProcess) {
            // TODO: Handle restoring state if needed
            this.dependencies.router.push(lastProcess.path);
        } else {
            this.dependencies.router.push('/dashboard'); // Fallback
        }
    }

    // --- 2. NOTIFICATION API (استفاده از notifier موجود) ---
    public showToast(messageKey: string, type: 'success' | 'error' = 'success') {
        this.dependencies.notifier.show({message: this.dependencies.t(messageKey), type});
    }

    // public async confirmAction(messageKey: string): Promise<boolean> {
    //     return this.dependencies.showConfirm(this.dependencies.t(messageKey));
    // }

    // --- HINT & TOUR API ---
    public showHint(target: string, content: string) {
        // برای هینت‌های تکی، یک تور یک مرحله‌ای را فعال می‌کنیم
        this.dependencies.dispatch({
            type: 'START_TOUR',
            payload: {
                run: true,
                steps: [{ target, content, disableBeacon: true }],
                stepIndex: 0
            }
        });
    }

    public navigateTo(path: string) {
        this.dependencies.router.push(path);
    }


    // --- 3. HINT & TOUR API ---
    public startTour(tourId: keyof typeof tourConfig) {
        const tourTemplate = tourConfig[tourId];
        if (!tourTemplate) {
            console.error(`Tour with id "${tourId}" not found.`);
            return;
        }

        // --- بخش کلیدی ---
        // قبل از ارسال به ردیوسر، متن‌ها را ترجمه می‌کنیم
        const translatedSteps = tourTemplate.steps.map(step => ({
            ...step,
            title: this.dependencies.t(step.title as string),
            // تابع t را از وابستگی‌ها فراخوانی می‌کنیم
            content: this.dependencies.t(step.content as string),
        }));

        this.dependencies.dispatch({
            type: 'START_TOUR',
            payload: {
                run: true,
                steps: translatedSteps, // مراحل ترجمه شده را ارسال می‌کنیم
                stepIndex: 0
            }
        });
    }

    // --- متد جدید اضافه شد ---
    public advanceTour(activeTour: { run: boolean; steps: Step[]; stepIndex: number; }) {
        if (activeTour && activeTour.run) {
            const nextStepIndex = activeTour.stepIndex;
            if (nextStepIndex < activeTour.steps.length) {
                this.dependencies.dispatch({
                    type: 'UPDATE_TOUR_STEP',
                    payload: { stepIndex: nextStepIndex }
                });
            }
        }
    }

    public endTour() {
        this.dependencies.dispatch({ type: 'END_TOUR' });
    }

    // --- متد جدید اضافه شد ---
    public hideModal() {
        this.dependencies.dispatch({ type: 'HIDE_MODAL' });
    }

    // --- 4. TEMPLATE API ---
    public showTemplate(templateId: string, data?: any) {
        this.dependencies.dispatch({
            type: 'SHOW_MODAL',
            payload: {
                modalType: 'template',
                modalProps: { templateId, data }
            }
        });
    }
}