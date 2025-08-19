/**
 * @file Reset Password Page.
 * Allows a user to set a new password using a token from their email.
 * @version 1.0.0
 */

"use client";

import { useState, useEffect, FormEvent } from 'react';
import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import Link from "next/link";
import { useSearchParams, useRouter } from 'next/navigation';

const ResetPasswordPage = () => {
    const { t, apiClient } = useAppContext();
    const router = useRouter();
    const searchParams = useSearchParams();

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        // Extract token from URL on component mount
        const urlToken = searchParams.get('token');
        if (urlToken) {
            setToken(urlToken);
        } else {
            setError('توکن بازیابی در آدرس یافت نشد.');
        }
    }, [searchParams]);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (password !== confirmPassword) {
            setError('رمزهای عبور با یکدیگر مطابقت ندارند.');
            return;
        }
        if (!token) {
            setError('توکن بازیابی نامعتبر است.');
            return;
        }

        setError('');
        setIsLoading(true);

        try {
            await apiClient.resetPassword({ token, password });
            setIsSuccess(true);
        } catch (apiError: any) {
            setError(apiError.message || 'خطایی در بازیابی رمز عبور رخ داد.');
        } finally {
            setIsLoading(false);
        }
    };

    if (isSuccess) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center p-4">
                <div className="login-card text-center">
                    <Icon name="CheckCircle" className="mx-auto h-12 w-12 text-green-400" />
                    <h1 className="text-3xl font-bold mt-4">رمز عبور تغییر کرد</h1>
                    <p className="mt-2 text-foreground/80">رمز عبور شما با موفقیت تغییر یافت. اکنون می‌توانید با رمز جدید وارد شوید.</p>
                    <Link href="/login" className="special-button mt-6 inline-block">
                        رفتن به صفحه ورود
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
                    <h1 className="text-3xl font-bold mt-4">{t('auth.resetPassword')}</h1>
                    <p className="mt-2 text-foreground/80">رمز عبور جدید خود را وارد کنید.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <input
                        name="password"
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="form-input"
                        placeholder="رمز عبور جدید"
                    />
                    <input
                        name="confirmPassword"
                        type="password"
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="form-input"
                        placeholder="تکرار رمز عبور جدید"
                    />
                    {error && <p className="text-red-500 text-sm">{error}</p>}
                    <button type="submit" disabled={isLoading || !token} className="primary-button w-full">
                        {isLoading ? <Icon name="Loader" className="animate-spin mx-auto" /> : 'تغییر رمز عبور'}
                    </button>
                </form>
            </div>
        </main>
    );
};

export default ResetPasswordPage;