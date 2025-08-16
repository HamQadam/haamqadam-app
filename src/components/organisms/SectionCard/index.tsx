"use client";

import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import React from 'react';

// پراپ‌های کامپوننت حالا هم children و هم section را می‌پذیرند
type SectionCardProps = {
    children?: React.ReactNode;
    section?: {
        id: string;
        title: string;
        content: string;
    };
};

const SectionCard = ({ children, section }: SectionCardProps) => {
    const { state } = useAppContext();

    return (
        <div className="section-card">
            {state.user?.role === 'admin' && (
                <div className="absolute top-4 left-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button title="جابجایی"><Icon name="GripVertical" /></button>
                    <button title="ویرایش"><Icon name="Pencil" /></button>
                    <button title="حذف"><Icon name="Trash2" /></button>
                </div>
            )}

            {/* بررسی می‌کنیم که کدام نوع محتوا ارسال شده است */}
            {section ? (
                // اگر section وجود داشت، عنوان و محتوای آن را نمایش می‌دهیم
                <>
                    <h2 className="text-3xl font-bold mb-4">{section.title}</h2>
                    <div
                        className="prose prose-inver dark:prose-invert max-w-none text-lg leading-relaxed text-secondary"
                        dangerouslySetInnerHTML={{ __html: section.content }}
                    />
                </>
            ) : (
                // در غیر این صورت، children را نمایش می‌دهیم
                children
            )}
        </div>
    );
};

export default SectionCard;