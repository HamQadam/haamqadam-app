'use client';

import React from 'react';
import { Toast, ToastProps } from './index';

interface ToastContainerProps {
    toasts: ToastProps[];
}

export function ToastContainer({ toasts }: ToastContainerProps) {
    return (
        <div id="notifier-container">
            {toasts.map((toast) => (
                <Toast key={toast.id} {...toast} />
            ))}
        </div>
    );
}