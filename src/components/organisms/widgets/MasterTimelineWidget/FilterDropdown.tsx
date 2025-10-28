// src/components/widgets/UniversalTimeline/FilterDropdown.tsx
import { Fragment } from 'react';
import { Menu, MenuButton, MenuItem, MenuItems, Transition } from '@headlessui/react';
// import { useTranslator } from '@/lib/useTranslator';
// import { useAppContext } from '@/context/AppContext';
import Icon from '@/components/atoms/Icon';
import { cn } from '@/lib/utils';

interface DropdownOption {
    id: string;
    name: string;
}

interface FilterDropdownProps {
    label: string;
    options: DropdownOption[];
    selected: string;
    onChange: (id: string) => void;
}

export const FilterDropdown = ({ options, selected, onChange }: FilterDropdownProps) => {
    // const { state: { language } } = useAppContext();
    // const t = useTranslator(language);

    const selectedOption = options.find(opt => opt.id === selected) || options[0];

    return (
        <Menu as="div" className="relative inline-block text-left">
            <div>
                <MenuButton className="inline-flex w-full justify-center items-center gap-x-1.5 rounded-md bg-background px-3 py-2 text-sm font-semibold text-foreground shadow-sm ring-1 ring-inset ring-border hover:bg-muted">
                    {selectedOption.name}
                    <Icon name="ChevronDown" className="h-4 w-4 text-muted-foreground" />
                </MenuButton>
            </div>

            <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
            >
                <MenuItems className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-popover shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                    <div className="py-1">
                        {options.map((option) => (
                            <MenuItem key={option.id}>
                                {({ active }) => (
                                    <button
                                        onClick={() => onChange(option.id)}
                                        className={cn(
                                            'w-full text-left flex justify-between items-center px-4 py-2 text-sm',
                                            active ? 'bg-muted text-foreground' : 'text-muted-foreground'
                                        )}
                                    >
                                        {option.name}
                                        {selected === option.id && <Icon name="Check" className="h-4 w-4" />}
                                    </button>
                                )}
                            </MenuItem>
                        ))}
                    </div>
                </MenuItems>
            </Transition>
        </Menu>
    );
};