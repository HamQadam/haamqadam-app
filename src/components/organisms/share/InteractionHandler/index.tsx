'use client';

import { useState, useEffect, useMemo } from 'react';
import { useAppContext } from '@/context/AppContext';
import { Toaster } from 'react-hot-toast';
import Joyride, { CallBackProps, STATUS, ACTIONS, EVENTS, Locale } from 'react-joyride';
import {TourStep} from "@/config/tours";
import {waitForElement} from "@/lib/domUtils";
import {useTranslator} from "@/lib/useTranslator";

export function InteractionHandler() {
    // تابع t را از کانتکست می‌گیریم
    const { state, dispatch, interaction } = useAppContext();
    const t = useTranslator(state.language)
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    // --- بخش کلیدی جدید: موتور اجرایی تور ---
    // --- موتور اجرایی تور (نسخه ارتقا یافته) ---
    useEffect(() => {
        const { run, steps, stepIndex } = state.activeTour;

        if (!run) return;

        const currentStep = steps[stepIndex] as TourStep | undefined;
        if (!currentStep) return;

        // اگر مرحله نیاز به انتظار برای المان دارد...
        if (currentStep.action === 'AWAIT_CLICK' && currentStep.waitForElement) {
            console.log(`Tour Engine: Waiting for element "${currentStep.waitForElement}"...`);

            // از تابع جدیدمان استفاده می‌کنیم
            waitForElement(currentStep.waitForElement).then(() => {

                // --- THIS IS THE CHANGE ---
                // Instead of calling interaction.advanceTour(), we dispatch directly.
                // This removes the orchestrator from the equation for this test.
                console.log('Element found. Dispatching state update directly...');
                dispatch({
                    type: 'UPDATE_TOUR_STEP',
                    payload: { stepIndex: state.activeTour.stepIndex + 1 }
                });
                // -------------------------

            });
        }
        // وابستگی‌ها را ساده‌تر می‌کنیم تا فقط به ایندکس فعلی حساس باشد
    }, [state.activeTour.stepIndex, state.activeTour.run]);


    // از useMemo استفاده می‌کنیم تا آبجکت ترجمه‌ها فقط در صورت تغییر زبان دوباره ساخته شود
    const joyrideLocale: Locale = useMemo(() => ({
        back: t('joyride.back'),
        close: t('joyride.close'),
        last: t('joyride.last'),
        next: t('joyride.next'),
        skip: t('joyride.skip'),
        nextLabelWithProgress: t('joyride.nextLabelWithProgress', {}),
    }), [t]);

    if (!isMounted) {
        return null;
    }

    const handleJoyrideCallback = async (data: CallBackProps) => {
        const { action, index, status, type } = data;

        if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status as any) || action === ACTIONS.CLOSE) {
            interaction.endTour();
            return;
        }

        // Handle simple "Next" / "Back" clicks for informational steps
        if ((type === EVENTS.STEP_AFTER || type === EVENTS.TOOLTIP) && (action === ACTIONS.NEXT || action === ACTIONS.PREV)) {
            const newIndex = index + (action === ACTIONS.NEXT ? 1 : -1);
            dispatch({
                type: 'UPDATE_TOUR_STEP',
                payload: { stepIndex: newIndex }
            });
        }


    };

    if (!isMounted) {
        return null;
    }

    return (
        <>
            <Toaster position="bottom-center" />
            <Joyride
                continuous
                showProgress
                showSkipButton
                run={state.activeTour?.run || false}
                steps={state.activeTour?.steps || []}
                stepIndex={state.activeTour?.stepIndex || 0}
                callback={handleJoyrideCallback}
                // پراپ locale برای ترجمه دکمه‌ها اضافه شد
                locale={joyrideLocale}
                styles={{
                    options: {
                        primaryColor: '#6366f1',
                        textColor: '#333',
                        overlayColor: 'rgba(0, 0, 0, 0.6)',
                        zIndex: 10000,
                    },
                    tooltip: { backgroundColor: '#fff', borderRadius: '8px' },
                    buttonNext: { backgroundColor: '#6366f1', borderRadius: '4px', color: 'white' },
                    buttonClose: { color: '#555' },
                    buttonBack: { color: '#555' }
                }}
            />
            {/*{state.activeModal && (*/}
            {/*    <div className="modal-overlay">*/}
            {/*        <div className="modal-content">*/}
            {/*            /!* ترجمه عنوان مودال *!/*/}
            {/*            <h2>{t('modal.title', { type: state.activeModal.modalType })}</h2>*/}
            {/*            <pre>{JSON.stringify(state.activeModal.modalProps, null, 2)}</pre>*/}
            {/*            /!* ترجمه دکمه بستن *!/*/}
            {/*            <button onClick={() => interaction.hideModal()}>{t('modal.close')}</button>*/}
            {/*        </div>*/}
            {/*    </div>*/}
            {/*)}*/}
        </>
    );
}