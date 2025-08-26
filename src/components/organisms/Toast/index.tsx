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

    // CHANGED: Replaced hardcoded type classes with theme-aware role-tag classes.
    // The base styling is now managed by the 'role-tag' class itself.
    const typeClasses = {
        success: 'role-tag-success',
        error: 'role-tag-destructive', // Mapped 'error' to 'destructive' for consistency
        warn: 'role-tag-warning',
        info: 'role-tag-info',
    };

    const baseClasses = "w-full max-w-xs p-4 text-sm font-medium shadow-lg role-tag";
    const animationClass = isExiting ? 'animate-fadeOut' : 'animate-fadeIn';

    return (
        <div className={`${baseClasses} ${typeClasses[type]} ${animationClass}`}>
            <span>{message}</span>
        </div>
    );
}