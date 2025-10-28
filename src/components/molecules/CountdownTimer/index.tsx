"use client";

import { useState, useEffect } from 'react';
import { useAppContext } from '@/context/AppContext';
import {useTranslator} from "@/lib/useTranslator";

interface CountdownTimerProps {
    targetDate: string;
    onComplete?: () => void;
}

const CountdownTimer = ({ targetDate, onComplete }: CountdownTimerProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)

    const calculateTimeLeft = () => {
        const difference = +new Date(targetDate) - +new Date();
        let timeLeft = {};

        if (difference > 0) {
            timeLeft = {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60),
            };
        } else {
            if (onComplete) onComplete();
        }
        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setTimeout(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearTimeout(timer);
    });

    const timerComponents: { value: number | undefined, label: string }[] = [
        { value: (timeLeft as any).days, label: t('time.days') },
        { value: (timeLeft as any).hours, label: t('time.hours') },
        { value: (timeLeft as any).minutes, label: t('time.minutes') },
        { value: (timeLeft as any).seconds, label: t('time.seconds') },
    ];

    return (
        <div
            dir="ltr"
            className="grid grid-cols-2 sm:flex sm:justify-center gap-4 md:gap-8 text-center  place-items-center"
        >
            {timerComponents.map(({ value, label }) =>
                    value !== undefined ? (
                        <div
                            key={label}
                            className="flex flex-col items-center justify-center bg-card-foreground/5 p-4 rounded-lg w-24"
                        >
                            <span className="text-4xl md:text-5xl font-bold text-primary tabular-nums">
                              {String(value).padStart(2, "0")}
                            </span>
                            <span className="text-sm text-muted-foreground mt-1 uppercase tracking-wider">
                              {label}
                            </span>
                        </div>
                    ) : null
            )}
        </div>

    );
};

export default CountdownTimer;