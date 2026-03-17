import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Clock, Flame, Bookmark, Heart, Search, Filter, Eye } from 'lucide-react';
import { recipeAPI, viewAPI } from '../lib/api';
import { useFavorites } from '../context/FavoritesContext';
import { useLikes } from '../context/LikesContext';
import { useAuth } from '../context/AuthContext';
import '../styles/explore.css';

const handleRecipeClick = async (recipeId) => {
  try {
    await viewAPI.recordView(recipeId);
  } catch (error) {
    console.log('View recording failed (non-critical):', error);
  }
};

export default function Explore() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('latest');
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const { favorites, toggleFavorite } = useFavorites();
  const { likes, toggleLike } = useLikes();
  const { isAuthenticated } = useAuth();
  const [location, setLocation] = useLocation();

  // Get search query from URL parameter
  useEffect(() => {
    const params = new URLSearchParams(location.split('?')[1]);
    const search = params.get('search');
    if (search) {
      setSearchQuery(decodeURIComponent(search));
    }
  }, [location]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [recipesData, categoriesData] = await Promise.all([
          recipeAPI.getAll(),
          recipeAPI.getCategories(),
        ]);
        // Handle both paginated and direct array responses
        const recipes = Array.isArray(recipesData) ? recipesData : (recipesData.data || []);
        setRecipes(recipes);
        setCategories(categoriesData.categories || []);
      } catch (error) {
        console.error('Failed to fetch data:', error);
        setRecipes([]);
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredRecipes = recipes.filter(recipe => {
    const matchesCategory = selectedCategory === 'All' || recipe.category === selectedCategory;
    const matchesSearch = recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         recipe.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedRecipes = [...filteredRecipes].sort((a, b) => {
    if (sortBy === 'latest') return new Date(b.created_at) - new Date(a.created_at);
    if (sortBy === 'popular') return b.likes - a.likes;
    if (sortBy === 'calories-low') return a.calories - b.calories;
    if (sortBy === 'calories-high') return b.calories - a.calories;
    return 0;
  }).map(recipe => ({
    ...recipe,
    isFavorite: favorites[recipe.id] || recipe.isFavorite || false
  }));

  const handleFavoriteClick = (e, recipeId) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated()) {
      setLocation('/auth');
      return;
    }
    toggleFavorite(recipeId);
  };

  const handleLikeClick = (e, recipeId) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated()) {
      setLocation('/auth');
      return;
    }
    toggleLike(recipeId);
  };

  return (
    <div>
      {/* Search & Filter Section */}
      <section className="container" style={{ marginBottom: '2rem', marginTop: '2rem' }}>
        <div className="search-filter-container">
          <div className="search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search recipes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="filter-controls">
            <div className="sort-dropdown">
              <Filter size={18} />
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="sort-select">
                <option value="latest">Latest</option>
                <option value="popular">Most Popular</option>
                <option value="calories-low">Low Calories</option>
                <option value="calories-high">High Calories</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container" style={{ marginBottom: '2rem' }}>
        <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
          <h2>Filter by Category</h2>
        </div>
        
        <div className="flex gap-2" style={{ overflowX: 'auto', paddingBottom: '1rem', flexWrap: 'wrap' }}>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`btn ${selectedCategory === category ? 'btn-primary' : 'btn-outline'}`}
              style={{ borderRadius: '99px', whiteSpace: 'nowrap' }}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Results Info */}
      <section className="container" style={{ marginBottom: '1.5rem' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Showing <strong>{sortedRecipes.length}</strong> recipe{sortedRecipes.length !== 1 ? 's' : ''}
        </p>
      </section>

      {/* Recipe Grid */}
      <section className="container" style={{ marginBottom: '4rem' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <p style={{ color: 'var(--text-muted)' }}>Loading recipes...</p>
          </div>
        ) : sortedRecipes.length > 0 ? (
          <div className="grid grid-4">
            {sortedRecipes.map((recipe) => (
              <Link key={recipe.id} href={`/recipe/${recipe.id}`} onClick={() => handleRecipeClick(recipe.id)}>
                <div className="card" style={{ cursor: 'pointer', height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ position: 'relative' }}>
                    <img src={recipe.image} alt={recipe.title} className="recipe-img" />
                    <button
                      onClick={(e) => handleFavoriteClick(e, recipe.id)}
                      style={{ position: 'absolute', top: '10px', right: '10px', background: 'white', padding: '6px', borderRadius: '50%', display: 'flex', border: 'none', cursor: 'pointer', alignItems: 'center', justifyContent: 'center' }}
                    >
                      <Bookmark size={16} color={favorites[recipe.id] ? 'red' : 'gray'} fill={favorites[recipe.id] ? 'red' : 'none'} />
                    </button>
                    <button
                      onClick={(e) => handleLikeClick(e, recipe.id)}
                      style={{ position: 'absolute', bottom: '10px', left: '10px', background: 'rgba(0,0,0,0.8)', color: 'white', padding: '6px 10px', borderRadius: '20px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px', border: 'none', cursor: 'pointer', backdropFilter: 'blur(4px)', transition: 'all 0.2s ease', boxShadow: '0 2px 8px rgba(0,0,0,0.3)' }}
                    >
                      <Heart size={14} color={likes[recipe.id] ? '#fbbf24' : '#d1d5db'} fill={likes[recipe.id] ? '#fbbf24' : 'none'} />
                      <span>{likes[recipe.id] ? 'Liked' : 'Like'}</span>
                    </button>
                  </div>
                  
                  <div className="recipe-content">
                    <span className="badge badge-secondary" style={{ alignSelf: 'flex-start', marginBottom: '0.5rem', fontSize: '0.7rem' }}>
                      {recipe.category}
                    </span>
                    <h3 className="recipe-title">{recipe.title}</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem', flex: 1 }}>
                      {recipe.description.substring(0, 60)}...
                    </p>
                    
                    <div className="recipe-meta">
                      <div>
                        <Clock size={14} /> {recipe.prepTime}
                      </div>
                      <div>
                        <Flame size={14} color="orange" /> {recipe.calories} kcal
                      </div>
                      <div>
                        <Eye size={14} /> {recipe.viewCount || recipe.view_count || 0}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
              <h3 style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>No recipes found</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                Try adjusting your search or filter criteria
              </p>
              <button 
                className="btn btn-primary" 
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                style={{ borderRadius: '99px' }}
              >
                Clear Filters
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
