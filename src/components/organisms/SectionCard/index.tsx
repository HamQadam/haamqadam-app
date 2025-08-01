"use client";

import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";

type Section = {
    id: string;
    title: string;
    content: string;
};

type SectionCardProps = {
    section: Section;
};

const SectionCard = ({ section }: SectionCardProps) => {
    const { state } = useAppContext();

    return (
        // به جای className، از استایل خطی برای تست استفاده می‌کنیم
        <div
            className="border border-border rounded-3xl p-10 transition-colors relative group"
            style={{
                backgroundColor: 'rgba(22, 27, 34, 0.8)', // رنگ اصلی شما از v0
                backdropFilter: 'blur(10px)'
            }}
        >
            {state.user?.role === 'admin' && (
                <div className="absolute top-4 left-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="bg-tertiary border border-border rounded-full w-10 h-10 flex items-center justify-center hover:bg-secondary hover:text-primary" title="جابجایی">
                        <Icon name="GripVertical" />
                    </button>
                    <button className="bg-tertiary border border-border rounded-full w-10 h-10 flex items-center justify-center hover:bg-secondary hover:text-primary" title="ویرایش">
                        <Icon name="Pencil" />
                    </button>
                    <button className="bg-tertiary border border-border rounded-full w-10 h-10 flex items-center justify-center hover:bg-secondary text-red-500" title="حذف">
                        <Icon name="Trash2" />
                    </button>
                </div>
            )}

            <h2 className="text-3xl font-extrabold mb-5">{section.title}</h2>

            <div
                className="prose prose-invert max-w-none text-lg leading-relaxed text-foreground/80"
                dangerouslySetInnerHTML={{ __html: section.content }}
            />
        </div>
    );
};

export default SectionCard;