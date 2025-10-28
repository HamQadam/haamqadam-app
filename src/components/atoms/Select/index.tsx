"use client";

import { SelectHTMLAttributes, forwardRef } from "react";
import { FieldError } from "react-hook-form";
import { useAppContext } from "@/context/AppContext";
import Icon from "../Icon";
import {useTranslator} from "@/lib/useTranslator"; // Make sure the path to your Icon component is correct

// Define the structure for each option in the select dropdown
export type SelectOption = {
    label: string; // This will be the translation key, e.g., 'forms.feedbackType_bug'
    value: string | number;
};

// Define the props for our custom Select component
interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
    label: string; // The translation key for the label
    options: SelectOption[];
    error?: FieldError;
    // We don't need to explicitly pass register; we'll spread its props.
}

/**
 * A themed, reusable select component compatible with react-hook-form and i18n.
 */
const Select = forwardRef<HTMLSelectElement, SelectProps>(
    ({ label, options, error, name, ...props }, ref) => {
        const { state: {language} } = useAppContext();
        const t = useTranslator(language)

        return (
            <div className="w-full">
                {/* Label for the select input */}
                <label htmlFor={name} className="input-label">
                    {t(label)}
                </label>

                {/* Wrapper to position the select and the icon */}
                <div className="relative mt-1">
                    <select
                        id={name}
                        name={name}
                        ref={ref}
                        className={`form-input pr-10 ${error ? 'border-destructive' : 'border-border'}`}
                        {...props}
                    >
                        {/* You can add a default placeholder option if needed */}
                        {/* <option value="" disabled>Select an option...</option> */}

                        {options.map((option) => (
                            <option key={option.value} value={option.value}>
                                {t(option.label)}
                            </option>
                        ))}
                    </select>

                    {/* Custom dropdown arrow icon */}
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                        <Icon name="ChevronDown" className="h-5 w-5 text-muted-foreground" />
                    </div>
                </div>

                {/* Display error message if it exists */}
                {error && (
                    <p className="mt-1 text-sm text-destructive">{error.message}</p>
                )}
            </div>
        );
    }
);

Select.displayName = "Select"; // for better debugging

export default Select;