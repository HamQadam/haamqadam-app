// src/components/atoms/Button/Button.tsx (Refactored)

/**
 * @file Button Component
 * @version 5.0.0
 * @description A highly versatile and theme-aware button component with multiple
 * variants and sizes, built upon a standardized set of CSS classes.
 */

import React from 'react';
import Icon from '@/components/atoms/Icon';
import { IconName } from '@/components/atoms/Icon';

// ============================================================================
// SECTION: Component Props Interface
// ============================================================================

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    /**
     * @description The visual style of the button.
     * @default 'secondary'
     */
    variant?: 'primary' | 'secondary' | 'special' | 'destructive' | 'outline' | 'ghost' | 'link';

    /**
     * @description The size of the button.
     * @default 'default'
     */
    size?: 'default' | 'sm' | 'lg' | 'icon';

    /**
     * @description Optional icon name from lucide-react.
     */
    iconName?: IconName;

    /**
     * @description The content of the button. Can be empty for icon-only buttons.
     */
    children?: React.ReactNode;
}

// ============================================================================
// SECTION: Main Component
// ============================================================================

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({
         variant = 'secondary',
         size = 'default',
         iconName,
         children,
         className,
         ...props
     }, ref) => {

        // --- Class Lookups ---
        const baseClasses = 'btn'; // A new base class for all common styles

        const variantClasses = {
            primary: 'btn-primary',
            secondary: 'btn-secondary',
            special: 'btn-special',
            destructive: 'btn-destructive',
            outline: 'btn-outline',
            ghost: 'btn-ghost',
            link: 'btn-link',
        };

        const sizeClasses = {
            default: 'btn-default-size',
            sm: 'btn-sm-size',
            lg: 'btn-lg-size',
            icon: 'btn-icon-size',
        };

        // --- Icon Styling ---
        const iconSizeClass = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
        // Add margin only if there is text content next to the icon
        const iconMarginClass = children ? 'me-2' : '';

        // --- Combine all classes ---
        const combinedClassName = [
            baseClasses,
            variantClasses[variant],
            sizeClasses[size],
            className
        ].filter(Boolean).join(' ');

        return (
            <button ref={ref} className={combinedClassName} {...props}>
                {iconName && <Icon name={iconName} className={`${iconSizeClass} ${iconMarginClass}`} />}
                {children}
            </button>
        );
    }
);

Button.displayName = 'Button';

export default Button;