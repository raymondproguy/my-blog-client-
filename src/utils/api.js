import axios from 'axios';

const API_BASE_URL = '/api';

export const api = {
  // Get all posts
  getPosts: async (category = null) => {
    const url = category ? `${API_BASE_URL}/posts/category/${category}` : `${API_BASE_URL}/posts`;
    const response = await axios.get(url);
    return response.data;
  },

  // Get single post by slug
  getPostBySlug: async (slug) => {
    const response = await axios.get(`${API_BASE_URL}/posts/${slug}`);
    return response.data;
  },

  // Create new post
  createPost: async (postData) => {
    const response = await axios.post(`${API_BASE_URL}/posts`, postData);
    return response.data;
  },

  // Health check
  healthCheck: async () => {
    const response = await axios.get(`${API_BASE_URL}/health`);
    return response.data;
  }
};
