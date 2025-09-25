// --- Content Management Subsystem ---

import {ApiDescriptor, ApiResponse} from "@/lib/apiClient";
import {Post} from "@/types";

/**
 * @description Creates a new post.
 */
export const CreatePostAPI: ApiDescriptor<Partial<Post>, ApiResponse<Post>> = {
    service: 'CORE',
    path: '/content/posts',
    method: 'POST',
};

/**
 * @description Fetches a list of posts with optional filters.
 */
export const GetPostsAPI: ApiDescriptor<{ postType?: string; parentEntityId?: string }, ApiResponse<Post[]>> = {
    service: 'CORE',
    path: '/content/posts',
    method: 'GET',
    useQuery: true,
};

/**
 * @description Fetches a single post by its ID.
 */
export const GetPostAPI: ApiDescriptor<{ id: string }, ApiResponse<Post>> = {
    service: 'CORE',
    path: '/content/posts/:id',
    method: 'GET',
};

/**
 * @description Updates an existing post.
 */
export const UpdatePostAPI: ApiDescriptor<{ id: string; data: Partial<Post> }, ApiResponse<Post>> = {
    service: 'CORE',
    path: '/content/posts/:id',
    method: 'PUT',
};

/**
 * @description Deletes a post.
 */
export const DeletePostAPI: ApiDescriptor<{ id: string }, ApiResponse<void>> = {
    service: 'CORE',
    path: '/content/posts/:id',
    method: 'DELETE',
};

/**
 * @description Adds a comment to an entity.
 */
export const AddCommentAPI: ApiDescriptor<Partial<Comment>, ApiResponse<Comment>> = {
    service: 'CORE',
    path: '/content/comments',
    method: 'POST',
};

/**
 * @description Fetches comments for a specific entity.
 */
export const GetCommentsAPI: ApiDescriptor<{ parentEntityId: string; parentEntityType: string }, ApiResponse<Comment[]>> = {
    service: 'CORE',
    path: '/content/comments',
    method: 'GET',
    useQuery: true,
};

/**
 * @description Uploads a file. The request body should be FormData.
 */
export const UploadFileAPI: ApiDescriptor<FormData, ApiResponse<{ fileId: string; fileUrl: string }>> = {
    service: 'CORE',
    path: '/files/upload',
    method: 'POST',
};

/**
 * @description Downloads a file.
 */
export const DownloadFileAPI: ApiDescriptor<{ id: string }, Blob> = {
    service: 'CORE',
    path: '/files/download/:id',
    method: 'GET',
};