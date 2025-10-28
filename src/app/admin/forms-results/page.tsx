"use client";

import { useState, useEffect } from 'react';
import { useAppContext } from "@/context/AppContext";
import LoadingComponent from '../../../components/organisms/share/LoadingComponent';
import SectionCard from '../../../components/organisms/cards/SectionCard';
import UserAvatar from '@/components/atoms/UserAvatar';
import {useTranslator} from "@/lib/useTranslator";

interface Submission {
    id: string;
    formKey: string;
    user: { fullName: { fa: string }, profilePictureUrl: string } | null;
    formData: Record<string, any>;
    createdAt: string;
}

const formTypes = [
    { key: 'hamaqaz-registration', title: 'Hamaqaz Registration' },
    { key: 'hamaqaz-professionals', title: 'Hamaqaz Professionals' },
    { key: 'feedback', title: 'User Feedback' },
];

const AdminFormsPage = () => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);
    const [selectedForm, setSelectedForm] = useState<string>('');
    const [submissions, setSubmissions] = useState<Submission[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (!selectedForm) {
            setSubmissions([]);
            return;
        }

        const fetchSubmissions = async () => {
            setIsLoading(true);
            try {
                // const {data} = await apiClient.getFormSubmissions(selectedForm);
                // setSubmissions(data);
            } catch (error) {
                console.error("Failed to fetch submissions:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchSubmissions();
    }, [selectedForm]);

    const renderValue = (value: any) => {
        if (typeof value === 'boolean') return value ? 'Yes' : 'No';
        if (typeof value === 'object' && value !== null) return JSON.stringify(value);
        return String(value);
    };

    return (
        <div>
            <h1 className="text-4xl font-black mb-8">{t('forms.admin_title')}</h1>

            <SectionCard>
                <div className="mb-6">
                    <label className="input-label">{t('forms.admin_select')}</label>
                    <select
                        value={selectedForm}
                        onChange={(e) => setSelectedForm(e.target.value)}
                        className="form-input mt-1"
                    >
                        <option value="" disabled>Select a form...</option>
                        {formTypes.map(form => (
                            <option key={form.key} value={form.key}>{form.title}</option>
                        ))}
                    </select>
                </div>

                {isLoading ? <LoadingComponent /> : (
                    <div className="space-y-4">
                        {submissions.length > 0 ? submissions.map(sub => (
                            <div key={sub.id} className="bg-muted/50 p-4 rounded-lg border border-border">
                                <div className="flex justify-between items-center mb-3 pb-3 border-b border-border">
                                    <div className="flex items-center gap-2">
                                        {sub.user ? (
                                            <>
                                                <UserAvatar user={sub.user as any} size="sm" />
                                                <span className="font-bold">{sub.user.fullName.fa}</span>
                                            </>
                                        ) : (
                                            <span className="text-muted-foreground italic">{t('forms.admin_anonymous')}</span>
                                        )}
                                    </div>
                                    <span className="text-xs text-muted-foreground">
                                        {new Date(sub.createdAt).toLocaleString('fa-IR')}
                                    </span>
                                </div>
                                <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-sm">
                                    {Object.entries(sub.formData).map(([key, value]) => (
                                        <div key={key} className="flex">
                                            <dt className="w-1/3 font-semibold text-muted-foreground">{key}:</dt>
                                            <dd className="w-2/3 text-foreground">{renderValue(value)}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        )) : (
                            <p className="text-center text-muted-foreground py-8">{t('forms.admin_noSubmissions')}</p>
                        )}
                    </div>
                )}
            </SectionCard>
        </div>
    );
};

export default AdminFormsPage;