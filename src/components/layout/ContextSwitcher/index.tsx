"use client";
import { useAppContext } from '@/context/AppContext';
import Icon from '../../atoms/Icon';
import {I18nString} from "@/types";

const ContextSwitcher = () => {
    const { t, state } = useAppContext();

    // In a real app, this list would be fetched from an API
    const availableContexts = [
        { type: 'MY_WORKSPACE', id: null, name: { en: 'My Workspace', fa: 'فضای کار من', ar: 'مساحة العمل الخاصة بي' } },
        { type: 'PROJECT', id: 'proj-1', name: { en: 'Project Alpha', fa: 'پروژه آلفا', ar: 'مشروع ألفا' } },
    ];

    return (
        <div className="relative">
            <button className="flex items-center gap-2 p-2 rounded-lg bg-bg-tertiary">
                <Icon name="Users" className="w-5 h-5 text-primary" />
                <span className="font-bold">{state.activeContext.name[state.language as keyof I18nString]}</span>
                <Icon name="ChevronsUpDown" className="w-4 h-4 text-text-secondary" />
            </button>
            {/* Dropdown logic would be implemented here */}
        </div>
    );
};

export default ContextSwitcher;