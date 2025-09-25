'use client';

import React from 'react';
import { Toast, ToastProps } from './index';

interface ToastContainerProps {
    toasts: ToastProps[];
}

export function ToastContainer({ toasts }: ToastContainerProps) {
    return (
        <div id="notifier-container" className="fixed top-6 right-6 z-[1000] flex flex-col gap-3">
            {toasts.map((toast) => (
                <Toast key={toast.id} {...toast} />
            ))}
        </div>
    );
}