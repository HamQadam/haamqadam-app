// src/app/panel/content/editor/[postId]/page.tsx (The Final Container)

"use client";
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Post } from '@/types';
import PostEditorPage from '../../components/PostEditorPage.presentational';

const PostEditorContainer = () => {
    const router = useRouter();
    const params = useParams();
    const postId = params.postId as string;
    const isNewPost = postId === 'new';

    // --- STATE MANAGEMENT (To be moved to a hook) ---
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [status, setStatus] = useState<Post['status']>('DRAFT');
    const [featuredImage, setFeaturedImage] = useState<string | null>(null); // Stores a URL for preview
    const [imageFile, setImageFile] = useState<File | null>(null); // Stores the actual file for upload

    useEffect(() => {
        if (!isNewPost) {
            // In a real app, fetch post data from API
            // const post = await apiClient.get(`/posts/${postId}`);
            // For now, use mock data:
            setTitle("عنوان پست موجود");
            setContent("<p>این محتوای یک پست است که از قبل وجود داشته.</p>");
            setStatus("PUBLISHED");
        }
    }, [isNewPost, postId]);

    // --- EVENT HANDLERS ---
    const handleSave = () => {
        const postData = { title, content, status, imageFile };
        console.log("Saving post:", postData);
        // Logic to either create or update post via API
        // if (isNewPost) { apiClient.post('/posts', postData); }
        // else { apiClient.put(`/posts/${postId}`, postData); }
        router.push('/panel/content');
    };

    const handleFeaturedImageChange = (file: File) => {
        setImageFile(file);
        // Create a temporary URL for image preview
        const previewUrl = URL.createObjectURL(file);
        setFeaturedImage(previewUrl);
    };

    const handlers = {
        handleSave,
        handleBack: () => router.push('/panel/content'),
        handleTitleChange: setTitle,
        handleContentChange: setContent,
        handleStatusChange: setStatus,
        handleFeaturedImageChange,
    };

    const postData = { title, content, status, featuredImage };

    return <PostEditorPage postData={postData} isNewPost={isNewPost} handlers={handlers} />;
};

export default PostEditorContainer;