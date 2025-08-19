/**
 * @file Join Request Page.
 * A public form for users to apply for membership in a project or team.
 * @version 1.0.0
 */

"use client";

import { useState, FormEvent } from 'react';
import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";

const JoinPage = () => {
    const { t, apiClient } = useAppContext();
    const [formData, setFormData] = useState({ name: '', contact: '', skills: '', message: '' });
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsLoading(true);
        try {
            // In a real app, you'd get the target project/team ID from URL params or a default
            await apiClient.createMembershipRequest({
                ...formData,
                targetEntityType: 'PROJECT',
                targetEntityId: 'default-project-id' // Replace with dynamic ID
            });
            setIsSubmitted(true);
        } catch (error) {
            console.error("Join request failed:", error);
        } finally {
            setIsLoading(false);
        }
    };

    if (isSubmitted) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center p-4">
                <div className="login-card text-center">
                    <Icon name="CheckCircle" className="mx-auto h-12 w-12 text-green-400" />
                    <h1 className="text-3xl font-bold mt-4">درخواست ارسال شد</h1>
                    <p className="mt-2 text-foreground/80">درخواست شما با موفقیت ثبت شد و پس از بررسی با شما تماس گرفته خواهد شد.</p>
                    <Link href="/" className="font-semibold hover:underline text-primary transition mt-6 block">بازگشت به صفحه اصلی</Link>
                </div>
            </main>
        );
    }

    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-4">
            <div className="login-card">
                <div className="text-center">
                    <Icon name="UserPlus" className="mx-auto h-12 w-12 text-primary" />
                    <h1 className="text-3xl font-bold mt-4">{t('joinPage.formTitle', { ns: 'fa' })}</h1>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <input name="name" required onChange={(e) => setFormData({...formData, name: e.target.value})} className="form-input" placeholder={t('joinPage.fullName', { ns: 'fa' })} />
                    <input name="contact" required onChange={(e) => setFormData({...formData, contact: e.target.value})} className="form-input" placeholder={t('joinPage.contactInfo', { ns: 'fa' })} />
                    <input name="skills" required onChange={(e) => setFormData({...formData, skills: e.target.value})} className="form-input" placeholder={t('joinPage.skillsPlaceholder', { ns: 'fa' })} />
                    <textarea name="message" onChange={(e) => setFormData({...formData, message: e.target.value})} className="form-input h-24" placeholder={t('joinPage.yourMessage', { ns: 'fa' })}></textarea>
                    <button type="submit" disabled={isLoading} className="primary-button w-full">
                        {isLoading ? <Icon name="Loader" className="animate-spin mx-auto" /> : t('joinPage.submitRequest', { ns: 'fa' })}
                    </button>
                </form>
            </div>
        </main>
    );
};

export default JoinPage;