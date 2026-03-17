import { createContext, useState, useContext, useEffect } from 'react';
import { likeAPI } from '../lib/api';

const LikesContext = createContext();

export function LikesProvider({ children }) {
  const [likes, setLikes] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLikes = async () => {
      try {
        const token = localStorage.getItem('auth_token');
        if (token) {
          try {
            const likesData = await likeAPI.getAll();
            const likesMap = {};
            const recipes = likesData.data || likesData;
            (Array.isArray(recipes) ? recipes : []).forEach(recipe => {
              likesMap[recipe.id] = true;
            });
            setLikes(likesMap);
          } catch (error) {
            // If it's a session expired error, just skip loading likes
            if (error.message && error.message.includes('Session expired')) {
              console.warn('Session expired, skipping likes load');
            } else {
              console.error('Failed to fetch likes:', error);
            }
          }
        }
      } finally {
        setLoading(false);
      }
    };
    fetchLikes();
  }, []);

  const toggleLike = async (recipeId) => {
    try {
      await likeAPI.toggle(recipeId);
      setLikes(prev => ({
        ...prev,
        [recipeId]: !prev[recipeId]
      }));
    } catch (error) {
      console.error('Failed to toggle like:', error);
    }
  };

  const isLiked = (recipeId) => {
    return likes[recipeId] || false;
  };

  return (
    <LikesContext.Provider value={{ likes, toggleLike, isLiked, loading }}>
      {children}
    </LikesContext.Provider>
  );
}

export function useLikes() {
  const context = useContext(LikesContext);
  if (!context) {
    throw new Error('useLikes must be used within LikesProvider');
  }
  return context;
}
