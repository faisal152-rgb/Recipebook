import { useState, useMemo, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Search, Filter, Clock, Flame, Heart, Bookmark, ChevronDown, Eye } from 'lucide-react';
import { recipeAPI, viewAPI } from '../lib/api';
import { useFavorites } from '../context/FavoritesContext';
import { useLikes } from '../context/LikesContext';
import { useAuth } from '../context/AuthContext';
import '../styles/recipes.css';

const handleRecipeClick = async (recipeId) => {
  try {
    await viewAPI.recordView(recipeId);
  } catch (error) {
    console.log('View recording failed (non-critical):', error);
  }
};

export default function Recipes() {
  // UI state
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [prepTimeFilter, setPrepTimeFilter] = useState('all'); // all | quick | medium | long
  const [maxCalories, setMaxCalories] = useState(1000);
  const [sortBy, setSortBy] = useState('newest'); // newest | popular | calories-low | calories-high
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const { favorites, toggleFavorite } = useFavorites();
  const { likes, toggleLike } = useLikes();
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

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

  // Extract minutes from text like "25 mins" or "1 hr 15 mins"
  const parseMinutes = (text) => {
    if (!text) return Infinity;

    let mins = 0;
    const hrMatch = text.match(/(\d+)\s*hr/i);
    const minMatch = text.match(/(\d+)\s*min/i);

    if (hrMatch) mins += parseInt(hrMatch[1], 10) * 60;
    if (minMatch) mins += parseInt(minMatch[1], 10);

    if (!hrMatch && !minMatch) {
      const onlyNum = parseInt(text, 10);
      if (!Number.isNaN(onlyNum)) mins = onlyNum;
    }

    return mins || 0;
  };

  const matchesPrepTime = (recipe) => {
    const mins = parseMinutes(recipe.prepTime);

    if (prepTimeFilter === 'quick') return mins < 30;
    if (prepTimeFilter === 'medium') return mins >= 30 && mins <= 60;
    if (prepTimeFilter === 'long') return mins > 60;

    return true;
  };

  // Filtering
  const filtered = useMemo(() => {
    return recipes.filter((r) => {
      const inCat = activeCategory === 'All' || r.category === activeCategory;
      const inQuery =
        r.title.toLowerCase().includes(query.toLowerCase()) ||
        r.description.toLowerCase().includes(query.toLowerCase());
      const inCalories = r.calories <= maxCalories;

      return inCat && inQuery && inCalories && matchesPrepTime(r);
    });
  }, [activeCategory, query, maxCalories, prepTimeFilter, recipes]);

  // Sorting
  const sorted = useMemo(() => {
    const list = [...filtered];

    if (sortBy === 'newest')
      list.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    if (sortBy === 'popular')
      list.sort((a, b) => (b.likes || 0) - (a.likes || 0));

    if (sortBy === 'calories-low')
      list.sort((a, b) => a.calories - b.calories);

    if (sortBy === 'calories-high')
      list.sort((a, b) => b.calories - a.calories);

    return list;
  }, [filtered, sortBy]);

  // Map recipes with real-time favorite status
  const recipesWithFavorites = useMemo(() => {
    return sorted.map(recipe => ({
      ...recipe,
      isFavorite: favorites[recipe.id] || recipe.isFavorite || false
    }));
  }, [sorted, favorites]);

  return (
    <div className="recipes-page">
      {/* Search Section */}
      <section className="container" style={{ marginTop: '1rem' }}>
        <div className="recipes-searchbar card">
          <div className="search-input-wrap">
            <Search size={18} />
            <input
              className="search-input"
              type="text"
              placeholder="Search recipes by name or ingredient..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="sort-wrap">
            <span className="sort-label">Sort by:</span>
            <div className="sort-select">
              <Filter size={16} />
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="newest">Newest</option>
                <option value="popular">Most Popular</option>
                <option value="calories-low">Lowest Calories</option>
                <option value="calories-high">Highest Calories</option>
              </select>
              <ChevronDown size={16} />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section
        className="container"
        style={{ marginTop: '1.5rem', marginBottom: '3rem' }}
      >
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <p style={{ color: 'var(--text-muted)' }}>Loading recipes...</p>
          </div>
        ) : (
        <div className="recipes-layout">
          {/* Sidebar */}
          <aside className="filters-col">
            <div className="card filters-card">
              <h4>Categories</h4>
              <div className="category-list">
                {categories.map((c) => (
                  <button
                    key={c}
                    className={`cat-btn ${activeCategory === c ? 'active' : ''}`}
                    onClick={() => setActiveCategory(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="card filters-card">
              <h4>Prep Time</h4>
              <div className="radio-col">
                {['all', 'quick', 'medium', 'long'].map((type) => (
                  <label
                    key={type}
                    className={`radio ${
                      prepTimeFilter === type ? 'active' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="ptime"
                      checked={prepTimeFilter === type}
                      onChange={() => setPrepTimeFilter(type)}
                    />
                    {type === 'all'
                      ? 'All'
                      : type === 'quick'
                      ? 'Quick (Under 30 mins)'
                      : type === 'medium'
                      ? 'Medium (30-60 mins)'
                      : 'Long (Over 60 mins)'}
                  </label>
                ))}
              </div>
            </div>

            <div className="card filters-card">
              <h4>Calories</h4>
              <div className="calories-wrap">
                <input
                  type="range"
                  min="0"
                  max="1000"
                  step="10"
                  value={maxCalories}
                  onChange={(e) =>
                    setMaxCalories(parseInt(e.target.value, 10))
                  }
                />
                <div className="calories-meta">
                  <span>0</span>
                  <span>{maxCalories} kcal</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Results */}
          <div className="results-col">
            <div className="results-meta">
              <span>
                {sorted.length} recipe{sorted.length !== 1 ? 's' : ''} found
              </span>
            </div>

            <div className="grid grid-3 cards-grid">
              {sorted.map((r) => (
                <Link key={r.id} href={`/recipe/${r.id}`} onClick={() => handleRecipeClick(r.id)}>
                  <div className="card recipe-card">
                    <div className="card-media">
                      <img src={r.image} alt={r.title} />

                      <button
                        onClick={(e) => handleFavoriteClick(e, r.id)}
                        style={{
                          position: 'absolute',
                          top: '10px',
                          right: '10px',
                          background: 'white',
                          padding: '6px',
                          borderRadius: '50%',
                          display: 'flex',
                          border: 'none',
                          cursor: 'pointer',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <Bookmark
                          size={16}
                          color={favorites?.[r.id] ? 'red' : 'gray'}
                          fill={favorites?.[r.id] ? 'red' : 'none'}
                        />
                      </button>

                      <button
                        onClick={(e) => handleLikeClick(e, r.id)}
                        style={{ position: 'absolute', bottom: '10px', left: '10px', background: 'rgba(0,0,0,0.8)', color: 'white', padding: '6px 10px', borderRadius: '20px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px', border: 'none', cursor: 'pointer', backdropFilter: 'blur(4px)', transition: 'all 0.2s ease', boxShadow: '0 2px 8px rgba(0,0,0,0.3)' }}
                      >
                        <Heart size={14} color={likes[r.id] ? '#fbbf24' : '#d1d5db'} fill={likes[r.id] ? '#fbbf24' : 'none'} />
                        <span>{likes[r.id] ? 'Liked' : 'Like'}</span>
                      </button>
                    </div>

                    <div className="card-body recipe-body">
                      {r.category && (
                        <span className="badge badge-secondary">
                          {r.category}
                        </span>
                      )}
                      <h3 className="recipe-title">{r.title}</h3>
                      <p className="recipe-desc">
                        {r.description.substring(0, 70)}...
                      </p>

                      <div className="recipe-meta">
                        <span className="meta">
                          <Clock size={14} /> {r.prepTime || r.prep_time}
                        </span>
                        <span className="meta">
                          <Flame size={14} color="orange" /> {r.calories} kcal
                        </span>
                        <span className="meta">
                          <Eye size={14} /> {r.viewCount || r.view_count || 0}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {sorted.length === 0 && (
              <div className="empty card" style={{ padding: '2rem', textAlign: 'center' }}>
                No recipes match your filters.
              </div>
            )}
          </div>
        </div>
        )}
      </section>
    </div>
  );
}