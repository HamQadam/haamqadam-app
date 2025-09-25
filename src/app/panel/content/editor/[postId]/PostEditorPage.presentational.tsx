// src/app/panel/content/editor/[postId]/PostEditorPage.presentational.tsx (New Component)

import { useAppContext } from '@/context/AppContext';
import Button from '@/components/atoms/Button/Button';
import Icon from '@/components/atoms/Icon';
import PostEditorCore from '@/components/organisms/PostEditorCore';
import PostSettingsSidebar from '@/components/organisms/PostSettingsSidebar';
import { Post } from '@/types';
import {useTranslator} from "@/lib/useTranslator";

// Define props for the Presentational Page
interface PostEditorPageProps {
    postData: {
        title: string;
        content: string;
        status: Post['status'];
        featuredImage: string | null;
    };
    isNewPost: boolean;
    handlers: {
        handleSave: () => void;
        handleBack: () => void;
        handleTitleChange: (title: string) => void;
        handleContentChange: (content: string) => void;
        handleStatusChange: (status: Post['status']) => void;
        handleFeaturedImageChange: (file: File) => void;
    };
}

const PostEditorPage = ({ postData, isNewPost, handlers }: PostEditorPageProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language);

    return (
        <div className="flex flex-col lg:flex-row gap-8">
            <main className="flex-grow">
                <header className="flex justify-between items-center mb-6">
                    <Button variant="ghost" size="icon" onClick={handlers.handleBack}>
                        <Icon name={t('dir') === 'rtl' ? 'ArrowRight' : 'ArrowLeft'} />
                    </Button>
                    <div className="flex items-center gap-4">
                        <span className="text-sm font-semibold text-muted-foreground">
                            {t('content.statusLabel')}: {t(`content.${postData.status.toLowerCase()}`)}
                        </span>
                        <Button variant="special" iconName="Save" onClick={handlers.handleSave}>
                            {isNewPost ? t('content.createPost') : t('content.saveChanges')}
                        </Button>
                    </div>
                </header>
                <PostEditorCore
                    title={postData.title}
                    content={postData.content}
                    onTitleChange={handlers.handleTitleChange}
                    onContentChange={handlers.handleContentChange}
                />
            </main>
            <PostSettingsSidebar
                status={postData.status}
                featuredImage={postData.featuredImage}
                onStatusChange={handlers.handleStatusChange}
                onFeaturedImageChange={handlers.handleFeaturedImageChange}
            />
        </div>
    );
};

export default PostEditorPage;