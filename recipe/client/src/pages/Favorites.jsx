import { useMemo, useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Heart, Bookmark, Clock, Flame, Filter, Search, Eye } from 'lucide-react';
import { recipeAPI, favoriteAPI } from '../lib/api';
import { useFavorites } from '../context/FavoritesContext';
import { useLikes } from '../context/LikesContext';
import { useAuth } from '../context/AuthContext';
import '../styles/favorites.css';

export default function Favorites() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('popular'); // popular | latest | calories-low | calories-high
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const { toggleFavorite } = useFavorites();
  const { likes, toggleLike } = useLikes();
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [favoritesData, categoriesData] = await Promise.all([
          favoriteAPI.getAll(),
          recipeAPI.getCategories(),
        ]);
        setRecipes(favoritesData.data || favoritesData);
        setCategories(categoriesData.categories || []);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const favoriteRecipes = useMemo(() => recipes, [recipes]);

  const filtered = useMemo(() => {
    return favoriteRecipes.filter(r => {
      const inQuery = r.title.toLowerCase().includes(query.toLowerCase()) || r.description.toLowerCase().includes(query.toLowerCase());
      const inCat = category === 'All' || r.category === category;
      return inQuery && inCat;
    });
  }, [favoriteRecipes, query, category]);

  const sorted = useMemo(() => {
    const list = [...filtered];
    if (sortBy === 'popular') list.sort((a,b) => (b.likes||0)-(a.likes||0));
    if (sortBy === 'latest') list.sort((a,b) => new Date(b.created_at)-new Date(a.created_at));
    if (sortBy === 'calories-low') list.sort((a,b)=> a.calories-b.calories);
    if (sortBy === 'calories-high') list.sort((a,b)=> b.calories-a.calories);
    return list;
  }, [filtered, sortBy]);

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
    <div className="favorites-page">
      <section className="container" style={{ marginTop: '1rem' }}>
        <div className="fav-toolbar card">
          <div className="search">
            <Search size={18} />
            <input className="input-like" placeholder="Search favorites..." value={query} onChange={(e)=>setQuery(e.target.value)} />
          </div>
          <div className="filters">
            <div className="select-like">
              <Filter size={16} />
              <select value={category} onChange={(e)=>setCategory(e.target.value)}>
                {categories.map(c => (<option key={c} value={c}>{c}</option>))}
              </select>
            </div>
            <div className="select-like">
              <select value={sortBy} onChange={(e)=>setSortBy(e.target.value)}>
                <option value="popular">Most Popular</option>
                <option value="latest">Latest</option>
                <option value="calories-low">Lowest Calories</option>
                <option value="calories-high">Highest Calories</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      <section className="container" style={{ marginTop: '1.25rem', marginBottom: '3rem' }}>
        <div className="flex justify-between items-center" style={{ marginBottom: '0.5rem' }}>
          <h2>Favorites</h2>
          <span style={{ color: 'var(--text-muted)' }}>{sorted.length} item{sorted.length!==1?'s':''}</span>
        </div>

        {sorted.length ? (
          <div className="grid grid-3">
            {sorted.map(r => (
              <Link key={r.id} href={`/recipe/${r.id}`}>
                <div className="fav-card card">
                  <div className="media">
                    <img src={r.image} alt={r.title} />
                    <button 
                      className="fav"
                      onClick={(e) => handleFavoriteClick(e, r.id)}
                      style={{ position: 'absolute', top: '10px', right: '10px', background: 'white', padding: '6px', borderRadius: '50%', display: 'flex', border: 'none', cursor: 'pointer', alignItems: 'center', justifyContent: 'center' }}
                    >
                      <Bookmark size={16} color={'red'} fill={'red'} />
                    </button>
                    <button
                      onClick={(e) => handleLikeClick(e, r.id)}
                      style={{ position: 'absolute', bottom: '10px', left: '10px', background: 'rgba(0,0,0,0.8)', color: 'white', padding: '6px 10px', borderRadius: '20px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px', border: 'none', cursor: 'pointer', backdropFilter: 'blur(4px)', transition: 'all 0.2s ease', boxShadow: '0 2px 8px rgba(0,0,0,0.3)' }}
                    >
                      <Heart size={14} color={likes[r.id] ? '#fbbf24' : '#d1d5db'} fill={likes[r.id] ? '#fbbf24' : 'none'} />
                      <span>{likes[r.id] ? 'Liked' : 'Like'}</span>
                    </button>
                  </div>
                  <div className="card-body">
                    <span className="badge badge-secondary" style={{fontSize:'0.7rem'}}>{r.category}</span>
                    <h3 className="title">{r.title}</h3>
                    <p className="desc">{r.description.substring(0,80)}...</p>
                    <div className="meta-row">
                      <span className="meta"><Clock size={14} /> {r.prepTime}</span>
                      <span className="meta"><Flame size={14} color="orange" /> {r.calories} kcal</span>
                      <span className="meta"><Eye size={14} /> {r.viewCount || 0}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
            <h3 style={{ marginBottom: '0.5rem' }}>No favorites yet</h3>
            <p style={{ color: 'var(--text-muted)' }}>Try browsing recipes and add some to your favorites.</p>
            <Link href="/recipes" className="btn btn-primary" style={{ marginTop: '0.75rem' }}>Browse Recipes</Link>
          </div>
        )}
      </section>
    </div>
  );
}
