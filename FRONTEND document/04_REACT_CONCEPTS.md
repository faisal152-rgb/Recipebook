# React Concepts Used in SmartRecipeBook Frontend

## Overview
The SmartRecipeBook frontend is built with React, a JavaScript library for building user interfaces with component-based architecture. The project uses modern React patterns including hooks, context API, and functional components.

---

## 1. **Components**

### Functional Components
```jsx
export default function Home() {
  return (
    <div>
      <h1>Welcome to SmartRecipe</h1>
      <p>Discover amazing recipes</p>
    </div>
  );
}
```

**Concepts:**
- Function-based components
- Return JSX
- Default export

### Component Props
```jsx
function RecipeCard({ recipe, onFavorite }) {
  return (
    <div className="card">
      <h3>{recipe.title}</h3>
      <p>{recipe.description}</p>
      <button onClick={() => onFavorite(recipe.id)}>
        Save Recipe
      </button>
    </div>
  );
}

// Usage
<RecipeCard recipe={recipe} onFavorite={handleFavorite} />
```

**Concepts:**
- Props as function parameters
- Destructuring props
- Passing callbacks

### Component Composition
```jsx
export default function Layout({ children }) {
  return (
    <div className="app">
      <nav className="navbar">
        {/* Navigation */}
      </nav>
      <main>
        {children}
      </main>
      <footer>
        {/* Footer */}
      </footer>
    </div>
  );
}

// Usage
<Layout>
  <Home />
</Layout>
```

**Concepts:**
- Children prop
- Component wrapping
- Layout composition

---

## 2. **JSX (JavaScript XML)**

### JSX Syntax
```jsx
const element = (
  <div className="container">
    <h1>Hello, {name}!</h1>
    <p>Welcome to {appName}</p>
  </div>
);
```

**Concepts:**
- HTML-like syntax in JavaScript
- Expression interpolation with {}
- Attribute naming (className instead of class)

### Conditional Rendering
```jsx
{user ? (
  <div className="user-menu">
    <span>{user.name}</span>
    <button onClick={logout}>Logout</button>
  </div>
) : (
  <div className="auth-buttons">
    <button>Login</button>
    <button>Sign Up</button>
  </div>
)}
```

**Concepts:**
- Ternary operator
- Conditional JSX
- Logical AND operator

### List Rendering
```jsx
{recipes.map((recipe) => (
  <RecipeCard 
    key={recipe.id} 
    recipe={recipe}
    onFavorite={handleFavorite}
  />
))}
```

**Concepts:**
- Map function for lists
- Key prop for list items
- Unique identifiers

### Inline Styles
```jsx
<div style={{ 
  backgroundColor: '#f3f4f6', 
  padding: '2rem',
  borderRadius: '8px'
}}>
  Content
</div>
```

**Concepts:**
- Object syntax for styles
- CamelCase property names
- Dynamic styling

---

## 3. **Hooks**

### useState Hook
```jsx
import { useState } from 'react';

export default function SearchRecipes() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = (e) => {
    setQuery(e.target.value);
  };

  return (
    <div>
      <input 
        value={query}
        onChange={handleSearch}
        placeholder="Search recipes..."
      />
      {loading && <p>Loading...</p>}
      {results.map(r => <RecipeCard key={r.id} recipe={r} />)}
    </div>
  );
}
```

**Concepts:**
- State management
- State setter function
- Multiple state variables
- State updates trigger re-render

### useEffect Hook
```jsx
import { useEffect, useState } from 'react';

export default function RecipeDetail() {
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const data = await recipeAPI.getById(recipeId);
        setRecipe(data);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [recipeId]); // Dependency array

  if (loading) return <p>Loading...</p>;
  if (!recipe) return <p>Recipe not found</p>;

  return <div>{recipe.title}</div>;
}
```

**Concepts:**
- Side effects
- Dependency array
- Cleanup function
- Async operations in effects

### useContext Hook
```jsx
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Profile() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div>
      <h1>{user.name}</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

**Concepts:**
- Context consumption
- Accessing context values
- Context provider pattern

### useLocation Hook (Wouter)
```jsx
import { useLocation } from 'wouter';

export default function Navigation() {
  const [location, setLocation] = useLocation();

  return (
    <nav>
      <button onClick={() => setLocation('/')}>Home</button>
      <button onClick={() => setLocation('/recipes')}>Recipes</button>
      <p>Current: {location}</p>
    </nav>
  );
}
```

**Concepts:**
- Client-side routing
- Navigation
- URL parameters

### useRoute Hook (Wouter)
```jsx
import { useRoute } from 'wouter';

export default function RecipeDetail() {
  const [match, params] = useRoute('/recipe/:id');

  if (!match) return null;

  return <div>Recipe ID: {params.id}</div>;
}
```

**Concepts:**
- Route matching
- URL parameters extraction
- Dynamic routing

### useMemo Hook
```jsx
import { useMemo } from 'react';

export default function RecipeList() {
  const [recipes, setRecipes] = useState([]);
  const [sortBy, setSortBy] = useState('latest');

  const sorted = useMemo(() => {
    const list = [...recipes];
    if (sortBy === 'latest') {
      list.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    }
    if (sortBy === 'popular') {
      list.sort((a, b) => b.likes - a.likes);
    }
    return list;
  }, [recipes, sortBy]);

  return (
    <div>
      {sorted.map(r => <RecipeCard key={r.id} recipe={r} />)}
    </div>
  );
}
```

**Concepts:**
- Memoization
- Performance optimization
- Dependency array
- Expensive computations

### useRef Hook
```jsx
import { useRef } from 'react';

export default function FileUpload() {
  const fileInputRef = useRef(null);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      console.log('File selected:', file.name);
    }
  };

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />
      <button onClick={handleClick}>Upload File</button>
    </div>
  );
}
```

**Concepts:**
- Direct DOM access
- Persistent values
- Not causing re-renders

---

## 4. **Context API**

### Creating Context
```jsx
import { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const login = (userData, token) => {
    localStorage.setItem('auth_token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const isAuthenticated = () => {
    return !!user && !!localStorage.getItem('auth_token');
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
```

**Concepts:**
- Context creation
- Provider component
- Custom hook for context
- Error handling

### Using Context
```jsx
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user, logout, isAuthenticated } = useAuth();

  if (!isAuthenticated()) {
    return <p>Please login</p>;
  }

  return (
    <div>
      <h1>{user.name}</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

**Concepts:**
- Consuming context
- Using custom hooks
- Conditional rendering

### Multiple Contexts
```jsx
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <FavoritesProvider>
          <LikesProvider>
            <Router />
          </LikesProvider>
        </FavoritesProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
```

**Concepts:**
- Nested providers
- Context composition
- Provider hierarchy

---

## 5. **Event Handling**

### Click Events
```jsx
const handleClick = (id) => {
  console.log(`Clicked: ${id}`);
};

<button onClick={() => handleClick(recipe.id)}>
  View Recipe
</button>
```

**Concepts:**
- onClick handler
- Arrow function for parameters
- Event binding

### Form Events
```jsx
const handleSubmit = async (e) => {
  e.preventDefault();
  e.stopPropagation();
  
  try {
    await authAPI.login(email, password);
    setLocation('/');
  } catch (error) {
    setError(error.message);
  }
};

<form onSubmit={handleSubmit}>
  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
  <button type="submit">Login</button>
</form>
```

**Concepts:**
- preventDefault
- stopPropagation
- Form submission
- Input handling

### Keyboard Events
```jsx
const handleKeyPress = (e) => {
  if (e.key === 'Enter' && searchInput.trim()) {
    setLocation(`/explore?search=${encodeURIComponent(searchInput)}`);
    setSearchInput('');
  }
};

<input 
  onKeyPress={handleKeyPress}
  placeholder="Search recipes..."
/>
```

**Concepts:**
- Keyboard event handling
- Key detection
- Event properties

### Change Events
```jsx
const handleChange = (e) => {
  setFormData({ 
    ...formData, 
    [e.target.name]: e.target.value 
  });
};

<input 
  name="title"
  value={formData.title}
  onChange={handleChange}
/>
```

**Concepts:**
- onChange handler
- Computed property names
- Form state management

---

## 6. **Conditional Rendering**

### Ternary Operator
```jsx
{user ? (
  <div className="user-menu">
    <span>{user.name}</span>
    <button onClick={logout}>Logout</button>
  </div>
) : (
  <div className="auth-buttons">
    <Link href="/auth">Login</Link>
  </div>
)}
```

**Concept:** Inline conditional rendering

### Logical AND Operator
```jsx
{isLoading && <LoadingSpinner />}
{recipes.length > 0 && <RecipeList recipes={recipes} />}
{error && <ErrorMessage error={error} />}
```

**Concepts:**
- Short-circuit evaluation
- Conditional rendering
- Falsy values

### If-Else Statements
```jsx
if (loading) {
  return <LoadingSpinner />;
}

if (!recipe) {
  return <NotFoundPage />;
}

return <RecipeDetail recipe={recipe} />;
```

**Concepts:**
- Early returns
- Multiple conditions
- Component rendering

---

## 7. **List Rendering**

### Basic List
```jsx
{recipes.map((recipe) => (
  <RecipeCard key={recipe.id} recipe={recipe} />
))}
```

**Concepts:**
- Map function
- Key prop
- Unique identifiers

### Filtered List
```jsx
{recipes
  .filter(r => r.category === selectedCategory)
  .map(r => (
    <RecipeCard key={r.id} recipe={r} />
  ))
}
```

**Concepts:**
- Filter before map
- Chaining methods
- Conditional rendering

### Sorted List
```jsx
{recipes
  .sort((a, b) => {
    if (sortBy === 'latest') {
      return new Date(b.created_at) - new Date(a.created_at);
    }
    if (sortBy === 'popular') {
      return b.likes - a.likes;
    }
    return 0;
  })
  .map(r => (
    <RecipeCard key={r.id} recipe={r} />
  ))
}
```

**Concepts:**
- Sort before map
- Comparison functions
- Multiple sort criteria

---

## 8. **Forms**

### Controlled Components
```jsx
export default function AddRecipe() {
  const [formData, setFormData] = useState({
    title: '',
    category: 'Breakfast',
    description: '',
    prepTime: '',
    calories: ''
  });

  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await recipeAPI.create(formData);
    setLocation('/recipes');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        name="title"
        value={formData.title}
        onChange={handleChange}
        required
      />
      <select 
        name="category"
        value={formData.category}
        onChange={handleChange}
      >
        <option>Breakfast</option>
        <option>Lunch</option>
      </select>
      <button type="submit">Publish Recipe</button>
    </form>
  );
}
```

**Concepts:**
- Controlled inputs
- State management
- Form submission
- Input validation

### Dynamic Form Fields
```jsx
const [ingredients, setIngredients] = useState(['']);

const addIngredient = () => setIngredients([...ingredients, '']);

const removeIngredient = (index) => {
  setIngredients(ingredients.filter((_, i) => i !== index));
};

const updateIngredient = (index, value) => {
  const newIngs = [...ingredients];
  newIngs[index] = value;
  setIngredients(newIngs);
};

{ingredients.map((ing, i) => (
  <div key={i}>
    <input 
      value={ing}
      onChange={(e) => updateIngredient(i, e.target.value)}
      placeholder={`Ingredient ${i + 1}`}
    />
    {ingredients.length > 1 && (
      <button onClick={() => removeIngredient(i)}>Remove</button>
    )}
  </div>
))}
<button onClick={addIngredient}>Add Ingredient</button>
```

**Concepts:**
- Dynamic array state
- Array manipulation
- Index-based updates

---

## 9. **API Integration**

### Fetch Data
```jsx
useEffect(() => {
  const fetchRecipes = async () => {
    try {
      setLoading(true);
      const data = await recipeAPI.getAll();
      setRecipes(data.data || data);
    } catch (error) {
      console.error('Error:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  fetchRecipes();
}, []);
```

**Concepts:**
- Async data fetching
- Error handling
- Loading states
- Dependency array

### Parallel Requests
```jsx
useEffect(() => {
  const fetchData = async () => {
    try {
      const [recipes, categories] = await Promise.all([
        recipeAPI.getAll(),
        recipeAPI.getCategories()
      ]);
      setRecipes(recipes);
      setCategories(categories);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  fetchData();
}, []);
```

**Concepts:**
- Promise.all
- Parallel execution
- Destructuring results

### Mutation (Create/Update/Delete)
```jsx
const handleCreateRecipe = async (recipeData) => {
  try {
    setIsLoading(true);
    const response = await recipeAPI.create(recipeData);
    setRecipes([response, ...recipes]);
    setLocation('/recipes');
  } catch (error) {
    setError(error.message);
  } finally {
    setIsLoading(false);
  }
};

const handleDeleteRecipe = async (id) => {
  try {
    await recipeAPI.delete(id);
    setRecipes(recipes.filter(r => r.id !== id));
  } catch (error) {
    console.error('Error:', error);
  }
};
```

**Concepts:**
- Create operations
- Delete operations
- State updates after mutations
- Error handling

---

## 10. **Routing**

### Route Definition
```jsx
import { Switch, Route } from 'wouter';

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/recipes" component={Recipes} />
      <Route path="/recipe/:id" component={RecipeDetail} />
      <Route path="/auth" component={Auth} />
      <Route component={NotFound} />
    </Switch>
  );
}
```

**Concepts:**
- Route matching
- Dynamic routes
- Fallback route

### Protected Routes
```jsx
export function ProtectedRoute({ component: Component, ...props }) {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isAuthenticated()) {
      setLocation('/auth');
    }
  }, [isAuthenticated, setLocation]);

  if (!isAuthenticated()) {
    return null;
  }

  return <Component {...props} />;
}

// Usage
<Route path="/recipes" component={(props) => <ProtectedRoute component={Recipes} {...props} />} />
```

**Concepts:**
- Authentication check
- Conditional routing
- Redirect on auth failure

### Navigation
```jsx
import { Link, useLocation } from 'wouter';

export default function Navigation() {
  const [location, setLocation] = useLocation();

  return (
    <nav>
      <Link href="/">Home</Link>
      <Link href="/recipes">Recipes</Link>
      <button onClick={() => setLocation('/auth')}>Login</button>
    </nav>
  );
}
```

**Concepts:**
- Link component
- Programmatic navigation
- Current location

---

## 11. **Performance Optimization**

### useMemo
```jsx
const sorted = useMemo(() => {
  return recipes.sort((a, b) => {
    if (sortBy === 'latest') {
      return new Date(b.created_at) - new Date(a.created_at);
    }
    return 0;
  });
}, [recipes, sortBy]);
```

**Concepts:**
- Memoization
- Expensive computations
- Dependency tracking

### Key Prop
```jsx
{recipes.map((recipe) => (
  <RecipeCard key={recipe.id} recipe={recipe} />
))}
```

**Concepts:**
- List reconciliation
- Unique identifiers
- Preventing re-renders

### Lazy Loading
```jsx
const AIChef = lazy(() => import('./pages/AIChef'));

<Suspense fallback={<LoadingSpinner />}>
  <AIChef />
</Suspense>
```

**Concepts:**
- Code splitting
- Dynamic imports
- Suspense boundary

---

## 12. **State Management Patterns**

### Local State
```jsx
const [query, setQuery] = useState('');
const [results, setResults] = useState([]);
```

**Concept:** Component-level state

### Lifted State
```jsx
export default function RecipeList() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  return (
    <div>
      <CategoryFilter 
        selected={selectedCategory}
        onChange={setSelectedCategory}
      />
      <RecipeGrid category={selectedCategory} />
    </div>
  );
}
```

**Concepts:**
- Shared state
- Parent-child communication
- Props drilling

### Context State
```jsx
const { favorites, toggleFavorite } = useFavorites();
const { user, logout } = useAuth();
```

**Concepts:**
- Global state
- Context consumption
- Avoiding prop drilling

---

## 13. **Custom Hooks**

### Creating Custom Hooks
```jsx
function useFavorites() {
  const [favorites, setFavorites] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const data = await favoriteAPI.getAll();
        const favoritesMap = {};
        (data.data || data).forEach(recipe => {
          favoritesMap[recipe.id] = true;
        });
        setFavorites(favoritesMap);
      } finally {
        setLoading(false);
      }
    };
    fetchFavorites();
  }, []);

  const toggleFavorite = async (recipeId) => {
    try {
      await favoriteAPI.toggle(recipeId);
      setFavorites(prev => ({
        ...prev,
        [recipeId]: !prev[recipeId]
      }));
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const isFavorite = (recipeId) => {
    return favorites[recipeId] || false;
  };

  return { favorites, toggleFavorite, isFavorite, loading };
}
```

**Concepts:**
- Reusable logic
- Hook composition
- State encapsulation

### Using Custom Hooks
```jsx
export default function RecipeCard({ recipe }) {
  const { favorites, toggleFavorite } = useFavorites();

  return (
    <div className="card">
      <h3>{recipe.title}</h3>
      <button 
        onClick={() => toggleFavorite(recipe.id)}
        className={favorites[recipe.id] ? 'favorited' : ''}
      >
        {favorites[recipe.id] ? 'Saved' : 'Save'}
      </button>
    </div>
  );
}
```

**Concepts:**
- Hook reusability
- Simplified components
- Logic separation

---

## 14. **Error Boundaries**

### Error Handling in Components
```jsx
export default function RecipeDetail() {
  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const data = await recipeAPI.getById(recipeId);
        setRecipe(data);
      } catch (err) {
        setError(err.message);
      }
    };
    fetchRecipe();
  }, [recipeId]);

  if (error) {
    return <ErrorMessage error={error} />;
  }

  if (!recipe) {
    return <NotFoundPage />;
  }

  return <RecipeDetail recipe={recipe} />;
}
```

**Concepts:**
- Error states
- Error messages
- Fallback UI

---

## 15. **Side Effects**

### Data Fetching
```jsx
useEffect(() => {
  const fetchData = async () => {
    try {
      const data = await recipeAPI.getAll();
      setRecipes(data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  fetchData();
}, []);
```

**Concepts:**
- Async operations
- Dependency array
- Cleanup

### Event Listeners
```jsx
useEffect(() => {
  const handleAuthFailed = (event) => {
    console.warn('Auth failed:', event.detail);
    logout();
  };

  window.addEventListener('auth-failed', handleAuthFailed);
  
  return () => {
    window.removeEventListener('auth-failed', handleAuthFailed);
  };
}, []);
```

**Concepts:**
- Event binding
- Cleanup function
- Memory leak prevention

### Local Storage
```jsx
useEffect(() => {
  const storedUser = localStorage.getItem('user');
  const token = localStorage.getItem('auth_token');
  
  if (storedUser && token) {
    try {
      setUser(JSON.parse(storedUser));
    } catch (error) {
      console.error('Failed to parse user:', error);
      localStorage.removeItem('user');
      localStorage.removeItem('auth_token');
    }
  }
  setIsLoading(false);
}, []);
```

**Concepts:**
- Persistence
- Data serialization
- Error handling

---

## 16. **Programming Fundamentals in React**

### Variables
- State with useState
- Props for data passing
- Local variables in functions

### Functions
- Event handlers
- Callbacks
- Async functions

### Conditionals
- Ternary operators
- Logical AND operator
- If-else statements

### Loops
- Map for rendering lists
- Filter for conditional lists
- Reduce for aggregation

### Data Structures
- Arrays for lists
- Objects for state
- Maps for key-value pairs

---

## 17. **OOP Concepts in React**

### Encapsulation
```jsx
function useFavorites() {
  const [favorites, setFavorites] = useState({});
  
  // Private logic
  const toggleFavorite = async (recipeId) => {
    // Implementation
  };

  // Public interface
  return { favorites, toggleFavorite };
}
```

**Concepts:**
- Data hiding
- Public interface
- Private implementation

### Inheritance
```jsx
// Base component
function BaseCard({ children, className }) {
  return <div className={`card ${className}`}>{children}</div>;
}

// Specialized component
function RecipeCard({ recipe }) {
  return (
    <BaseCard className="recipe-card">
      <h3>{recipe.title}</h3>
    </BaseCard>
  );
}
```

**Concepts:**
- Component composition
- Reusable base components
- Specialization

### Polymorphism
```jsx
function Button({ variant, children, ...props }) {
  const className = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    outline: 'btn-outline'
  }[variant];

  return <button className={className} {...props}>{children}</button>;
}

// Usage
<Button variant="primary">Save</Button>
<Button variant="outline">Cancel</Button>
```

**Concepts:**
- Multiple implementations
- Variant pattern
- Polymorphic components

---

## 18. **Data Structures in React**

### Arrays
```jsx
const [recipes, setRecipes] = useState([]);
recipes.push(newRecipe);
recipes.filter(r => r.category === 'Breakfast');
```

### Objects
```jsx
const [formData, setFormData] = useState({
  title: '',
  description: '',
  prepTime: ''
});
```

### Maps
```jsx
const [favorites, setFavorites] = useState({});
favorites[recipeId] = true;
```

---

## Summary

React in SmartRecipeBook demonstrates:
- **Functional Components** with hooks
- **JSX** for UI definition
- **State Management** with useState
- **Side Effects** with useEffect
- **Context API** for global state
- **Custom Hooks** for logic reuse
- **Event Handling** for interactivity
- **Conditional Rendering** for dynamic UI
- **List Rendering** with keys
- **Form Handling** with controlled components
- **API Integration** with async/await
- **Routing** with Wouter
- **Performance Optimization** with useMemo
- **Error Handling** and fallbacks
- **Component Composition** for reusability
