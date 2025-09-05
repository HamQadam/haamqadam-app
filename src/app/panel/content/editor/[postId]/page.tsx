/**
 * @file Post Editor Page
 * @description A dedicated page for creating and editing posts, using standardized components.
 * @version 3.0.0
 */
"use client";
import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';
import Icon from '@/components/atoms/Icon';
import ProseEditor from '@/components/organisms/ProseEditor';
import { themes } from '@/lib/themes';
import Button from '@/components/atoms/Button/Button';
import Select from '@/components/atoms/Select';

const PostEditorPage = () => {
    const { t } = useAppContext();
    const router = useRouter();
    const params = useParams();
    const isNewPost = params.postId === 'new';

    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [status, setStatus] = useState<'DRAFT' | 'PUBLISHED'>('DRAFT');
    const [featuredImage, setFeaturedImage] = useState<string | null>(null);

    const handleSave = () => { router.push('/panel/content'); };

    return (
        <div className="flex flex-col lg:flex-row gap-8">
            <main className="flex-grow">
                <header className="flex justify-between items-center mb-6">
                    <Button variant="secondary" className="!p-2 rounded-full" onClick={() => router.push('/panel/content')}>
                        <Icon name={t('dir') === 'rtl' ? 'ArrowRight' : 'ArrowLeft'} />
                    </Button>
                    <div className="flex items-center gap-4">
                        <span className="text-sm font-semibold text-muted-foreground">{t('content.statusLabel')}: {t(`content.${status.toLowerCase()}`)}</span>
                        <Button variant="special" iconName="Save" onClick={handleSave}>
                            {isNewPost ? t('content.createPost') : t('content.saveChanges')}
                        </Button>
                    </div>
                </header>

                <div className="max-w-4xl mx-auto">
                    <textarea value={title} onChange={(e) => setTitle(e.target.value)} placeholder={t('content.titlePlaceholder')} className="w-full text-4xl font-black bg-transparent focus:outline-none resize-none mb-4" rows={1} />
                    <ProseEditor content={content} onChange={setContent} />
                </div>
            </main>

            <aside className="w-full lg:w-80 shrink-0 bg-card border-l border-border p-6 rounded-lg space-y-6">
                <Select label={t('content.publishStatus')} options={[{label: 'content.draft', value: 'DRAFT'}, {label: 'content.published', value: 'PUBLISHED'}]} value={status} onChange={(e) => setStatus(e.target.value as any)} />
                <div>
                    <h3 className="input-label mb-1">{t('content.featuredImage')}</h3>
                    <label className="w-full h-40 rounded-lg border-2 border-dashed border-border flex items-center justify-center cursor-pointer hover:border-primary transition-colors bg-cover bg-center" style={{ backgroundImage: `url(${featuredImage})` }}>
                        {!featuredImage && <Icon name="ImagePlus" />}
                        <input type="file" className="hidden" />
                    </label>
                </div>
                <Select label={t('content.postTheme')} options={themes.map(th => ({ label: th.nameKey, value: th.id }))} />
            </aside>
        </div>
    );
};

export default PostEditorPage;