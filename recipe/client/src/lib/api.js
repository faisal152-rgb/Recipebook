// Use proxy in development, direct URL in production
const API_BASE_URL = import.meta.env.DEV ? '/api' : 'http://localhost:8000/api';

// Helper function for API requests
async function apiCall(method, endpoint, data = null) {
  const url = `${API_BASE_URL}${endpoint}`;
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
  };

  // Add auth token if available
  const token = localStorage.getItem('auth_token');
  if (token) {
    options.headers['Authorization'] = `Bearer ${token}`;
    console.log(`[API] Sending request to ${method} ${endpoint} with token`);
  } else {
    console.log(`[API] Sending request to ${method} ${endpoint} without token`);
  }

  if (data) {
    options.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(url, options);

    // Handle 401 Unauthorized - clear auth and redirect to login
    if (response.status === 401) {
      console.error(`[API] 401 Unauthorized on ${method} ${endpoint}`);
      const errorData = await response.json().catch(() => ({}));
      console.error('[API] Error details:', errorData);
      
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
      // Dispatch custom event for auth failure
      window.dispatchEvent(new CustomEvent('auth-failed', { detail: 'Session expired' }));
      throw new Error('Session expired. Please login again.');
    }

    if (!response.ok) {
      let errorMessage = `API Error: ${response.status}`;
      try {
        const error = await response.json();
        if (error.errors) {
          // Handle validation errors - flatten and join all error messages
          const errorMessages = Object.values(error.errors)
            .flat()
            .filter(msg => typeof msg === 'string')
            .join(', ');
          errorMessage = errorMessages || error.message || 'Validation failed';
        } else if (error.message) {
          errorMessage = error.message;
        } else if (error.error) {
          errorMessage = error.error;
        }
      } catch (e) {
        errorMessage = response.statusText || errorMessage;
      }
      throw new Error(errorMessage);
    }

    return response.json();
  } catch (err) {
    if (err instanceof TypeError) {
      throw new Error(`Network error: ${err.message}. Make sure the backend server is running at ${API_BASE_URL}`);
    }
    throw err;
  }
}

// Auth APIs
export const authAPI = {
  login: (email, password) => {
    console.log('Calling login API with POST method');
    return apiCall('POST', '/auth/login', { email, password });
  },
  register: (name, email, password) => {
    console.log('Calling register API with POST method');
    return apiCall('POST', '/auth/register', { name, email, password, password_confirmation: password });
  },
  logout: () => apiCall('POST', '/auth/logout'),
  me: () => apiCall('GET', '/auth/me'),
  updateProfile: (data) => apiCall('PUT', '/auth/profile', data),
  changePassword: (data) => apiCall('POST', '/auth/change-password', data),
};

// Recipe APIs
export const recipeAPI = {
  getAll: (page = 1) => apiCall('GET', `/recipes?page=${page}`),
  getById: (id) => apiCall('GET', `/recipes/${id}`),
  search: (query, page = 1) => apiCall('GET', `/recipes/search?q=${query}&page=${page}`),
  filter: (filters) => {
    const params = new URLSearchParams();
    if (filters.category && filters.category !== 'All') params.append('category', filters.category);
    if (filters.prepTime) params.append('prepTime', filters.prepTime);
    if (filters.maxCalories) params.append('maxCalories', filters.maxCalories);
    if (filters.q) params.append('q', filters.q);
    if (filters.sortBy) params.append('sortBy', filters.sortBy);
    if (filters.page) params.append('page', filters.page);
    return apiCall('GET', `/recipes/filter?${params.toString()}`);
  },
  getCategories: () => apiCall('GET', '/categories'),
  create: (data) => apiCall('POST', '/recipes', data),
  update: (id, data) => apiCall('PUT', `/recipes/${id}`, data),
  delete: (id) => apiCall('DELETE', `/recipes/${id}`),
  getUserRecipes: (page = 1) => apiCall('GET', `/user/recipes?page=${page}`),
};

// Favorite APIs
export const favoriteAPI = {
  toggle: (recipeId) => apiCall('POST', `/favorites/${recipeId}`),
  getAll: () => apiCall('GET', '/favorites'),
};

// Like APIs
export const likeAPI = {
  toggle: (recipeId) => apiCall('POST', `/likes/${recipeId}`),
  getAll: () => apiCall('GET', '/likes'),
};

// User APIs
export const userAPI = {
  getProfile: () => apiCall('GET', '/profile'),
  getStats: () => apiCall('GET', '/profile/stats'),
};

// Collection APIs
export const collectionAPI = {
  getAll: () => apiCall('GET', '/collections'),
  getPublic: () => apiCall('GET', '/collections/public'),
  getById: (id) => apiCall('GET', `/collections/${id}`),
  create: (data) => apiCall('POST', '/collections', data),
  update: (id, data) => apiCall('PUT', `/collections/${id}`, data),
  delete: (id) => apiCall('DELETE', `/collections/${id}`),
  addRecipe: (collectionId, recipeId) => apiCall('POST', `/collections/${collectionId}/recipes`, { recipe_id: recipeId }),
  removeRecipe: (collectionId, recipeId) => apiCall('DELETE', `/collections/${collectionId}/recipes/${recipeId}`),
  follow: (collectionId) => apiCall('POST', `/collections/${collectionId}/follow`),
};

// Admin APIs
export const adminAPI = {
  getUsers: () => apiCall('GET', '/admin/users'),
  getRecipes: () => apiCall('GET', '/admin/recipes'),
  getPendingRecipes: (limit = 3) => apiCall('GET', `/admin/pending-recipes?limit=${limit}`),
  getStats: () => apiCall('GET', '/admin/stats'),
  deleteUser: (id) => apiCall('DELETE', `/admin/users/${id}`),
  deleteRecipe: (id) => apiCall('DELETE', `/admin/recipes/${id}`),
  approveRecipe: (id) => apiCall('POST', `/admin/recipes/${id}/approve`),
  rejectRecipe: (id) => apiCall('POST', `/admin/recipes/${id}/reject`),
  addCategory: (name) => apiCall('POST', '/admin/categories', { name }),
  deleteCategory: (name) => apiCall('DELETE', `/admin/categories/${name}`),
};

// Community APIs
export const communityAPI = {
  getStats: () => apiCall('GET', '/community/stats'),
};

// View APIs
export const viewAPI = {
  recordView: (recipeId) => apiCall('POST', `/recipes/${recipeId}/view`),
  getStats: (recipeId) => apiCall('GET', `/recipes/${recipeId}/stats`),
  getTrending: (limit = 10, days = 7) => apiCall('GET', `/views/trending?limit=${limit}&days=${days}`),
  getAllStats: () => apiCall('GET', '/admin/views/stats'),
};

// AI Chef APIs
export const aiChefAPI = {
  suggestRecipes: (ingredients) => apiCall('POST', '/ai-chef/suggest', { ingredients }),
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append('image', file);
    
    const url = `${API_BASE_URL}/ai-chef/upload-image`;
    const options = {
      method: 'POST',
      credentials: 'include',
    };

    const token = localStorage.getItem('auth_token');
    if (token) {
      options.headers = { 'Authorization': `Bearer ${token}` };
    }

    return fetch(url, { ...options, body: formData })
      .then(response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .catch(err => {
        throw new Error(`Network error: ${err.message}`);
      });
  },
  processVoiceInput: (transcript) => apiCall('POST', '/ai-chef/process-voice', { transcript }),
};
