import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { Plus, Trash2, Edit2, Lock, Globe, Users, BookOpen, Sparkles, TrendingUp } from 'lucide-react';
import { collectionAPI } from '../lib/api';
import '../styles/collections.css';

export default function Collections() {
  const [collections, setCollections] = useState([]);
  const [publicCollections, setPublicCollections] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showNewCollection, setShowNewCollection] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [newCollection, setNewCollection] = useState({
    name: '',
    description: '',
    is_public: true
  });

  // Fetch collections from API
  useEffect(() => {
    const fetchCollections = async () => {
      try {
        setLoading(true);
        const [userCollectionsData, publicCollectionsData] = await Promise.all([
          collectionAPI.getAll(),
          collectionAPI.getPublic()
        ]);
        setCollections(userCollectionsData.data || userCollectionsData);
        setPublicCollections(publicCollectionsData.data || publicCollectionsData);
      } catch (error) {
        console.error('Error fetching collections:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCollections();
  }, []);

  const handleCreateCollection = async () => {
    if (newCollection.name.trim()) {
      try {
        const createdCollection = await collectionAPI.create(newCollection);
        setCollections([createdCollection, ...collections]);
        setNewCollection({ name: '', description: '', is_public: true });
        setShowNewCollection(false);
      } catch (error) {
        console.error('Error creating collection:', error);
      }
    }
  };

  const handleDeleteCollection = async (id) => {
    try {
      await collectionAPI.delete(id);
      setCollections(collections.filter(c => c.id !== id));
    } catch (error) {
      console.error('Error deleting collection:', error);
    }
  };

  return (
    <div>
      {/* Create New Collection */}
      <section className="container" style={{ marginBottom: '3rem', marginTop: '2rem' }}>
        {!showNewCollection ? (
          <button 
            className="btn btn-primary btn-lg"
            onClick={() => setShowNewCollection(true)}
            style={{ borderRadius: '99px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <Plus size={20} /> Create New Collection
          </button>
        ) : (
          <div className="card" style={{ padding: '2rem', maxWidth: '600px' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Create New Collection</h3>
            
            <div style={{ marginBottom: '1rem' }}>
              <label className="label">Collection Name</label>
              <input
                type="text"
                placeholder="e.g., Quick Weeknight Dinners"
                value={newCollection.name}
                onChange={(e) => setNewCollection({ ...newCollection, name: e.target.value })}
                className="input"
              />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label className="label">Description</label>
              <textarea
                placeholder="Describe what this collection is about..."
                value={newCollection.description}
                onChange={(e) => setNewCollection({ ...newCollection, description: e.target.value })}
                className="textarea"
                rows="3"
              />
            </div>

            <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={newCollection.is_public}
                  onChange={(e) => setNewCollection({ ...newCollection, is_public: e.target.checked })}
                />
                <span>Make this collection public</span>
              </label>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button 
                className="btn btn-primary"
                onClick={handleCreateCollection}
                style={{ borderRadius: '99px' }}
              >
                Create Collection
              </button>
              <button 
                className="btn btn-outline"
                onClick={() => setShowNewCollection(false)}
                style={{ borderRadius: '99px' }}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Collections Grid */}
      <section className="container" style={{ marginBottom: '4rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <h2>Your Collections ({collections.length})</h2>
        </div>

        {collections.length > 0 ? (
          <div className="grid grid-3">
            {collections.map((collection) => (
              <div 
                key={collection.id} 
                className="collection-card-modern"
                style={{ background: '#f0f9ff' }}
              >
                <div className="collection-card-header">
                  <div className="collection-icon">📚</div>
                  <div className="collection-actions">
                    <button className="btn btn-ghost btn-icon" title="Edit" onClick={() => setEditingId(collection.id)}>
                      <Edit2 size={16} />
                    </button>
                    <button 
                      className="btn btn-ghost btn-icon" 
                      title="Delete"
                      onClick={() => handleDeleteCollection(collection.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <div className="collection-card-content">
                  <h3 className="collection-name">{collection.name}</h3>
                  <p className="collection-description">{collection.description}</p>
                </div>

                <div className="collection-card-footer">
                  <div className="collection-stats">
                    <div className="stat">
                      <BookOpen size={16} />
                      <span>{collection.recipes_count || 0}</span>
                    </div>
                    <div className="stat">
                      {collection.is_public ? (
                        <>
                          <Globe size={16} />
                          <span>Public</span>
                        </>
                      ) : (
                        <>
                          <Lock size={16} />
                          <span>Private</span>
                        </>
                      )}
                    </div>
                  </div>
                  <Link href={`/collection/${collection.id}`}>
                    <button className="btn btn-primary btn-sm" style={{ borderRadius: '99px' }}>
                      View
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
              <h3 style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>No collections yet</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                Create your first collection to organize your favorite recipes
              </p>
              <button 
                className="btn btn-primary"
                onClick={() => setShowNewCollection(true)}
                style={{ borderRadius: '99px' }}
              >
                Create Collection
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Public Collections Section */}
      <section style={{ backgroundColor: '#f9fafb', padding: '4rem 0', marginBottom: '2rem' }}>
        <div className="container">
          <h2 style={{ marginBottom: '1.5rem' }}>Explore Public Collections</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
            Discover collections created by other users in the community
          </p>
          
          <div className="grid grid-3">
            {publicCollections.length > 0 ? (
              publicCollections.slice(0, 3).map((col) => (
                <div key={col.id} className="card" style={{ padding: '1.5rem' }}>
                  <h3 style={{ marginBottom: '0.5rem' }}>{col.name}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                    by {col.user?.name || 'Anonymous'}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
                    <span style={{ fontSize: '0.9rem' }}>{col.recipes_count || 0} recipes</span>
                  </div>
                  <Link href={`/collection/${col.id}`}>
                    <button className="btn btn-outline btn-sm" style={{ width: '100%', borderRadius: '99px' }}>
                      View
                    </button>
                  </Link>
                </div>
              ))
            ) : (
              <div style={{ gridColumn: 'span 3', textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                No public collections available yet
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
