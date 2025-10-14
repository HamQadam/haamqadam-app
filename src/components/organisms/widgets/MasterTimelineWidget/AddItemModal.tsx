// src/components/widgets/UniversalTimeline/AddItemModal.tsx
import { motion } from 'framer-motion';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useTranslator } from '@/lib/useTranslator';
import { useAppContext } from '@/context/AppContext';
import Button from '@/components/atoms/Button';
import Icon from '@/components/atoms/Icon';
import {TimelineItem, TimelineItemType} from "@/types/Timeline";

type Inputs = {
    title: string;
    type: TimelineItemType;
    startDate: string;
    endDate: string;
};

interface AddItemModalProps {
    onClose: () => void;
    onSubmit: (newItem: Omit<TimelineItem, 'id'>) => void;
}

export const AddItemModal = ({ onClose, onSubmit }: AddItemModalProps) => {
    const { register, handleSubmit, formState: { errors } } = useForm<Inputs>();
    const { state: { language } } = useAppContext();
    const t = useTranslator(language);

    const handleFormSubmit: SubmitHandler<Inputs> = (data) => {
        const newItem = {
            title: data.title,
            type: data.type,
            start: new Date(data.startDate),
            end: data.endDate ? new Date(data.endDate) : undefined,
            // You might get this from context or another prop
            timelineId: 'timeline_personal',
        };
        onSubmit(newItem);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 50 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="bg-card rounded-lg shadow-xl w-full max-w-md p-6"
            >
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold">{t('timeline.modal.title')}</h3>
                    <Button variant="ghost" size="icon" onClick={onClose}>
                        <Icon name="X" />
                    </Button>
                </div>
                <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
                    {/* Form fields would go here: Title, Type, Start Date, End Date */}
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-muted-foreground">{t('timeline.modal.itemTitle')}</label>
                        <input id="title" {...register('title', { required: true })} className="input mt-1 block w-full" />
                        {errors.title && <span className="text-xs text-destructive">{t('validation.required')}</span>}
                    </div>
                    <div>
                        <label htmlFor="type" className="block text-sm font-medium text-muted-foreground">{t('timeline.modal.itemType')}</label>
                        <select id="type" {...register('type')} className="input mt-1 block w-full">
                            <option value="TASK">Task</option>
                            <option value="EVENT">Event</option>
                            <option value="MILESTONE">Milestone</option>
                        </select>
                    </div>
                    {/* Add date pickers for startDate and endDate */}
                    <div className="flex justify-end gap-2 pt-4">
                        <Button type="button" variant="secondary" onClick={onClose}>{t('common.cancel')}</Button>
                        <Button type="submit" variant="primary">{t('common.create')}</Button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};