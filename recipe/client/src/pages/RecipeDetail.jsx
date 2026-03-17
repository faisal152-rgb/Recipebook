import { useRoute, Link, useLocation } from 'wouter';
import { Clock, Flame, Share2, Printer, Heart, ChevronLeft, Star, Eye, Bookmark } from 'lucide-react';
import { recipeAPI, viewAPI } from '../lib/api';
import { useState, useEffect } from 'react';
import { useFavorites } from '../context/FavoritesContext';
import { useLikes } from '../context/LikesContext';
import { useAuth } from '../context/AuthContext';
import '../styles/recipe-detail.css';

export default function RecipeDetail() {
  const [match, params] = useRoute('/recipe/:id');
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('ingredients');
  const [checkedIngredients, setCheckedIngredients] = useState({});
  const { favorites, toggleFavorite } = useFavorites();
  const { likes, toggleLike } = useLikes();
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const data = await recipeAPI.getById(params?.id);
        // Handle both direct response and nested data response
        const recipeData = data.data || data;
        setRecipe(recipeData);

        // Record view
        try {
          await viewAPI.recordView(params?.id);
        } catch (error) {
          console.log('View recording failed (non-critical):', error);
        }
      } catch (error) {
        console.error('Failed to fetch recipe:', error);
        setRecipe(null);
      } finally {
        setLoading(false);
      }
    };
    if (params?.id) {
      fetchRecipe();
    }
  }, [params?.id]);

  if (loading) {
    return (
      <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-muted)' }}>Loading recipe details...</p>
      </div>
    );
  }
  
  if (!recipe) {
    return (
      <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '1rem' }}>Recipe Not Found</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
          The recipe you're looking for doesn't exist or has been removed.
        </p>
        <Link href="/explore" className="btn btn-primary" style={{ borderRadius: '99px' }}>
          Browse Recipes
        </Link>
      </div>
    );
  }

  const handleShare = async () => {
    const shareText = `Check out this recipe: ${recipe.title}\n\n${recipe.description}\n\nPrepTime: ${recipe.prepTime}\nCalories: ${recipe.calories}`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: recipe.title,
          text: shareText,
          url: window.location.href
        });
      } catch (err) {
        console.log('Share cancelled or failed:', err);
      }
    } else {
      navigator.clipboard.writeText(shareText);
      alert('Recipe details copied to clipboard!');
    }
  };

  const handlePrint = () => {
    const authorName = recipe.author?.name || recipe.authorName || 'Anonymous';
    const printWindow = window.open('', '', 'height=600,width=800');
    const printContent = `
      <html>
        <head>
          <title>${recipe.title}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            h1 { color: #333; }
            .section { margin-bottom: 20px; }
            .section h2 { color: #666; border-bottom: 2px solid #ddd; padding-bottom: 10px; }
            ul { list-style-type: none; padding-left: 0; }
            li { padding: 5px 0; }
            li:before { content: "• "; margin-right: 10px; }
            .meta { color: #666; font-size: 14px; }
          </style>
        </head>
        <body>
          <h1>${recipe.title}</h1>
          <div class="meta">
            <p><strong>Category:</strong> ${recipe.category}</p>
            <p><strong>Prep Time:</strong> ${recipe.prepTime}</p>
            <p><strong>Calories:</strong> ${recipe.calories} kcal</p>
            <p><strong>By:</strong> ${authorName}</p>
          </div>
          
          <div class="section">
            <h2>Description</h2>
            <p>${recipe.description}</p>
          </div>
          
          <div class="section">
            <h2>Ingredients</h2>
            <ul>
              ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
            </ul>
          </div>
          
          <div class="section">
            <h2>Instructions</h2>
            <ol>
              ${recipe.steps.map(step => `<li>${step}</li>`).join('')}
            </ol>
          </div>
        </body>
      </html>
    `;
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();
  };

  const handleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated()) {
      setLocation('/auth');
      return;
    }
    toggleFavorite(recipe.id);
  };

  const handleLikeClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated()) {
      setLocation('/auth');
      return;
    }
    toggleLike(recipe.id);
  };

  const handleIngredientCheck = (index) => {
    setCheckedIngredients(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <div style={{ paddingBottom: '4rem' }}>
      {/* Header Image */}
      <div className="recipe-header">
        <div className="hero-bg">
           <img src={recipe.image} alt={recipe.title} />
           <div className="hero-overlay" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)' }}></div>
        </div>
        
        <div className="container" style={{ position: 'absolute', top: '20px', left: '20px' }}>
          <Link href="/" className="btn btn-sm" style={{ background: 'rgba(255,255,255,0.2)', color: 'white', backdropFilter: 'blur(4px)' }}>
            <ChevronLeft size={16} style={{ marginRight: '4px' }} /> Back
          </Link>
        </div>
        
        <div className="container recipe-header-content">
          <span className="badge badge-secondary" style={{ marginBottom: '1rem' }}>{recipe.category}</span>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'white' }}>{recipe.title}</h1>
          
          <div className="recipe-stats">
            <div className="flex items-center gap-2">
              <div style={{ width: '24px', height: '24px', background: 'rgba(255,255,255,0.3)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 'bold' }}>
                {(recipe.author?.name || recipe.authorName || 'A').charAt(0)}
              </div>
              <span>By {recipe.author?.name || recipe.authorName || 'Anonymous'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={18} /> {recipe.prepTime}
            </div>
            <div className="flex items-center gap-2">
              <Flame size={18} color="orange" /> {recipe.calories} kcal
            </div>
            <div className="flex items-center gap-2">
              <span style={{ color: '#fbbf24' }}>★★★★★</span> ({recipe.likes} reviews)
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="recipe-grid">
          
          {/* Left Column: Content */}
          <div className="detail-card">
             <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
                <h2 style={{ margin: 0 }}>Description</h2>
                <div className="flex gap-2" style={{ flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                  <button onClick={handleShare} className="btn btn-outline btn-sm"><Share2 size={14} /> Share</button>
                  <button onClick={handlePrint} className="btn btn-outline btn-sm"><Printer size={14} /> Print</button>
                  <button 
                    style={{ background: 'rgba(0,0,0,0.8)', color: 'white', padding: '6px 10px', borderRadius: '20px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px', border: 'none', cursor: 'default', backdropFilter: 'blur(4px)', boxShadow: '0 2px 8px rgba(0,0,0,0.3)' }}
                  >
                    <Eye size={14} color="#60a5fa" />
                    <span>{recipe.viewCount || 0}</span>
                  </button>
                  <button 
                    onClick={handleLikeClick}
                    style={{ background: 'rgba(0,0,0,0.8)', color: 'white', padding: '6px 10px', borderRadius: '20px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px', border: 'none', cursor: 'pointer', backdropFilter: 'blur(4px)', transition: 'all 0.2s ease', boxShadow: '0 2px 8px rgba(0,0,0,0.3)' }}
                  >
                    <Heart size={14} color={likes[recipe.id] ? '#fbbf24' : '#d1d5db'} fill={likes[recipe.id] ? '#fbbf24' : 'none'} />
                    <span>{likes[recipe.id] ? 'Liked' : 'Like'}</span>
                  </button>
                  <button onClick={handleSave} className="btn btn-outline btn-sm" style={{ color: favorites[recipe.id] ? 'var(--danger)' : 'var(--text-muted)', borderColor: favorites[recipe.id] ? 'var(--danger)' : 'var(--border)' }}>
                    <Bookmark size={14} fill={favorites[recipe.id] ? 'currentColor' : 'none'} /> Save
                  </button>
                </div>
             </div>
             
             <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: 1.8 }}>
               {recipe.description}
             </p>

             <div className="tabs">
               <div 
                 className={`tab ${activeTab === 'ingredients' ? 'active' : ''}`}
                 onClick={() => setActiveTab('ingredients')}
               >
                 Ingredients
               </div>
               <div 
                 className={`tab ${activeTab === 'instructions' ? 'active' : ''}`}
                 onClick={() => setActiveTab('instructions')}
               >
                 Instructions
               </div>
             </div>
             
             {activeTab === 'ingredients' && (
               <div style={{ backgroundColor: '#f9fafb', padding: '2rem', borderRadius: 'var(--radius)' }}>
                 <h3 style={{ marginBottom: '1.5rem' }}>What you'll need</h3>
                 <ul>
                   {recipe.ingredients.map((ing, i) => (
                     <li key={i} className="ingredient-item">
                       <input 
                         type="checkbox" 
                         checked={checkedIngredients[i] || false}
                         onChange={() => handleIngredientCheck(i)}
                         style={{ width: '18px', height: '18px', accentColor: 'var(--primary)', cursor: 'pointer' }} 
                       />
                       <span style={{ fontSize: '1.05rem', textDecoration: checkedIngredients[i] ? 'line-through' : 'none', color: checkedIngredients[i] ? 'var(--text-muted)' : 'inherit' }}>{ing}</span>
                     </li>
                   ))}
                 </ul>
               </div>
             )}
             
             {activeTab === 'instructions' && (
               <div>
                  {recipe.steps.map((step, i) => (
                    <div key={i} className="step-item">
                      <div className="step-number">{i + 1}</div>
                      <p style={{ fontSize: '1.1rem', lineHeight: 1.7, color: '#374151', marginTop: '2px' }}>{step}</p>
                    </div>
                  ))}
               </div>
             )}
          </div>

          {/* Right Column: Sidebar */}
          <div className="flex-col gap-4">
            <div className="card" style={{ padding: '1.5rem', backgroundColor: '#fff7ed', borderColor: '#fed7aa', marginBottom: '2rem' }}>
              <h3 style={{ color: 'var(--secondary)', borderBottom: '1px solid rgba(0,0,0,0.1)', paddingBottom: '1rem', marginBottom: '1rem' }}>Recipe Info</h3>
              <div className="flex justify-between" style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                 <span style={{ color: 'var(--text-muted)' }}>Calories</span>
                 <span style={{ fontWeight: 'bold' }}>{recipe.calories} kcal</span>
              </div>
              <div className="flex justify-between" style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                 <span style={{ color: 'var(--text-muted)' }}>Prep Time</span>
                 <span style={{ fontWeight: 'bold' }}>{recipe.prep_time || recipe.prepTime}</span>
              </div>
              <div className="flex justify-between" style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                 <span style={{ color: 'var(--text-muted)' }}>Difficulty</span>
                 <span style={{ fontWeight: 'bold' }}>{recipe.difficulty || 'Medium'}</span>
              </div>
              <div className="flex justify-between" style={{ padding: '0.5rem 0' }}>
                 <span style={{ color: 'var(--text-muted)' }}>Servings</span>
                 <span style={{ fontWeight: 'bold' }}>{recipe.servings || 4}</span>
              </div>
            </div>

            <div className="card" style={{ padding: '1.5rem', textAlign: 'center', background: '#f0fdf4', borderColor: '#bbf7d0' }}>
              <h3 style={{ fontSize: '1.1rem' }}>AI Chef Tip 🤖</h3>
              <p style={{ fontStyle: 'italic', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                "Add a squeeze of lemon at the end to brighten up the flavors of this dish!"
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
