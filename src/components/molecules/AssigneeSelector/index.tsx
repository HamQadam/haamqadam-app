/**
 * @file Assignee Selector Popover
 * @description A robust, accessible, and theme-aware popover for searching and selecting a user.
 * Refactored to use Headless UI for superior positioning and accessibility.
 * @version 2.0.0
 */
"use client";

import { Fragment, useState } from 'react';
import { Listbox, Transition } from '@headlessui/react';
import { useAppContext } from "@/context/AppContext";
import { UserSummary } from '@/types';
import Icon from '@/components/atoms/Icon';
import UserAvatar from '@/components/atoms/UserAvatar';
import {useTranslator} from "@/lib/useTranslator";

type AssigneeSelectorProps = {
    allMembers: UserSummary[];
    currentAssignee: UserSummary | null;
    onSelect: (assignee: UserSummary | null) => void;
};

const AssigneeSelector = ({ allMembers, currentAssignee, onSelect }: AssigneeSelectorProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)
    const [query, setQuery] = useState('');

    const filteredMembers =
        query === ''
            ? allMembers
            : allMembers.filter((member) =>
                member.fullName.fa?.toLowerCase().includes(query.toLowerCase()) ||
                member.fullName.en?.toLowerCase().includes(query.toLowerCase())
            );

    return (
        <Listbox value={currentAssignee} onChange={onSelect}>
            <div className="relative w-full">
                <Listbox.Button className="relative flex items-center gap-2 p-2 bg-muted rounded-lg hover:bg-muted/80 w-full text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    {currentAssignee ? (
                        <UserAvatar user={currentAssignee} size="sm" />
                    ) : (
                        <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center">
                            <Icon name="UserPlus" className="w-5 h-5 text-muted-foreground" />
                        </div>
                    )}
                    <span className="font-bold text-foreground truncate">
                        {currentAssignee?.fullName.fa || t('tasks.noAssignee')}
                    </span>
                    <Icon name="ChevronsUpDown" className="w-4 h-4 text-muted-foreground ms-auto" />
                </Listbox.Button>
                <Transition
                    as={Fragment}
                    leave="transition ease-in duration-100"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <Listbox.Options className="absolute bottom-full mb-2 w-full max-h-60 overflow-auto rounded-md bg-card py-1 text-base shadow-lg ring-1 ring-black/5 focus:outline-none sm:text-sm z-dropdown">
                        {/* Search Input */}
                        <div className="p-2 border-b border-border">
                            <input
                                type="text"
                                className="form-input !py-1.5"
                                placeholder={t('actions.search')}
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                            />
                        </div>

                        {/* Unassign Option */}
                        <Listbox.Option
                            className={({ active }) => `relative cursor-pointer select-none py-2 px-3 ${active ? 'bg-muted' : ''}`}
                            value={null}
                        >
                            <div className="flex items-center gap-2 text-destructive">
                                <Icon name="UserX" className="w-5 h-5" />
                                <span className="font-semibold">{t('tasks.unassign')}</span>
                            </div>
                        </Listbox.Option>

                        {/* Member List */}
                        {filteredMembers.map((member) => (
                            <Listbox.Option
                                key={member.id}
                                className={({ active }) => `relative cursor-pointer select-none py-2 px-3 ${active ? 'bg-muted' : ''}`}
                                value={member}
                            >
                                {({ selected }) => (
                                    <div className="flex items-center gap-2">
                                        <UserAvatar user={member} size="sm" />
                                        <span className={`block truncate ${selected ? 'font-bold' : 'font-normal'}`}>
                                            {member.fullName.fa}
                                        </span>
                                        {selected ? (
                                            <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-primary">
                                                <Icon name="Check" className="h-5 w-5" aria-hidden="true" />
                                            </span>
                                        ) : null}
                                    </div>
                                )}
                            </Listbox.Option>
                        ))}
                    </Listbox.Options>
                </Transition>
            </div>
        </Listbox>
    );
};

export default AssigneeSelector;