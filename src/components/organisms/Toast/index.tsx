'use client';

import React, { useEffect, useState } from 'react';

export type ToastProps = {
    id: number;
    message: string;
    type?: 'success' | 'error' | 'warn' | 'info';
    duration?: number;
    onDismiss: () => void;
};

export function Toast({ message, type = 'success', duration = 4000, onDismiss }: ToastProps) {
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsExiting(true);
        }, duration);

        return () => clearTimeout(timer);
    }, [duration]);

    useEffect(() => {
        if (isExiting) {
            const timer = setTimeout(onDismiss, 300); // Corresponds to fadeOut animation duration
            return () => clearTimeout(timer);
        }
    }, [isExiting, onDismiss]);

    const baseClasses = "flex w-full max-w-xs items-center rounded-lg p-4 text-sm font-medium shadow-lg";

    const typeClasses = {
        success: 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300',
        error: 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300',
        warn: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/50 dark:text-yellow-300',
        info: 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300',
    };

    const animationClass = isExiting ? 'animate-fadeOut' : 'animate-fadeIn';

    return (
        <div className={`${baseClasses} ${typeClasses[type]} ${animationClass}`}>
            <span>{message}</span>
        </div>
    );
}