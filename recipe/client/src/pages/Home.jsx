import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Clock, Flame, ChevronRight, Heart, ChefHat, ThumbsUp, Eye, Bookmark } from 'lucide-react';
import { recipeAPI } from '../lib/api';
import { useFavorites } from '../context/FavoritesContext';
import { useLikes } from '../context/LikesContext';
import { useAuth } from '../context/AuthContext';
import heroImage from '@assets/images/a_beautiful,_modern_kitchen_counter_with_fresh_ingredients_and_a_recipe_book..png';
import '../styles/home.css';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');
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

  const filteredRecipes = (selectedCategory === 'All' 
    ? recipes 
    : recipes.filter(r => r.category === selectedCategory))
    .slice(0, 8) // Show only 8 recipes on home page
    .map(recipe => ({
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

  const handleProtectedNavigation = (path) => {
    if (!isAuthenticated()) {
      setLocation('/auth');
      return;
    }
    setLocation(path);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <img src={heroImage} alt="Kitchen" />
          <div className="hero-overlay"></div>
        </div>
        
        <div className="hero-content">
          <span className="badge badge-secondary" style={{ marginBottom: '1rem', fontSize: '1rem', padding: '0.5rem 1.5rem' }}>
            Welcome to the Kitchen
          </span>
          <h1 className="hero-title">
            Discover & Share <br/>
            <span style={{ color: 'var(--secondary)' }}>Culinary Masterpieces</span>
          </h1>
          <p className="hero-subtitle">
            Your personal recipe library. Organize favorites, create collections, and share your journey.
          </p>
          <div className="flex justify-center gap-4">
            <button 
              onClick={() => setLocation('/join-community')}
              className="btn btn-primary btn-lg" 
              style={{ borderRadius: '99px' }}
            >
              Join the Community
            </button>
            <button 
              onClick={() => setLocation('/collections')}
              className="btn btn-outline btn-lg" 
              style={{ color: 'white', borderColor: 'white', borderRadius: '99px' }}
            >
              View Collections
            </button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container" style={{ marginBottom: '2rem' }}>
        <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
          <h2>Explore Categories</h2>
          <button 
            onClick={() => setLocation('/explore')}
            style={{ color: 'var(--primary)', fontWeight: 500, background: 'none', border: 'none', cursor: 'pointer' }}
          >
            View All
          </button>
        </div>
        
        <div className="flex gap-2" style={{ overflowX: 'auto', paddingBottom: '1rem' }}>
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

      {/* Recipe Grid */}
      <section className="container" style={{ marginBottom: '4rem' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <p style={{ color: 'var(--text-muted)' }}>Loading recipes...</p>
          </div>
        ) : (
        <div className="grid grid-4">
          {filteredRecipes.length > 0 ? filteredRecipes.map((recipe) => (
            <div 
              key={recipe.id} 
              onClick={() => handleProtectedNavigation(`/recipe/${recipe.id}`)}
              style={{ cursor: 'pointer' }}
            >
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
                    style={{ position: 'absolute', bottom: '10px', left: '10px', background: 'rgba(0,0,0,0.8)', color: 'white', padding: '6px 10px', borderRadius: '20px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px', border: 'none', cursor: 'pointer', backdropFilter: 'blur(4px)', transition: 'all 0.2s ease', boxShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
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
            </div>
          )) : (
            <div style={{ gridColumn: 'span 4', textAlign: 'center', padding: '2rem' }}>
              <p style={{ color: 'var(--text-muted)' }}>No recipes available in this category</p>
            </div>
          )}
        </div>
        )}
      </section>

      {/* AI Feature */}
      <section style={{ backgroundColor: '#ecfdf5', padding: '4rem 0' }}>
        <div className="container">
          <div className="flex items-center gap-8 flex-col lg:flex-row" style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ flex: 1 }}>
              <span className="badge badge-secondary" style={{ marginBottom: '1rem' }}>New AI Feature</span>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Smart Ingredient Matching</h2>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
                Don't know what to cook? Tell our AI what ingredients you have in your fridge, and we'll suggest the perfect recipe for you.
              </p>
              <button 
                onClick={() => setLocation('/ai-chef')}
                className="btn btn-primary btn-lg" 
                style={{ borderRadius: '99px' }}
              >
                Try AI Chef <ChevronRight size={20} style={{ marginLeft: '0.5rem' }} />
              </button>
            </div>
            <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
              <div className="card" style={{ padding: '2rem', maxWidth: '400px', width: '100%', position: 'relative' }}>
                 <div style={{ position: 'absolute', top: '-20px', right: '-20px', background: 'var(--secondary)', color: 'white', padding: '1rem', borderRadius: '50%', boxShadow: 'var(--shadow)' }}>
                   <ChefHat size={32} />
                 </div>
                 <div className="flex gap-2" style={{ flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                   {['Tomatoes', 'Eggs', 'Cheese', 'Basil'].map(i => (
                     <span key={i} style={{ border: '1px solid var(--border)', padding: '4px 12px', borderRadius: '16px', fontSize: '0.9rem' }}>{i}</span>
                   ))}
                 </div>
                 <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                   <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: '8px', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                     <div style={{ background: '#d1fae5', padding: '0.5rem', borderRadius: '8px' }}>
                       <Heart size={24} color="var(--primary)" />
                     </div>
                     <div>
                       <div style={{ fontWeight: 'bold' }}>Suggested: Caprese Omelette</div>
                       <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Match: 98%</div>
                     </div>
                   </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
