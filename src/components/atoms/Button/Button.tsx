/**
 * @file src/components/atoms/Button/index.tsx
 * @version 4.0.0
 * @description A fully standardized button component that directly leverages the powerful,
 * theme-aware classes defined in globals.css, including the 'special' variant
 * for primary conversion actions.
 */

import React from 'react';
import Icon from '@/components/atoms/Icon';

// ============================================================================
// SECTION: Component Props Interface
// ============================================================================

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    /**
     * @description The visual style of the button, corresponding to classes in globals.css.
     * @default 'secondary'
     */
    variant?: 'primary' | 'secondary' | 'special';
    /**
     * @description Optional icon name from lucide-react to display before the text.
     */
    iconName?: React.ComponentProps<typeof Icon>['name'];
    /**
     * @description The content of the button.
     */
    children: React.ReactNode;
}

// ============================================================================
// SECTION: Main Component
// ============================================================================

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ variant = 'secondary', iconName, children, className, ...props }, ref) => {

        const variantClasses = {
            primary: 'btn-primary',
            secondary: 'btn-secondary',
            special: 'btn-special',
        };

        // This combines the base class from the variant with any additional classes passed in.
        const combinedClassName = [
            variantClasses[variant],
            className
        ].filter(Boolean).join(' ');

        return (
            <button ref={ref} className={combinedClassName} {...props}>
                {iconName && <Icon name={iconName} className="w-5 h-5 me-2" />}
                {children}
            </button>
        );
    }
);

Button.displayName = 'Button';

export default Button;