// Using a library like lucide-react is recommended for production apps,
// but for this example, we'll create a simple dynamic icon component.
// 1. npm install lucide-react
// 2. Create the component:

import { icons, LucideProps } from 'lucide-react';

interface IconProps extends LucideProps {
    name: keyof typeof icons;
}

const Icon = ({ name, ...props }: IconProps) => {
    const LucideIcon = icons[name];

    if (!LucideIcon) {
        return null; // Or return a default icon
    }

    return <LucideIcon {...props} />;
};

export default Icon;