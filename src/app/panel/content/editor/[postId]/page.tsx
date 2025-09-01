/**
 * @file Post Editor Page
 * @description A dedicated page for creating and editing posts with advanced features.
 * @version 2.0.0
 */
"use client";
import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';
import Icon from '@/components/atoms/Icon';
import ProseEditor from '@/components/organisms/ProseEditor'; // <-- استفاده از ویرایشگر جدید
import { themes } from '@/lib/themes';

const PostEditorPage = () => {
    const { t } = useAppContext();
    const router = useRouter();
    const params = useParams();
    const isNewPost = params.postId === 'new';

    const [title, setTitle] = useState(isNewPost ? '' : 'معرفی قابلیت‌های جدید پلتفرم');
    const [content, setContent] = useState(isNewPost ? '' : '<h2>این یک عنوان تستی است</h2><p>اینجا محتوای کامل مقاله قرار می‌گیرد.</p>');
    const [status, setStatus] = useState<'DRAFT' | 'PUBLISHED'>('DRAFT');
    const [featuredImage, setFeaturedImage] = useState<string | null>(isNewPost ? null : `https://picsum.photos/seed/${params.postId}/1200/600`);
    const [selectedTheme, setSelectedTheme] = useState('ham-qadam-dark');

    const handleSave = () => {
        console.log({ title, content, status, selectedTheme, featuredImage });
        router.push('/panel/content');
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFeaturedImage(URL.createObjectURL(e.target.files[0]));
        }
    };

    return (
        <div className="flex gap-8">
            {/* Main Editor Area */}
            <main className="flex-grow">
                <header className="flex justify-between items-center mb-6">
                    <button onClick={() => router.push('/panel/content')} className="btn-secondary !p-2 rounded-full">
                        <Icon name="ArrowRight" />
                    </button>
                    <div className="flex items-center gap-4">
                        <span className="text-sm font-semibold text-muted-foreground">وضعیت: {status}</span>
                        <button onClick={handleSave} className="btn-special flex items-center gap-2">
                            <Icon name="Save" className="w-4 h-4" />
                            {isNewPost ? 'ایجاد پست' : 'ذخیره تغییرات'}
                        </button>
                    </div>
                </header>

                <div className="max-w-4xl mx-auto">
                    <textarea
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="عنوان پست..."
                        className="w-full text-4xl font-black bg-transparent focus:outline-none resize-none mb-4"
                        rows={1}
                    />
                    <ProseEditor content={content} onChange={setContent} />
                </div>
            </main>

            {/* Sidebar for Settings */}
            <aside className="w-80 shrink-0 bg-card border-s border-border p-6 space-y-6">
                <div>
                    <h3 className="text-lg font-bold mb-3">انتشار</h3>
                    <select value={status} onChange={(e) => setStatus(e.target.value as any)} className="form-input">
                        <option value="DRAFT">پیش‌نویس</option>
                        <option value="PUBLISHED">منتشر شده</option>
                    </select>
                </div>
                <div>
                    <h3 className="text-lg font-bold mb-3">تصویر شاخص</h3>
                    <label className="w-full h-40 rounded-lg border-2 border-dashed border-border flex items-center justify-center cursor-pointer hover:border-primary transition-colors bg-cover bg-center" style={{ backgroundImage: `url(${featuredImage})` }}>
                        {!featuredImage && <Icon name="ImagePlus" />}
                        <input type="file" className="hidden" onChange={handleImageUpload} />
                    </label>
                </div>
                <div>
                    <h3 className="text-lg font-bold mb-3">تم پست</h3>
                    <select value={selectedTheme} onChange={(e) => setSelectedTheme(e.target.value)} className="form-input">
                        {themes.map(theme => (
                            <option key={theme.id} value={theme.id}>{t(theme.nameKey)}</option>
                        ))}
                    </select>
                </div>
            </aside>
        </div>
    );
};

export default PostEditorPage;