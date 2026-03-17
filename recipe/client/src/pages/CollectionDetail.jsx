import { useState, useEffect } from 'react';
import { useParams, useLocation } from 'wouter';
import { ArrowLeft, Plus, Trash2, BookOpen, Globe, Lock, Bookmark, Heart, Eye } from 'lucide-react';
import { Link } from 'wouter';
import { collectionAPI } from '../lib/api';
import { useLikes } from '../context/LikesContext';
import { useFavorites } from '../context/FavoritesContext';
import { useAuth } from '../context/AuthContext';
import '../styles/collections.css';

export default function CollectionDetail() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const collectionId = params.id;

  // Mock data - in a real app, this would come from an API
  const [collection, setCollection] = useState(null);
  const [recipes, setRecipes] = useState([]);
  const [showConfirm, setShowConfirm] = useState(false);
  const [recipeToDelete, setRecipeToDelete] = useState(null);
  
  const { likes, toggleLike } = useLikes();
  const { favorites, toggleFavorite } = useFavorites();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchCollectionData = async () => {
      try {
        const collectionData = await collectionAPI.getById(collectionId);
        setCollection(collectionData);
        
        // Extract recipes from collection data if available
        if (collectionData.recipes) {
          setRecipes(collectionData.recipes);
        }
      } catch (error) {
        console.error('Error fetching collection:', error);
      }
    };

    if (collectionId) {
      fetchCollectionData();
    }
  }, [collectionId]);

  const handleAddRecipe = () => {
    setLocation('/add-recipe');
  };

  const handleRemoveRecipe = (recipeId) => {
    setRecipeToDelete(recipeId);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    if (recipeToDelete) {
      try {
        await collectionAPI.removeRecipe(collectionId, recipeToDelete);
        setRecipes(recipes.filter(r => r.id !== recipeToDelete));
      } catch (error) {
        console.error('Error removing recipe:', error);
      }
    }
    setShowConfirm(false);
    setRecipeToDelete(null);
  };

  const cancelDelete = () => {
    setShowConfirm(false);
    setRecipeToDelete(null);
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

  const handleFavoriteClick = (e, recipeId) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated()) {
      setLocation('/auth');
      return;
    }
    toggleFavorite(recipeId);
  };

  if (!collection) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <p>Collection not found</p>
        <Link href="/collections">
          <button className="btn btn-primary" style={{ marginTop: '1rem', borderRadius: '99px' }}>
            Back to Collections
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <section style={{ background: '#f0f9ff', padding: '3rem 0', marginBottom: '2rem' }}>
        <div className="container">
          <Link href="/collections">
            <button className="btn btn-ghost" style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ArrowLeft size={18} /> Back to Collections
            </button>
          </Link>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <span style={{ fontSize: '3rem' }}>📚</span>
            <div>
              <h1 style={{ margin: 0, marginBottom: '0.5rem' }}>{collection.name}</h1>
              <p style={{ margin: 0, opacity: 0.8 }}>{collection.description}</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '2rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <BookOpen size={18} />
              <span>{recipes.length} recipes</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {collection.is_public ? (
                <>
                  <Globe size={18} />
                  <span>Public</span>
                </>
              ) : (
                <>
                  <Lock size={18} />
                  <span>Private</span>
                </>
              )}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>Created {collection.created_at ? new Date(collection.created_at).toLocaleDateString() : 'Recently'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Recipes Section */}
      <section className="container" style={{ marginBottom: '4rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2>Recipes in this Collection</h2>
          <button 
            className="btn btn-primary" 
            onClick={handleAddRecipe}
            style={{ borderRadius: '99px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <Plus size={18} /> Add Recipe
          </button>
        </div>

        {recipes.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {recipes.map((recipe) => (
              <div key={recipe.id} className="card" style={{ padding: '1.5rem', position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
                  <h3 style={{ margin: 0, marginBottom: '0.5rem', flex: 1 }}>{recipe.name}</h3>
                  <button 
                    className="btn btn-ghost btn-icon" 
                    title="Remove from collection"
                    onClick={() => handleRemoveRecipe(recipe.id)}
                    style={{ flexShrink: 0, padding: '0.5rem' }}
                  >
                    <Trash2 size={16} color="var(--danger)" />
                  </button>
                </div>
                
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>⏱️ {recipe.prepTime}</span>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>📊 {recipe.difficulty}</span>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Eye size={14} /> {recipe.viewCount || 0}</span>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                  <button 
                    onClick={(e) => handleLikeClick(e, recipe.id)}
                    style={{ background: 'rgba(0,0,0,0.8)', color: 'white', padding: '4px 8px', borderRadius: '16px', fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: '3px', border: 'none', cursor: 'pointer', transition: 'all 0.2s ease' }}
                  >
                    <Heart size={12} color={likes[recipe.id] ? '#fbbf24' : '#d1d5db'} fill={likes[recipe.id] ? '#fbbf24' : 'none'} />
                    <span>{likes[recipe.id] ? 'Liked' : 'Like'}</span>
                  </button>
                  <button 
                    onClick={(e) => handleFavoriteClick(e, recipe.id)}
                    style={{ background: 'rgba(0,0,0,0.8)', color: 'white', padding: '4px 8px', borderRadius: '16px', fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: '3px', border: 'none', cursor: 'pointer', transition: 'all 0.2s ease' }}
                  >
                    <Bookmark size={12} color={favorites[recipe.id] ? '#ef4444' : '#d1d5db'} fill={favorites[recipe.id] ? '#ef4444' : 'none'} />
                    <span>{favorites[recipe.id] ? 'Saved' : 'Save'}</span>
                  </button>
                </div>

                <Link href={`/recipe/${recipe.id}`}>
                  <button className="btn btn-outline btn-sm" style={{ width: '100%', borderRadius: '99px' }}>
                    View Recipe
                  </button>
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '3rem 2rem', backgroundColor: '#f9fafb', borderRadius: '8px' }}>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>No recipes in this collection yet</p>
            <button 
              className="btn btn-primary" 
              onClick={handleAddRecipe}
              style={{ borderRadius: '99px', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <Plus size={18} /> Add First Recipe
            </button>
          </div>
        )}
      </section>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '8px',
            padding: '2rem',
            maxWidth: '400px',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)'
          }}>
            <h3 style={{ marginTop: 0, marginBottom: '1rem', color: '#1f2937' }}>
              Remove Recipe?
            </h3>
            <p style={{ color: '#6b7280', marginBottom: '2rem' }}>
              Are you sure you want to remove this recipe from the collection? This action cannot be undone.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
              <button
                className="btn btn-outline"
                onClick={cancelDelete}
                style={{ borderRadius: '99px' }}
              >
                Cancel
              </button>
              <button
                className="btn btn-primary"
                onClick={confirmDelete}
                style={{ borderRadius: '99px', backgroundColor: '#dc2626', borderColor: '#dc2626' }}
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
