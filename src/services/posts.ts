import { fetchWithFallback } from './api';
import { Post } from '../types/api';
import { mockPosts } from '../mocks/posts';

export interface GetPostsParams {
  page?: number;
  limit?: number;
  keyword?: string;
  // Can add other filters here
}

export const getPosts = async (params?: GetPostsParams): Promise<{ data: Post[], total: number }> => {
  // If we were passing params to real backend:
  // const query = new URLSearchParams(params as any).toString();
  // return fetchWithFallback(`/posts?${query}`, { data: mockPosts, total: mockPosts.length });
  
  // For mock, just return all for now or slice if pagination requested
  const limit = params?.limit || 100;
  const page = params?.page || 1;
  const offset = (page - 1) * limit;
  
  const paginatedData = mockPosts.slice(offset, offset + limit);

  return fetchWithFallback<{ data: Post[], total: number }>('/posts', { data: paginatedData, total: mockPosts.length });
};
