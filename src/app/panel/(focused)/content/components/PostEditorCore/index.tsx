// src/components/organisms/PostEditorCore/index.tsx (New Component)

/**
 * @file Post Editor Core
 * @description A reusable and controlled component for editing post title and content.
 * This is the lightweight version of the editor.
 * @version 1.0.0
 */
"use client";

import { useAppContext } from "@/context/AppContext";
import ProseEditor from '@/app/panel/(focused)/content/components/ProseEditor';
// For a better UX, you can use a library like 'react-textarea-autosize'
import TextareaAutosize from 'react-textarea-autosize';
import {useTranslator} from "@/lib/useTranslator";

interface PostEditorCoreProps {
    title: string;
    content: string;
    onTitleChange: (newTitle: string) => void;
    onContentChange: (newContent: string) => void;
}

const PostEditorCore = ({ title, content, onTitleChange, onContentChange }: PostEditorCoreProps) => {
    const { state: {language} } = useAppContext();
    const t = useTranslator(language)

    return (
        <div className="max-w-4xl mx-auto">
            <TextareaAutosize
                value={title}
                onChange={(e) => onTitleChange(e.target.value)}
                placeholder={t('content.titlePlaceholder')}
                className="w-full text-4xl font-black bg-transparent focus:outline-none resize-none mb-6"
                minRows={1}
            />
            <ProseEditor content={content} onChange={onContentChange} />
        </div>
    );
};

export default PostEditorCore;