import { createContext, useState, useContext, useEffect } from 'react';
import { favoriteAPI } from '../lib/api';

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const token = localStorage.getItem('auth_token');
        if (token) {
          try {
            const favoritesData = await favoriteAPI.getAll();
            const favoritesMap = {};
            const recipes = favoritesData.data || favoritesData;
            (Array.isArray(recipes) ? recipes : []).forEach(recipe => {
              favoritesMap[recipe.id] = true;
            });
            setFavorites(favoritesMap);
          } catch (error) {
            // If it's a session expired error, just skip loading favorites
            if (error.message && error.message.includes('Session expired')) {
              console.warn('Session expired, skipping favorites load');
            } else {
              console.error('Failed to fetch favorites:', error);
            }
          }
        }
      } finally {
        setLoading(false);
      }
    };
    fetchFavorites();
  }, []);

  const toggleFavorite = async (recipeId) => {
    try {
      await favoriteAPI.toggle(recipeId);
      setFavorites(prev => ({
        ...prev,
        [recipeId]: !prev[recipeId]
      }));
    } catch (error) {
      console.error('Failed to toggle favorite:', error);
    }
  };

  const isFavorite = (recipeId) => {
    return favorites[recipeId] || false;
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite, loading }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider');
  }
  return context;
}
