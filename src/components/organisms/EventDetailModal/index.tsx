/**
 * @file Event Detail/Create Modal
 * @description Refactored to use the new generic Modal component for flawless rendering.
 * @version 2.0.0
 */
"use client";
import { useState, useEffect } from 'react';
import { useAppContext } from "@/context/AppContext";
import { Event, UserSummary } from '@/types';
import Icon from '@/components/atoms/Icon';
import UserAvatar from '@/components/atoms/UserAvatar';
import Modal from '@/components/organisms/Modal'; // <-- ایمپورت کامپوننت جدید
import Link from 'next/link';

type EventDetailModalProps = {
    isOpen: boolean;
    onClose: () => void;
    onSave: (event: Event) => void;
    eventInfo: Partial<Event> | null;
};

// ... (Mock Data remains the same)

const EventDetailModal = ({ isOpen, onClose, onSave, eventInfo }: EventDetailModalProps) => {
    const { t } = useAppContext();
    const [title, setTitle] = useState('');
    const [attendees, setAttendees] = useState<UserSummary[]>([]);

    useEffect(() => {
        if (eventInfo) {
            setTitle(eventInfo.title?.fa || '');
            setAttendees((eventInfo as Event).attendees || []);
        } else {
            setTitle('');
            setAttendees([]);
        }
    }, [eventInfo]);

    const handleSave = () => {
        const newEvent: Event = {
            id: eventInfo?.id || `evt-${Date.now()}`,
            title: { fa: title, en: title, ar: title },
            start: eventInfo?.start,
            end: eventInfo?.end,
            attendees: attendees,
        } as any;
        onSave(newEvent);
        onClose();
    };

    const modalTitle = eventInfo?.id ? 'ویرایش رویداد' : 'ایجاد رویداد جدید';

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={modalTitle}>
            {/* The content of the modal goes directly here */}
            <div className="p-6 space-y-4 overflow-y-auto">
                <div>
                    <label className="input-label">عنوان رویداد</label>
                    <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="form-input mt-1" />
                </div>
                <div>
                    <label className="input-label">دعوت اعضا</label>
                    <div className="flex flex-wrap gap-2 p-2 border border-border rounded-lg mt-1">
                        {attendees.map(att => (
                            <div key={att.id} className="flex items-center gap-1 bg-muted p-1 rounded">
                                <UserAvatar user={att} size="sm" />
                                <span className="text-sm">{att.fullName.fa}</span>
                            </div>
                        ))}
                        <button className="flex items-center justify-center w-8 h-8 rounded-full bg-muted hover:bg-primary/20 transition-colors">
                            <Icon name="Plus" className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            <footer className="px-6 py-4 bg-muted/50 flex justify-between items-center border-t border-border">
                {eventInfo?.id && (
                    <Link href="#" className="text-sm text-primary hover:underline">
                        مشاهده صفحه رویداد
                    </Link>
                )}
                <div className="flex gap-2 ms-auto">
                    <button onClick={onClose} className="btn-secondary">لغو</button>
                    <button onClick={handleSave} className="btn-primary">ذخیره</button>
                </div>
            </footer>
        </Modal>
    );
};

export default EventDetailModal;