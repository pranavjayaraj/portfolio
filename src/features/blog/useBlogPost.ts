import { useState, useCallback } from 'react';
import type { BlogPost } from '../../types';

interface BlogPostState {
  selectedPost: BlogPost | null;
  selectPost: (post: BlogPost) => void;
  clearPost: () => void;
}

export function useBlogPost(): BlogPostState {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const selectPost = useCallback((post: BlogPost) => {
    setSelectedPost(post);
  }, []);

  const clearPost = useCallback(() => {
    setSelectedPost(null);
  }, []);

  return { selectedPost, selectPost, clearPost };
}
