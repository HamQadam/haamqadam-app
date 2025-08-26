/**
 * @file src/components/atoms/Button/index.tsx
 * @version 3.0.0
 * @description A fully theme-aware and standardized button component for the Ham-Qadam project.
 * It leverages the classes defined in globals.css for consistent styling.
 */

import React from 'react';

// ============================================================================
// SECTION: Component Props Interface
// ============================================================================

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    /**
     * @description The visual style of the button.
     * 'primary': For high-emphasis actions.
     * 'secondary': For medium-emphasis actions.
     * 'special': For primary, conversion-focused actions, featuring unique animations.
     * @default 'secondary'
     */
    variant?: 'primary' | 'secondary' | 'special';
    /**
     * @description Optional icon to display inside the button.
     */
    icon?: React.ReactNode;
    /**
     * @description The content of the button.
     */
    children: React.ReactNode;
}

// ============================================================================
// SECTION: Main Component
// ============================================================================

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ variant = 'secondary', icon, children, className, ...props }, ref) => {
        const baseClasses = "btn"; // Base class from globals.css

        const variantClasses = {
            primary: 'btn-primary',
            secondary: 'btn-secondary',
            special: 'btn-special',
        };

        const combinedClassName = [
            baseClasses,
            variantClasses[variant],
            className
        ].filter(Boolean).join(' ');

        return (
            <button ref={ref} className={combinedClassName} {...props}>
                {icon && <span className="me-2">{icon}</span>}
                {children}
            </button>
        );
    }
);

Button.displayName = 'Button';

export default Button;