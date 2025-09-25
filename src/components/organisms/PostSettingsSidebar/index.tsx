// src/components/organisms/PostSettingsSidebar/index.tsx (New Component)

/**
 * @file Post Settings Sidebar
 * @description A controlled component for managing a post's metadata like status, image, and theme.
 * @version 1.0.0
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import { Post } from "@/types";
import { themes } from "@/lib/themes";
import Icon from "@/components/atoms/Icon";
import Select from "@/components/atoms/Select";
import {useTranslator} from "@/lib/useTranslator";

interface PostSettingsSidebarProps {
    status: Post['status'];
    featuredImage: string | null;
    onStatusChange: (newStatus: Post['status']) => void;
    onFeaturedImageChange: (file: File) => void;
    // onThemeChange: (themeId: string) => void; // Example for future use
}

const PostSettingsSidebar = ({ status, featuredImage, onStatusChange, onFeaturedImageChange }: PostSettingsSidebarProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)

    return (
        <aside className="w-full lg:w-80 shrink-0 bg-card border-l border-border p-6 rounded-lg space-y-8">
            {/* Publish Status */}
            <Select
                label={t('content.publishStatus')}
                options={[{ label: 'content.draft', value: 'DRAFT' }, { label: 'content.published', value: 'PUBLISHED' }]}
                value={status}
                onChange={(e) => onStatusChange(e.target.value as Post['status'])}
            />

            {/* Featured Image */}
            <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-2">{t('content.featuredImage')}</h3>
                <label
                    className="w-full h-40 rounded-lg border-2 border-dashed border-border flex items-center justify-center cursor-pointer hover:border-primary transition-colors bg-cover bg-center"
                    style={{ backgroundImage: featuredImage ? `url(${featuredImage})` : 'none' }}
                >
                    {!featuredImage && <Icon name="ImagePlus" className="text-muted-foreground" />}
                    <input
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={(e) => e.target.files && onFeaturedImageChange(e.target.files[0])}
                    />
                </label>
            </div>

            {/* Post Theme (Example) */}
            <Select label={t('content.postTheme')} options={themes.map(th => ({ label: th.nameKey, value: th.id }))} />
        </aside>
    );
};

export default PostSettingsSidebar;