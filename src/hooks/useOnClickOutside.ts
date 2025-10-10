'use client'

import { RefObject, useEffect } from 'react';

type AnyEvent = MouseEvent | TouchEvent;

// تغییر کلیدی: ما به صراحت به هوک می‌گوییم که ref می‌تواند null باشد
export function useOnClickOutside(
    ref: RefObject<HTMLElement | null>,
    handler: (event: AnyEvent) => void,
): void {
    useEffect(() => {
        const listener = (event: AnyEvent) => {
            // ref.current می‌تواند null باشد، پس ما آن را بررسی می‌کنیم
            const el = ref?.current;

            if (!el || el.contains(event.target as Node)) {
                return;
            }

            handler(event);
        };

        document.addEventListener('mousedown', listener);
        document.addEventListener('touchstart', listener);

        return () => {
            document.removeEventListener('mousedown', listener);
            document.removeEventListener('touchstart', listener);
        };
    }, [ref, handler]);
}