/**
 * @file User Management Page (Admin).
 * Allows administrators to view, search, and manage all users in the system.
 * @version 1.0.0
 */

"use client";

import { useEffect, useState } from 'react';
import { useAppContext } from "@/context/AppContext";
import { User } from '@/types';
import Icon from '@/components/atoms/Icon';
import LoadingComponent from '@/components/organisms/LoadingComponent';

const AdminUsersPage = () => {
    const { apiClient } = useAppContext();
    const [users, setUsers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // const fetchUsers = async () => {
        //     try {
        //         // This is a protected admin route
        //         const userList = await apiClient.listUsers() as User[];
        //         setUsers(userList);
        //     } catch (error) {
        //         console.error("Failed to fetch users:", error);
        //     } finally {
        //         setIsLoading(false);
        //     }
        // };
        // fetchUsers();
        setUsers([
            { id: '1', fullName: { fa: 'کاربر ادمین', en: 'Admin User', ar: '' }, email: 'admin@example.com', role: 'admin', accountStatus: 'ACTIVE' },
            { id: '2', fullName: { fa: 'کاربر تستی', en: 'Test User', ar: '' }, email: 'test@example.com', role: 'member', accountStatus: 'PENDING_VERIFICATION' },
        ] as User[]);
        setIsLoading(false);
    }, [apiClient]);

    if (isLoading) return <LoadingComponent />;

    return (
        <div>
            <h1 className="text-4xl font-black mb-8">مدیریت کاربران</h1>
            <div className="bg-bg-secondary rounded-2xl p-4">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="border-b border-border-color text-sm text-text-secondary">
                        <tr>
                            <th className="p-4">نام کامل</th>
                            <th className="p-4">ایمیل</th>
                            <th className="p-4 text-center">نقش</th>
                            <th className="p-4 text-center">وضعیت</th>
                            <th className="p-4 text-right">اقدامات</th>
                        </tr>
                        </thead>
                        <tbody>
                        {users.map(user => (
                            <tr key={user.id} className="border-b border-border-color hover:bg-bg-tertiary/50">
                                <td className="p-4 font-bold">{user.fullName.fa}</td>
                                <td className="p-4 text-text-secondary">{user.email}</td>
                                <td className="p-4 text-center">{user.role}</td>
                                <td className="p-4 text-center">{user.accountStatus}</td>
                                <td className="p-4 text-right">
                                    <button className="p-2 rounded-md hover:bg-bg-tertiary"><Icon name="Pen" className="w-5 h-5" /></button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminUsersPage;