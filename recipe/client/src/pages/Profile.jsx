import { useMemo, useState, useEffect } from 'react';
import { userAPI, recipeAPI, favoriteAPI } from '../lib/api';
import { Mail, ShieldCheck, Edit3, Bookmark, Heart, BookOpen, Calendar, UserRound, KeyRound, Shield, Save, Info } from 'lucide-react';
import '../styles/profile.css';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState('overview'); // overview | settings | security
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState([]);
  const [userRecipes, setUserRecipes] = useState([]);

  // Fetch user profile and related data
  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const [profileData, statsData, favoritesData, recipesData] = await Promise.all([
          userAPI.getProfile(),
          userAPI.getStats(),
          favoriteAPI.getAll(),
          recipeAPI.getUserRecipes()
        ]);
        setUser(profileData.data || profileData);
        setFavorites(favoritesData.data || favoritesData || []);
        setUserRecipes(recipesData.data || recipesData || []);
      } catch (error) {
        console.error('Error fetching profile data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfileData();
  }, []);

  const stats = useMemo(() => {
    if (!user) return { favoritesCount: 0, authoredCount: 0, likesReceived: 0 };
    const likesReceived = userRecipes.reduce((sum, r) => sum + (r.likes || 0), 0);
    return {
      favoritesCount: favorites.length,
      authoredCount: userRecipes.length,
      likesReceived
    };
  }, [user, favorites, userRecipes]);

  const recentFavorites = useMemo(() => {
    return favorites.sort((a,b) => (b.likes||0)-(a.likes||0)).slice(0,3);
  }, [favorites]);

  if (loading || !user) {
    return <div className="profile-page"><div className="container" style={{ padding: '2rem' }}>Loading profile...</div></div>;
  }

  return (
    <div className="profile-page">
      {/* Header / Hero */}
      <section className="profile-hero">
        <div className="container">
          <div className="profile-hero-card card">
            <div className="profile-hero-main">
              <div className="avatar-wrap">
                <img src={user.avatar} alt={user.name} />
                <button className="avatar-edit" title="Edit avatar"><Edit3 size={16} /></button>
              </div>
              <div className="hero-info">
                <h1 className="hero-name">{user.name}</h1>
                <div className="hero-meta">
                  <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>{user.role}</span>
                  <span className="meta"><Mail size={14} /> {user.email}</span>
                  <span className="meta"><Calendar size={14} /> Joined 2024</span>
                </div>
                <div className="hero-stats">
                  <div className="stat"><Heart size={16} /> {stats.likesReceived} likes received</div>
                  <div className="stat"><Bookmark size={16} /> {stats.favoritesCount} favorites</div>
                  <div className="stat"><BookOpen size={16} /> {stats.authoredCount} recipes</div>
                </div>
              </div>
            </div>
            <div className="hero-actions">
              <button className="btn btn-outline" onClick={() => setTab('settings')}><Edit3 size={16} style={{marginRight:6}} /> Edit profile</button>
              <button className="btn btn-primary" onClick={() => setTab('security')}><ShieldCheck size={16} style={{marginRight:6}} /> Security</button>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="container" style={{ marginTop: '1.5rem', marginBottom: '3rem' }}>
        <div className="tabs">
          <button className={`tab ${tab==='overview'?'active':''}`} onClick={() => setTab('overview')}><UserRound size={16} /> Overview</button>
          <button className={`tab ${tab==='settings'?'active':''}`} onClick={() => setTab('settings')}><Edit3 size={16} /> Settings</button>
          <button className={`tab ${tab==='security'?'active':''}`} onClick={() => setTab('security')}><Shield size={16} /> Security</button>
        </div>

        {tab === 'overview' && (
          <div className="grid grid-3">
            <div className="card" style={{ gridColumn: 'span 2' }}>
              <div className="card-header"><h3>About</h3></div>
              <div className="card-body">
                <p style={{ color: 'var(--text-muted)' }}>
                  {user?.bio || 'No bio added yet. Update your profile to add a bio.'}
                </p>
              </div>
            </div>
            <div className="card">
              <div className="card-header"><h3>Highlights</h3></div>
              <div className="card-body">
                <ul className="list">
                  <li><BookOpen size={14} /> Recipes created: {userRecipes.length}</li>
                  <li><Bookmark size={14} /> Favorites: {favorites.length}</li>
                  <li><Info size={14} /> Member since: {user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'Recently'}</li>
                </ul>
              </div>
            </div>

            <div className="card" style={{ gridColumn: 'span 3' }}>
              <div className="card-header"><h3>Recent favorites</h3></div>
              <div className="card-body">
                <div className="grid grid-3">
                  {recentFavorites.map(r => (
                    <div key={r.id} className="mini-card">
                      <img src={r.image} alt={r.title} />
                      <div className="mini-body">
                        <span className="badge badge-secondary" style={{ fontSize: '0.7rem' }}>{r.category}</span>
                        <div className="mini-title">{r.title}</div>
                        <div className="mini-meta">{r.prepTime} • {r.calories} kcal</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'settings' && (
          <div className="grid grid-3">
            <div className="card" style={{ gridColumn: 'span 2' }}>
              <div className="card-header"><h3>Profile settings</h3></div>
              <div className="card-body">
                <div className="grid grid-2">
                  <div>
                    <label className="label">Full name</label>
                    <input className="input" defaultValue={user.name} />
                  </div>
                  <div>
                    <label className="label">Email</label>
                    <input className="input" type="email" defaultValue={user.email} />
                  </div>
                </div>
                <div>
                  <label className="label">Bio</label>
                  <textarea className="textarea" placeholder="Tell others about you..." rows={4} />
                </div>
                <div>
                  <label className="label">Dietary preferences</label>
                  <div className="chips">
                    <button className="chip">Vegetarian</button>
                    <button className="chip">Vegan</button>
                    <button className="chip">Gluten-free</button>
                    <button className="chip">Keto</button>
                  </div>
                </div>
                <div className="flex" style={{ justifyContent: 'flex-end' }}>
                  <button className="btn btn-primary"><Save size={16} style={{marginRight:6}}/> Save Changes</button>
                </div>
              </div>
            </div>
            <div className="card">
              <div className="card-header"><h3>Public profile</h3></div>
              <div className="card-body">
                <div className="switch-row">
                  <input id="prof-public" type="checkbox" defaultChecked />
                  <label htmlFor="prof-public">Make profile discoverable</label>
                </div>
                <div className="switch-row">
                  <input id="show-stats" type="checkbox" defaultChecked />
                  <label htmlFor="show-stats">Show activity stats</label>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'security' && (
          <div className="grid grid-3">
            <div className="card" style={{ gridColumn: 'span 2' }}>
              <div className="card-header"><h3>Change password</h3></div>
              <div className="card-body">
                <div className="grid grid-2">
                  <div>
                    <label className="label">Current password</label>
                    <input className="input" type="password" placeholder="••••••••" />
                  </div>
                  <div>
                    <label className="label">New password</label>
                    <input className="input" type="password" placeholder="Strong password" />
                    <div className="pw-strength"><span className="bar strong" /><span className="bar strong" /><span className="bar" /><span className="bar" /></div>
                    <div className="hint">Use 8+ characters with a mix of letters, numbers & symbols.</div>
                  </div>
                </div>
                <div className="flex" style={{ justifyContent: 'flex-end' }}>
                  <button className="btn btn-primary"><KeyRound size={16} style={{marginRight:6}}/> Update Password</button>
                </div>
              </div>
            </div>
            <div className="card">
              <div className="card-header"><h3>Two‑factor authentication</h3></div>
              <div className="card-body">
                <div className="switch-row">
                  <input id="tfa" type="checkbox" />
                  <label htmlFor="tfa">Enable 2FA for extra security</label>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Add a verification step via authenticator app when logging in.</p>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
