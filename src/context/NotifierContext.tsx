'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { ToastProps } from '../components/organisms/share/Toast';
import {ToastContainer} from "@/components/organisms/share/Toast/ToastContainer";

type ToastOptions = Omit<ToastProps, 'id' | 'onDismiss'>;

export interface NotifierContextType {
    show: (options: ToastOptions) => void;
}

const NotifierContext = createContext<NotifierContextType | undefined>(undefined);

export const NotifierProvider = ({ children }: { children: React.ReactNode }) => {
    const [toasts, setToasts] = useState<ToastProps[]>([]);

    const show = useCallback(({ message, type = 'success', duration = 4000 }: ToastOptions) => {
        const id = Date.now();
        const newToast: ToastProps = {
            id,
            message,
            type,
            duration,
            onDismiss: () => dismiss(id),
        };
        setToasts((prevToasts) => [...prevToasts, newToast]);
    }, []);

    const dismiss = (id: number) => {
        setToasts((prevToasts) => prevToasts.filter((toast) => toast.id !== id));
    };

    return (
        <NotifierContext.Provider value={{ show }}>
            {children}
            <ToastContainer toasts={toasts} />
        </NotifierContext.Provider>
    );
};

export const useNotifier = (): NotifierContextType => {
    const context = useContext(NotifierContext);
    if (context === undefined) {
        throw new Error('useNotifier must be used within a NotifierProvider');
    }
    return context;
};