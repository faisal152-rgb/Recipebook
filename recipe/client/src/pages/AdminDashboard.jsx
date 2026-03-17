import { useMemo, useState, useEffect } from 'react';
import { recipeAPI, adminAPI, viewAPI } from '../lib/api';
import {
  Users, BookOpen, AlertCircle, TrendingUp, TrendingDown, Download, Settings,
  Search, Filter, ChevronLeft, ChevronRight, Eye, Trash2, ShieldCheck, PlusCircle
} from 'lucide-react';
import '../styles/admin.css';

const PAGE_SIZE = 5;

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview'); // overview | users | recipes | categories | settings

  // Users state
  const [users, setUsers] = useState([]);
  const [userQuery, setUserQuery] = useState('');
  const [userRole, setUserRole] = useState('all');
  const [userPage, setUserPage] = useState(1);
  const [usersLoading, setUsersLoading] = useState(true);

  // Recipes state
  const [recipes, setRecipes] = useState([]);
  const [recipeQuery, setRecipeQuery] = useState('');
  const [recipeCategory, setRecipeCategory] = useState('All');
  const [recipeSort, setRecipeSort] = useState('latest');
  const [recipePage, setRecipePage] = useState(1);
  const [recipesLoading, setRecipesLoading] = useState(true);

  // Categories state
  const [categories, setCategories] = useState([]);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [showAddCategoryInput, setShowAddCategoryInput] = useState(false);
  const [addingCategory, setAddingCategory] = useState(false);

  // Views state
  const [viewStats, setViewStats] = useState([]);
  const [viewsLoading, setViewsLoading] = useState(true);

  // Fetch data on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersData, recipesData, categoriesData] = await Promise.all([
          adminAPI.getUsers(),
          adminAPI.getRecipes(),
          recipeAPI.getCategories()
        ]);
        // Handle both old and new response formats
        setUsers(usersData.data || usersData || []);
        setRecipes(recipesData.data || recipesData || []);
        setCategories(Array.isArray(categoriesData) ? categoriesData : categoriesData.categories || []);
      } catch (error) {
        console.error('Error fetching admin data:', error);
        setUsers([]);
        setRecipes([]);
        setCategories([]);
      } finally {
        setUsersLoading(false);
        setRecipesLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter(u => {
      const q = userQuery.toLowerCase();
      const inQuery = !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
      const inRole = userRole === 'all' || u.role === userRole;
      return inQuery && inRole;
    });
  }, [users, userQuery, userRole]);

  const usersTotalPages = Math.max(1, Math.ceil(filteredUsers.length / PAGE_SIZE));
  const pagedUsers = filteredUsers.slice((userPage - 1) * PAGE_SIZE, userPage * PAGE_SIZE);

  const filteredRecipes = useMemo(() => {
    const list = recipes.filter(r => {
      const q = recipeQuery.toLowerCase();
      const authorName = r.author?.name || r.author_name || 'Unknown';
      const inQuery = !q || r.title.toLowerCase().includes(q) || r.description.toLowerCase().includes(q) || authorName.toLowerCase().includes(q);
      const inCat = recipeCategory === 'All' || r.category === recipeCategory;
      return inQuery && inCat;
    });

    if (recipeSort === 'latest') list.sort((a,b) => new Date(b.created_at || b.createdAt) - new Date(a.created_at || a.createdAt));
    if (recipeSort === 'popular') list.sort((a,b) => (b.likes||0) - (a.likes||0));
    if (recipeSort === 'calories-low') list.sort((a,b) => a.calories - b.calories);
    if (recipeSort === 'calories-high') list.sort((a,b) => b.calories - a.calories);
    return list;
  }, [recipes, recipeQuery, recipeCategory, recipeSort]);

  const recipesTotalPages = Math.max(1, Math.ceil(filteredRecipes.length / PAGE_SIZE));
  const pagedRecipes = filteredRecipes.slice((recipePage - 1) * PAGE_SIZE, recipePage * PAGE_SIZE);

  const pendingApprovals = useMemo(() => recipes.slice(0, 3), [recipes]);

  const deleteUser = async (id) => {
    try {
      await adminAPI.deleteUser(id);
      setUsers(prev => prev.filter(u => u.id !== id));
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  const deleteRecipe = async (id) => {
    try {
      await adminAPI.deleteRecipe(id);
      setRecipes(prev => prev.filter(r => r.id !== id));
    } catch (error) {
      console.error('Error deleting recipe:', error);
    }
  };

  const approveRecipe = async (id) => {
    try {
      await adminAPI.approveRecipe(id);
      setRecipes(prev => prev.map(r => r.id === id ? { ...r, status: 'approved' } : r));
    } catch (error) {
      console.error('Error approving recipe:', error);
    }
  };

  const rejectRecipe = async (id) => {
    try {
      await adminAPI.rejectRecipe(id);
      setRecipes(prev => prev.map(r => r.id === id ? { ...r, status: 'rejected' } : r));
    } catch (error) {
      console.error('Error rejecting recipe:', error);
    }
  };

  const addCategory = async () => {
    if (!newCategoryName.trim()) {
      return;
    }

    setAddingCategory(true);
    try {
      const response = await adminAPI.addCategory(newCategoryName.trim());
      // Update categories with the response from server
      const updatedCategories = response.categories || [...categories, newCategoryName.trim()];
      setCategories(updatedCategories);
      setNewCategoryName('');
      setShowAddCategoryInput(false);
      
      // Refetch categories to ensure sync
      try {
        const categoriesData = await recipeAPI.getCategories();
        const cats = Array.isArray(categoriesData) ? categoriesData : categoriesData.categories || [];
        setCategories(cats);
      } catch (err) {
        console.log('Could not refetch categories, using response data');
      }
    } catch (error) {
      console.error('Error adding category:', error);
    } finally {
      setAddingCategory(false);
    }
  };

  const deleteCategory = async (categoryName) => {
    try {
      const response = await adminAPI.deleteCategory(categoryName);
      setCategories(response.categories || categories.filter(c => c !== categoryName));
    } catch (error) {
      console.error('Error deleting category:', error);
    }
  };

  // Stats
  const stats = useMemo(() => ({
    totalUsers: users.length,
    totalRecipes: recipes.length,
    approvals: recipes.filter(r => r.status === 'pending').length,
  }), [users.length, recipes.length]);

  return (
    <div className="container" style={{ padding: '1.5rem 1rem' }}>
      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p className="muted">Monitor platform activity and manage content</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-outline"><Download size={16} style={{marginRight:6}}/> Export</button>
          <button className="btn btn-primary"><Settings size={16} style={{marginRight:6}}/> System Settings</button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="stats-grid">
        <div className="stat-card card">
          <div className="stat-top">
            <span className="label">Total Users</span>
            <Users size={16} className="icon-muted" />
          </div>
          <div className="stat-value">{stats.totalUsers}</div>
          <div className="trend up"><TrendingUp size={14} /> +12% MoM</div>
        </div>
        <div className="stat-card card">
          <div className="stat-top">
            <span className="label">Active Recipes</span>
            <BookOpen size={16} className="icon-muted" />
          </div>
          <div className="stat-value">{stats.totalRecipes}</div>
          <div className="trend up"><TrendingUp size={14} /> +8 this week</div>
        </div>
        <div className="stat-card card">
          <div className="stat-top">
            <span className="label">Pending Approvals</span>
            <AlertCircle size={16} color="#d97706" />
          </div>
          <div className="stat-value">{stats.approvals}</div>
          <div className="trend down"><TrendingDown size={14} /> -2 today</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="admin-tabs">
        <button className={`admin-tab ${activeTab==='overview'?'active':''}`} onClick={()=>setActiveTab('overview')}>Overview</button>
        <button className={`admin-tab ${activeTab==='users'?'active':''}`} onClick={()=>setActiveTab('users')}>Users</button>
        <button className={`admin-tab ${activeTab==='recipes'?'active':''}`} onClick={()=>setActiveTab('recipes')}>Recipes</button>
        <button className={`admin-tab ${activeTab==='views'?'active':''}`} onClick={()=>setActiveTab('views')}>Views</button>
        <button className={`admin-tab ${activeTab==='categories'?'active':''}`} onClick={()=>setActiveTab('categories')}>Categories</button>
        <button className={`admin-tab ${activeTab==='settings'?'active':''}`} onClick={()=>setActiveTab('settings')}>Settings</button>
      </div>

      {/* Overview */}
      {activeTab === 'overview' && (
        <div className="grid grid-3" style={{ marginBottom: '2rem' }}>
          <div className="card" style={{ gridColumn: 'span 2' }}>
            <div className="card-header"><h3>Approvals queue</h3></div>
            <div className="card-body">
              <div className="approvals-list">
                {pendingApprovals.filter(r => r.status === 'pending').map(r => (
                  <div key={r.id} className="approval-item">
                    <img src={r.image} alt={r.title} />
                    <div className="approval-body">
                      <div className="title">{r.title}</div>
                      <div className="muted">{r.author?.name || r.author_name || 'Unknown'} • {r.category}</div>
                    </div>
                    <div className="approval-actions">
                      <button className="btn btn-outline" onClick={() => approveRecipe(r.id)}><ShieldCheck size={14} style={{marginRight:6}}/>Approve</button>
                      <button className="btn btn-ghost" onClick={() => rejectRecipe(r.id)}><Trash2 size={14} color="var(--danger)"/> Reject</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-header"><h3>Quick actions</h3></div>
            <div className="card-body">
              <div className="quick-grid">
                <button className="quick"><PlusCircle size={16} /> New Recipe</button>
                <button className="quick"><Users size={16} /> Invite User</button>
                <button className="quick"><Settings size={16} /> Platform Settings</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Users */}
      {activeTab === 'users' && (
        <div className="card">
          <div className="toolbar">
            <div className="searchbox"><Search size={16} /><input placeholder="Search users..." value={userQuery} onChange={e=>{ setUserQuery(e.target.value); setUserPage(1); }} /></div>
            <div className="filters">
              <div className="select-like"><Filter size={14} /><select value={userRole} onChange={e=>{ setUserRole(e.target.value); setUserPage(1); }}><option value="all">All roles</option><option value="user">User</option><option value="admin">Admin</option></select></div>
            </div>
          </div>
          <div className="table-container">
            <table className="table table-modern">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pagedUsers.map(u => (
                  <tr key={u.id}>
                    <td>
                      <div className="cell-user">
                        <img src={u.avatar} alt={u.name} />
                        <div>
                          <div className="title">{u.name}</div>
                          <div className="muted">ID: {u.id}</div>
                        </div>
                      </div>
                    </td>
                    <td>{u.email}</td>
                    <td><span className={`badge ${u.role==='admin'?'badge-primary':'badge-secondary'}`}>{u.role}</span></td>
                    <td><span className="status success">Active</span></td>
                    <td style={{ textAlign: 'right' }}>
                      <button className="btn btn-ghost btn-icon" title="View"><Eye size={16} /></button>
                      <button className="btn btn-ghost btn-icon" title="Delete" onClick={()=>deleteUser(u.id)}><Trash2 size={16} color="var(--danger)" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="pagination">
            <button className="btn btn-outline btn-sm" disabled={userPage===1} onClick={()=>setUserPage(p=>Math.max(1,p-1))}><ChevronLeft size={16}/></button>
            <span className="muted">Page {userPage} of {usersTotalPages}</span>
            <button className="btn btn-outline btn-sm" disabled={userPage===usersTotalPages} onClick={()=>setUserPage(p=>Math.min(usersTotalPages,p+1))}><ChevronRight size={16}/></button>
          </div>
        </div>
      )}

      {/* Recipes */}
      {activeTab === 'recipes' && (
        <div className="card">
          <div className="toolbar">
            <div className="searchbox"><Search size={16} /><input placeholder="Search recipes, author..." value={recipeQuery} onChange={e=>{ setRecipeQuery(e.target.value); setRecipePage(1); }} /></div>
            <div className="filters">
              <div className="select-like"><Filter size={14} /><select value={recipeCategory} onChange={e=>{ setRecipeCategory(e.target.value); setRecipePage(1); }}>{['All',...categories].map(c => <option key={c} value={c}>{c}</option>)}</select></div>
              <div className="select-like"><select value={recipeSort} onChange={e=>{ setRecipeSort(e.target.value); setRecipePage(1); }}><option value="latest">Latest</option><option value="popular">Most Popular</option><option value="calories-low">Low Calories</option><option value="calories-high">High Calories</option></select></div>
            </div>
          </div>
          <div className="table-container">
            <table className="table table-modern">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Author</th>
                  <th>Category</th>
                  <th>Likes</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pagedRecipes.map(r => (
                  <tr key={r.id}>
                    <td>
                      <div className="cell-recipe">
                        <img src={r.image} alt={r.title} />
                        <div>
                          <div className="title">{r.title}</div>
                          <div className="muted">{r.prep_time || r.prepTime} • {r.calories} kcal</div>
                        </div>
                      </div>
                    </td>
                    <td>{r.author?.name || r.author_name || r.authorName || 'Unknown'}</td>
                    <td><span className="badge badge-secondary">{r.category}</span></td>
                    <td>{r.likes}</td>
                    <td style={{ textAlign: 'right' }}>
                      <button className="btn btn-ghost btn-icon" title="View"><Eye size={16} /></button>
                      <button className="btn btn-ghost btn-icon" title="Delete" onClick={()=>deleteRecipe(r.id)}><Trash2 size={16} color="var(--danger)" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="pagination">
            <button className="btn btn-outline btn-sm" disabled={recipePage===1} onClick={()=>setRecipePage(p=>Math.max(1,p-1))}><ChevronLeft size={16}/></button>
            <span className="muted">Page {recipePage} of {recipesTotalPages}</span>
            <button className="btn btn-outline btn-sm" disabled={recipePage===recipesTotalPages} onClick={()=>setRecipePage(p=>Math.min(recipesTotalPages,p+1))}><ChevronRight size={16}/></button>
          </div>
        </div>
      )}

      {/* Views */}
      {activeTab === 'views' && (
        <div className="card">
          <div className="card-header"><h3>Recipe View Statistics</h3></div>
          <div className="card-body">
            <div className="table-container">
              <table className="table table-modern">
                <thead>
                  <tr>
                    <th>Recipe Title</th>
                    <th>Total Views</th>
                    <th>Unique Viewers</th>
                    <th>Likes</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recipes.sort((a, b) => (b.view_count || 0) - (a.view_count || 0)).slice(0, 10).map(r => (
                    <tr key={r.id}>
                      <td>
                        <div className="cell-recipe">
                          <img src={r.image} alt={r.title} />
                          <div>
                            <div className="title">{r.title}</div>
                            <div className="muted">{r.author?.name || r.author_name || 'Unknown'}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <Eye size={16} />
                          <span>{r.view_count || 0}</span>
                        </div>
                      </td>
                      <td>
                        <span style={{ fontWeight: 'bold' }}>{r.unique_viewers || 0}</span>
                      </td>
                      <td>{r.likes || 0}</td>
                      <td style={{ textAlign: 'right' }}>
                        <button className="btn btn-ghost btn-icon" title="View"><Eye size={16} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Categories */}
      {activeTab === 'categories' && (
        <div className="card">
          <div className="card-header"><h3>Manage Categories</h3></div>
          <div className="card-body">
            <div className="pills">
              {categories.map(c => (
                <div key={c} className="pill-with-delete" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: '1px solid var(--border)', padding: '0.35rem 0.75rem', borderRadius: '999px', background: '#fff' }}>
                  <span>{c}</span>
                  <button 
                    className="btn btn-ghost btn-icon" 
                    style={{ padding: '0', width: '20px', height: '20px' }}
                    onClick={() => deleteCategory(c)}
                    title="Delete category"
                  >
                    <Trash2 size={14} color="var(--danger)" />
                  </button>
                </div>
              ))}
              {showAddCategoryInput ? (
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                  <input 
                    type="text" 
                    placeholder="Category name" 
                    value={newCategoryName}
                    onChange={e => setNewCategoryName(e.target.value)}
                    onKeyPress={e => e.key === 'Enter' && addCategory()}
                    style={{ padding: '0.35rem 0.75rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', fontSize: '0.9rem' }}
                    autoFocus
                  />
                  <button 
                    className="btn btn-outline btn-sm" 
                    onClick={addCategory}
                    disabled={addingCategory}
                  >
                    {addingCategory ? 'Adding...' : 'Add'}
                  </button>
                  <button 
                    className="btn btn-ghost btn-sm" 
                    onClick={() => {
                      setShowAddCategoryInput(false);
                      setNewCategoryName('');
                    }}
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button 
                  className="btn btn-outline btn-sm"
                  onClick={() => setShowAddCategoryInput(true)}
                >
                  <PlusCircle size={14} style={{marginRight:6}}/> Add Category
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Settings */}
      {activeTab === 'settings' && (
        <div className="card">
          <div className="card-header"><h3>Platform Settings</h3></div>
          <div className="card-body settings-grid">
            <div>
              <label className="label">Maintenance mode</label>
              <div className="switch-row"><input id="maint" type="checkbox"/><label htmlFor="maint">Temporarily disable user actions</label></div>
            </div>
            <div>
              <label className="label">Default user role</label>
              <select className="select"><option>User</option><option>Admin</option></select>
            </div>
            <div>
              <label className="label">Recipe auto-approval</label>
              <div className="switch-row"><input id="auto" type="checkbox" defaultChecked/><label htmlFor="auto">Auto-approve trusted authors</label></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
