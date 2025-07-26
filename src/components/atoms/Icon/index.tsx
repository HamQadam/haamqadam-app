"use client";
// --- components/ui/Icon.tsx ---
// A client component wrapper for the lucide-react library to render icons dynamically by name.
import { icons, LucideProps } from 'lucide-react';

interface IconProps extends LucideProps {
    name: keyof typeof icons;
}

const Index = ({ name, color, size, className, ...props }: IconProps) => {
    const LucideIcon = icons[name];

    if (!LucideIcon) {
        // Fallback icon or null if the requested icon name doesn't exist
        return <icons.CircleAlert color="red" size={size} />;
    }

    return <LucideIcon color={color} size={size} className={className} {...props} />;
};

export default Index;