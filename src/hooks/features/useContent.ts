import useSWR from 'swr';
import {ApiResponse, Call} from "@/lib/apiClient";
import {
    CreatePostAPI,
    GetPostsAPI,
    GetPostAPI,
    UpdatePostAPI,
    DeletePostAPI,
    AddCommentAPI,
    GetCommentsAPI,
    UploadFileAPI
} from "@/config/api/content";
import { Post, Comment } from "@/types";

const fetcher = (descriptor: any, params?: any) => Call(descriptor, params).then((res: ApiResponse<any>) => res.data);

export const useContent = () => {
    const createPost = async (data: Partial<Post>) => {
        return await Call(CreatePostAPI, {body: data});
    };

    const uploadFile = async (formData: FormData) => {
        return await Call(UploadFileAPI, {body: formData});
    };

    return { actions: { createPost, uploadFile } };
};

export const usePosts = (filters?: { postType?: string; parentEntityId?: string }) => {
    const { data: posts, error, isLoading, mutate } = useSWR(
        [`posts`, JSON.stringify(filters)],
        () => fetcher(GetPostsAPI, { queryParams: filters })
    );

    return { posts, isLoading, isError: error, mutate };
};

export const usePostDetail = (postId: string) => {
    const { data: post, error, isLoading, mutate } = useSWR(
        postId ? [`post`, postId] : null,
        () => fetcher(GetPostAPI, { pathParams: { id: postId } })
    );

    const updatePost = async (data: Partial<Post>) => {
        const res = await Call(UpdatePostAPI, { pathParams: { id: postId }, body: data });
        await mutate();
        return res;
    };

    const deletePost = async () => {
        return await Call(DeletePostAPI, { pathParams: { id: postId } });
    };

    return {
        post,
        isLoading,
        isError: error,
        mutate,
        actions: { updatePost, deletePost }
    };
};

export const useComments = (parentEntityId: string, parentEntityType: string) => {
    const { data: comments, error, isLoading, mutate } = useSWR(
        parentEntityId ? [`comments`, parentEntityId] : null,
        () => fetcher(GetCommentsAPI, { queryParams: { parentEntityId, parentEntityType } })
    );

    const addComment = async (data: Partial<Comment>) => {
        const res = await Call(AddCommentAPI, {body: data});
        await mutate();
        return res;
    };

    return { comments, isLoading, isError: error, mutate, actions: { addComment } };
};