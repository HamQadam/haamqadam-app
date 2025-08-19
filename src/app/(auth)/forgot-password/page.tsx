/**
 * @file Forgot Password Page.
 * Allows a user to request a password reset link.
 * @version 1.0.0
 */

"use client";

import { useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";

const ForgotPasswordPage = () => {
    const { t, apiClient } = useAppContext();
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsLoading(true);
        try {
            await apiClient.forgotPassword({ email });
            setIsSubmitted(true);
        } catch (error) {
            console.error("Forgot password request failed:", error);
            // Notifier is handled by apiClient
        } finally {
            setIsLoading(false);
        }
    };

    if (isSubmitted) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center p-4">
                <div className="login-card text-center">
                    <Icon name="MailCheck" className="mx-auto h-12 w-12 text-green-400" />
                    <h1 className="text-3xl font-bold mt-4 text-foreground">ایمیل ارسال شد</h1>
                    <p className="mt-2 text-foreground/80">
                        اگر ایمیل وارد شده صحیح باشد، لینک بازیابی رمز عبور برای شما ارسال خواهد شد.
                    </p>
                    <Link href="/login" className="font-semibold hover:underline text-primary transition mt-6 block">
                        بازگشت به صفحه ورود
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-4">
            <div className="login-card">
                <div className="text-center">
                    <Icon name="KeyRound" className="mx-auto h-12 w-12 text-primary" />
                    <h1 className="text-3xl font-bold mt-4 text-foreground">{t('auth.forgotPassword')}</h1>
                    <p className="mt-2 text-foreground/80">ایمیل حساب کاربری خود را وارد کنید.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <input
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="form-input"
                        placeholder={t('auth.email')}
                    />
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="primary-button w-full"
                    >
                        {isLoading ? <Icon name="Loader" className="animate-spin mx-auto" /> : 'ارسال لینک بازیابی'}
                    </button>
                </form>

                <div className="text-center text-sm text-text-secondary">
                    <Link href="/login" className="font-semibold hover:underline text-primary transition">
                        بازگشت به صفحه ورود
                    </Link>
                </div>
            </div>
        </main>
    );
};

export default ForgotPasswordPage;