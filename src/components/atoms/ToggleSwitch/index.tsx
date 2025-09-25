// src/components/atoms/ToggleSwitch/index.tsx (New Component)

/**
 * @file ToggleSwitch Component
 * @description A simple, reusable boolean toggle switch.
 * @version 1.0.0
 */
"use client";

import {useAppContext} from "@/context/AppContext";
import {useTranslator} from "@/lib/useTranslator";

interface ToggleSwitchProps {
    enabled: boolean;
    setEnabled: (enabled: boolean) => void;
}

const ToggleSwitch = ({ enabled, setEnabled }: ToggleSwitchProps) => {
    const {state: {language}} = useAppContext()
    const t = useTranslator(language)

    return <button
        type="button"
        role="switch"
        aria-checked={enabled}
        onClick={() => setEnabled(!enabled)}
        className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${enabled ? 'bg-primary' : 'bg-muted'}`}
    >
        <span
            aria-hidden="true"
            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${enabled ? `${t('dir') === 'rtl' ? '-' : ''}translate-x-5` : 'translate-x-0'}`}
        />
    </button>
};

export default ToggleSwitch;