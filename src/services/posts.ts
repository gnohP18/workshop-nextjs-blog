import { api } from "@/lib/api";

export interface Post {
  id: number;
  title: string;
  body: string;
  tags: string[];
  reactions: {
    likes: number;
    dislikes: number;
  };
  views: number;
  userId: number;
}

export interface PostResponse {
  posts: Post[];
  total: number;
  skip: number;
  limit: number;
}

export const postsService = {
  getPosts: async (skip: number = 0, limit: number = 10): Promise<PostResponse> => {
    return api.get(`/posts?skip=${skip}&limit=${limit}`);
  },

  getPost: async (id: number | string): Promise<Post> => {
    return api.get(`/posts/${id}`);
  },

  searchPosts: async (query: string): Promise<PostResponse> => {
    return api.get(`/posts/search?q=${query}`);
  },
  
  getPostsByTag: async (tag: string): Promise<PostResponse> => {
      return api.get(`/posts/tag/${tag}`);
  }
};
