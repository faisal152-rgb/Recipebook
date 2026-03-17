# JavaScript Concepts Used in SmartRecipeBook Frontend

## Overview
The SmartRecipeBook frontend uses JavaScript (ES6+) extensively for interactivity, state management, API communication, and dynamic UI updates. The project uses React with modern JavaScript features.

---

## 1. **Variables & Data Types**

### Variable Declaration
```javascript
// Using const (preferred)
const API_BASE_URL = import.meta.env.DEV ? '/api' : 'http://localhost:8000/api';

// Using let for mutable variables
let count = 0;
let isLoading = false;

// Using var (legacy, avoid)
var oldStyle = 'not recommended';
```

**Concepts:**
- `const` - Constant, block-scoped, cannot be reassigned
- `let` - Variable, block-scoped, can be reassigned
- `var` - Function-scoped, hoisted (legacy)

### Data Types
```javascript
// Primitives
const string = "Hello";
const number = 42;
const boolean = true;
const nullValue = null;
const undefinedValue = undefined;
const symbol = Symbol('unique');
const bigInt = 100n;

// Objects
const object = { name: 'John', age: 30 };
const array = [1, 2, 3];
const date = new Date();
const regex = /pattern/;
```

**Concepts:**
- Primitive types
- Reference types
- Type coercion

---

## 2. **Functions**

### Function Declaration
```javascript
function handleSubmit(e) {
  e.preventDefault();
  console.log('Form submitted');
}
```

**Concept:** Traditional function declaration

### Arrow Functions
```javascript
// Single line
const add = (a, b) => a + b;

// Multi-line
const handleClick = (id) => {
  console.log(`Clicked: ${id}`);
  return id;
};

// No parameters
const getTime = () => new Date();

// Single parameter (parentheses optional)
const square = x => x * x;
```

**Concepts:**
- Concise syntax
- Implicit return
- Lexical `this` binding

### Function Parameters
```javascript
// Default parameters
function greet(name = 'Guest') {
  console.log(`Hello, ${name}`);
}

// Rest parameters
function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}

// Destructuring parameters
function displayUser({ name, email }) {
  console.log(`${name}: ${email}`);
}
```

**Concepts:**
- Default values
- Rest parameters
- Destructuring

---

## 3. **Async/Await & Promises**

### Promises
```javascript
const fetchRecipes = () => {
  return new Promise((resolve, reject) => {
    fetch('/api/recipes')
      .then(response => response.json())
      .then(data => resolve(data))
      .catch(error => reject(error));
  });
};
```

**Concepts:**
- Promise constructor
- Resolve and reject
- Chaining with `.then()`

### Async/Await
```javascript
async function fetchRecipes() {
  try {
    const response = await fetch('/api/recipes');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching recipes:', error);
    throw error;
  }
}
```

**Concepts:**
- `async` keyword
- `await` keyword
- Try-catch error handling
- Cleaner syntax than promises

### Promise.all
```javascript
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
```

**Concepts:**
- Parallel execution
- Destructuring results
- Error handling

---

## 4. **Array Methods**

### Map
```javascript
const recipeIds = recipes.map(recipe => recipe.id);
const recipeCards = recipes.map(recipe => (
  <RecipeCard key={recipe.id} recipe={recipe} />
));
```

**Concept:** Transform array elements

### Filter
```javascript
const favoriteRecipes = recipes.filter(r => favorites[r.id]);
const quickRecipes = recipes.filter(r => parseMinutes(r.prepTime) < 30);
```

**Concept:** Select elements matching condition

### Reduce
```javascript
const totalCalories = recipes.reduce((sum, r) => sum + r.calories, 0);
const recipesMap = recipes.reduce((map, r) => {
  map[r.id] = r;
  return map;
}, {});
```

**Concepts:**
- Accumulator pattern
- Building objects/values from arrays

### Find
```javascript
const recipe = recipes.find(r => r.id === recipeId);
const user = users.find(u => u.email === email);
```

**Concept:** Find first matching element

### Sort
```javascript
const sorted = recipes.sort((a, b) => {
  if (sortBy === 'latest') return new Date(b.created_at) - new Date(a.created_at);
  if (sortBy === 'popular') return b.likes - a.likes;
  return 0;
});
```

**Concepts:**
- Comparison function
- Ascending/descending order

### Slice
```javascript
const firstThree = recipes.slice(0, 3);
const paginated = recipes.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
```

**Concept:** Extract portion of array

### Includes
```javascript
if (selectedIngredients.includes(ingredient)) {
  // Already selected
}
```

**Concept:** Check if array contains element

---

## 5. **Object Methods**

### Object.entries
```javascript
Object.entries(favorites).map(([recipeId, isFavorite]) => (
  <div key={recipeId}>{isFavorite ? 'Favorited' : 'Not Favorited'}</div>
))
```

**Concept:** Convert object to key-value pairs

### Object.keys
```javascript
const categoryNames = Object.keys(categoryMap);
```

**Concept:** Get object keys

### Object.values
```javascript
const categoryValues = Object.values(categoryMap);
```

**Concept:** Get object values

### Object Spread
```javascript
const updatedRecipe = { ...recipe, title: 'New Title' };
const merged = { ...obj1, ...obj2 };
```

**Concepts:**
- Shallow copy
- Merge objects
- Override properties

---

## 6. **String Methods**

### Template Literals
```javascript
const message = `Hello, ${user.name}!`;
const url = `/recipe/${recipeId}`;
const multiline = `
  Line 1
  Line 2
`;
```

**Concepts:**
- String interpolation
- Multiline strings

### String Methods
```javascript
const title = recipe.title.toLowerCase();
const hasKeyword = recipe.description.includes('delicious');
const words = recipe.description.split(' ');
const trimmed = input.trim();
const substring = recipe.description.substring(0, 60);
const replaced = text.replace(/old/g, 'new');
```

**Concepts:**
- Case conversion
- Searching
- Splitting
- Trimming
- Substring extraction
- Replacement

---

## 7. **Destructuring**

### Array Destructuring
```javascript
const [recipes, setRecipes] = useState([]);
const [first, second, ...rest] = array;
```

**Concepts:**
- Extract array elements
- Rest operator

### Object Destructuring
```javascript
const { name, email, role } = user;
const { id, title, description } = recipe;
const { data } = response;
```

**Concepts:**
- Extract object properties
- Rename properties: `const { name: userName } = user;`

### Nested Destructuring
```javascript
const { author: { name, email } } = recipe;
```

**Concept:** Extract nested properties

---

## 8. **Spread Operator**

### Array Spread
```javascript
const newArray = [...oldArray, newItem];
const combined = [...array1, ...array2];
```

**Concepts:**
- Copy array
- Concatenate arrays

### Object Spread
```javascript
const updated = { ...formData, [e.target.name]: e.target.value };
const merged = { ...defaults, ...userSettings };
```

**Concepts:**
- Copy object
- Merge objects
- Computed properties

---

## 9. **Conditional Statements**

### If-Else
```javascript
if (isAuthenticated()) {
  setLocation('/recipes');
} else {
  setLocation('/auth');
}
```

**Concept:** Basic conditional logic

### Ternary Operator
```javascript
const status = isLoading ? 'Loading...' : 'Done';
const button = user ? <LogoutButton /> : <LoginButton />;
```

**Concepts:**
- Concise conditional
- Inline conditional rendering

### Logical Operators
```javascript
// AND operator
if (user && user.role === 'admin') {
  // Show admin panel
}

// OR operator
if (error || !data) {
  // Show error state
}

// NOT operator
if (!isAuthenticated()) {
  setLocation('/auth');
}

// Short-circuit evaluation
{isLoading && <LoadingSpinner />}
{recipes.length > 0 && <RecipeList recipes={recipes} />}
```

**Concepts:**
- Logical AND (&&)
- Logical OR (||)
- Logical NOT (!)
- Short-circuit evaluation

### Switch Statement
```javascript
switch (activeTab) {
  case 'overview':
    return <OverviewTab />;
  case 'settings':
    return <SettingsTab />;
  case 'security':
    return <SecurityTab />;
  default:
    return <OverviewTab />;
}
```

**Concepts:**
- Multiple conditions
- Default case

---

## 10. **Loops**

### For Loop
```javascript
for (let i = 0; i < recipes.length; i++) {
  console.log(recipes[i].title);
}
```

**Concept:** Traditional loop

### For-Of Loop
```javascript
for (const recipe of recipes) {
  console.log(recipe.title);
}
```

**Concept:** Iterate over values

### For-In Loop
```javascript
for (const key in favorites) {
  console.log(`${key}: ${favorites[key]}`);
}
```

**Concept:** Iterate over keys

### While Loop
```javascript
while (page <= totalPages) {
  fetchPage(page);
  page++;
}
```

**Concept:** Conditional loop

---

## 11. **Error Handling**

### Try-Catch
```javascript
try {
  const response = await authAPI.login(email, password);
  login(response.user, response.token);
} catch (error) {
  setError(error.message || 'Login failed');
} finally {
  setIsLoading(false);
}
```

**Concepts:**
- Try block for code that might fail
- Catch block for error handling
- Finally block for cleanup

### Custom Error Handling
```javascript
if (!response.ok) {
  let errorMessage = `API Error: ${response.status}`;
  try {
    const error = await response.json();
    if (error.errors) {
      const errorMessages = Object.values(error.errors)
        .flat()
        .filter(msg => typeof msg === 'string')
        .join(', ');
      errorMessage = errorMessages || error.message;
    }
  } catch (e) {
    errorMessage = response.statusText || errorMessage;
  }
  throw new Error(errorMessage);
}
```

**Concepts:**
- Error object creation
- Error message extraction
- Error propagation

---

## 12. **Regular Expressions**

### Pattern Matching
```javascript
const parseMinutes = (text) => {
  if (!text) return Infinity;

  let mins = 0;
  const hrMatch = text.match(/(\d+)\s*hr/i);
  const minMatch = text.match(/(\d+)\s*min/i);

  if (hrMatch) mins += parseInt(hrMatch[1], 10) * 60;
  if (minMatch) mins += parseInt(minMatch[1], 10);

  return mins || 0;
};
```

**Concepts:**
- Pattern matching
- Capturing groups
- Case-insensitive flag (i)

### String Replacement
```javascript
const replaced = text.replace(/old/g, 'new');
```

**Concepts:**
- Global flag (g)
- Replacement

---

## 13. **DOM Manipulation**

### Selecting Elements
```javascript
const root = document.getElementById('root');
const buttons = document.querySelectorAll('.btn');
const container = document.querySelector('.container');
```

**Concepts:**
- getElementById
- querySelector
- querySelectorAll

### Modifying Elements
```javascript
element.textContent = 'New text';
element.innerHTML = '<p>HTML content</p>';
element.setAttribute('data-id', '123');
element.classList.add('active');
element.classList.remove('inactive');
element.classList.toggle('visible');
```

**Concepts:**
- Text content
- HTML content
- Attributes
- Class manipulation

### Event Listeners
```javascript
button.addEventListener('click', handleClick);
input.addEventListener('change', handleChange);
form.addEventListener('submit', handleSubmit);
window.addEventListener('scroll', handleScroll);
```

**Concepts:**
- Event binding
- Event types
- Event handlers

---

## 14. **Local Storage**

### Storing Data
```javascript
localStorage.setItem('auth_token', token);
localStorage.setItem('user', JSON.stringify(userData));
```

**Concepts:**
- Key-value storage
- JSON serialization

### Retrieving Data
```javascript
const token = localStorage.getItem('auth_token');
const user = JSON.parse(localStorage.getItem('user'));
```

**Concepts:**
- Retrieval
- JSON deserialization

### Removing Data
```javascript
localStorage.removeItem('auth_token');
localStorage.removeItem('user');
localStorage.clear();
```

**Concepts:**
- Removal
- Clear all

---

## 15. **Fetch API**

### Basic Fetch
```javascript
const response = await fetch(url);
const data = await response.json();
```

**Concepts:**
- Fetch request
- JSON parsing

### Fetch with Options
```javascript
const response = await fetch(url, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  credentials: 'include',
  body: JSON.stringify(data)
});
```

**Concepts:**
- HTTP methods
- Headers
- Credentials
- Request body

### Error Handling
```javascript
try {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return await response.json();
} catch (error) {
  console.error('Fetch error:', error);
  throw error;
}
```

**Concepts:**
- Status checking
- Error throwing
- Error propagation

---

## 16. **Classes**

### Class Definition
```javascript
class Recipe {
  constructor(title, description, prepTime) {
    this.title = title;
    this.description = description;
    this.prepTime = prepTime;
  }

  getInfo() {
    return `${this.title} - ${this.prepTime}`;
  }
}

const recipe = new Recipe('Pasta', 'Delicious pasta', '30 mins');
```

**Concepts:**
- Constructor
- Properties
- Methods
- Instantiation

### Inheritance
```javascript
class SpecialRecipe extends Recipe {
  constructor(title, description, prepTime, specialty) {
    super(title, description, prepTime);
    this.specialty = specialty;
  }

  getSpecialty() {
    return `${this.getInfo()} - Specialty: ${this.specialty}`;
  }
}
```

**Concepts:**
- Extends keyword
- Super keyword
- Method overriding

---

## 17. **Closures**

### Function Closure
```javascript
function createCounter() {
  let count = 0;
  
  return {
    increment: () => ++count,
    decrement: () => --count,
    getCount: () => count
  };
}

const counter = createCounter();
counter.increment(); // 1
counter.increment(); // 2
```

**Concepts:**
- Inner function access to outer scope
- Data encapsulation
- Private variables

---

## 18. **Higher-Order Functions**

### Function as Parameter
```javascript
const handleRecipeClick = async (recipeId) => {
  try {
    await viewAPI.recordView(recipeId);
  } catch (error) {
    console.log('View recording failed:', error);
  }
};

recipes.map(recipe => (
  <Link key={recipe.id} href={`/recipe/${recipe.id}`} onClick={() => handleRecipeClick(recipe.id)}>
    {/* Recipe card */}
  </Link>
))
```

**Concept:** Function passed as callback

### Function Returning Function
```javascript
const createHandler = (action) => {
  return (e) => {
    e.preventDefault();
    e.stopPropagation();
    action();
  };
};

const handleFavorite = createHandler(() => toggleFavorite(recipeId));
```

**Concepts:**
- Function factory
- Currying

---

## 19. **Modules**

### ES6 Imports
```javascript
import { useState, useEffect } from 'react';
import { recipeAPI, viewAPI } from '../lib/api';
import { useFavorites } from '../context/FavoritesContext';
```

**Concepts:**
- Named imports
- Default imports
- Module resolution

### ES6 Exports
```javascript
export const authAPI = {
  login: (email, password) => apiCall('POST', '/auth/login', { email, password }),
  register: (name, email, password) => apiCall('POST', '/auth/register', { name, email, password }),
  logout: () => apiCall('POST', '/auth/logout')
};

export default App;
```

**Concepts:**
- Named exports
- Default export
- Module bundling

---

## 20. **Type Coercion**

### Implicit Coercion
```javascript
const result = '5' + 3; // '53' (string concatenation)
const result2 = '5' - 3; // 2 (numeric subtraction)
const result3 = !!0; // false (boolean conversion)
```

**Concepts:**
- Type conversion
- Operator behavior

### Explicit Coercion
```javascript
const num = parseInt('42', 10);
const str = String(42);
const bool = Boolean(1);
const num2 = Number('42');
```

**Concepts:**
- Explicit conversion
- Type constructors

---

## 21. **Programming Fundamentals**

### Variables
- Declaration with const/let
- Scope management
- Naming conventions

### Functions
- Reusable code blocks
- Parameters and return values
- Arrow functions

### Conditionals
- If-else statements
- Ternary operators
- Logical operators

### Loops
- For, while, for-of loops
- Array iteration methods
- Break and continue

### Data Structures
- Arrays
- Objects
- Maps and Sets

---

## 22. **OOP Concepts**

### Encapsulation
```javascript
class User {
  #password; // Private field

  constructor(name, password) {
    this.name = name;
    this.#password = password;
  }

  verifyPassword(pwd) {
    return this.#password === pwd;
  }
}
```

**Concepts:**
- Private fields
- Data hiding
- Getter/setter methods

### Inheritance
```javascript
class Animal {
  speak() {
    console.log('Animal speaks');
  }
}

class Dog extends Animal {
  speak() {
    console.log('Dog barks');
  }
}
```

**Concepts:**
- Extends keyword
- Method overriding
- Super keyword

### Polymorphism
```javascript
const animals = [new Dog(), new Cat(), new Bird()];
animals.forEach(animal => animal.speak()); // Different outputs
```

**Concept:** Same method, different implementations

### Abstraction
```javascript
class APIClient {
  async request(method, endpoint, data) {
    // Complex implementation hidden
  }

  async get(endpoint) {
    return this.request('GET', endpoint);
  }

  async post(endpoint, data) {
    return this.request('POST', endpoint, data);
  }
}
```

**Concepts:**
- Hide complexity
- Expose simple interface

---

## 23. **Data Structures**

### Arrays
```javascript
const recipes = [];
recipes.push(newRecipe);
recipes.filter(r => r.category === 'Breakfast');
recipes.map(r => r.title);
```

**Concepts:**
- Dynamic arrays
- Array methods
- Iteration

### Objects
```javascript
const recipe = {
  id: 1,
  title: 'Pasta',
  ingredients: ['pasta', 'sauce'],
  metadata: {
    prepTime: '30 mins',
    servings: 4
  }
};
```

**Concepts:**
- Key-value pairs
- Nested objects
- Property access

### Maps
```javascript
const favoritesMap = new Map();
favoritesMap.set(recipeId, true);
favoritesMap.get(recipeId);
favoritesMap.has(recipeId);
```

**Concepts:**
- Key-value storage
- Map methods

### Sets
```javascript
const uniqueCategories = new Set(recipes.map(r => r.category));
uniqueCategories.add('Dessert');
uniqueCategories.has('Breakfast');
```

**Concepts:**
- Unique values
- Set operations

---

## Summary

JavaScript in SmartRecipeBook demonstrates:
- **Modern ES6+ syntax** (arrow functions, destructuring, spread operator)
- **Async/await** for asynchronous operations
- **Array methods** for data transformation
- **Object manipulation** for state management
- **Error handling** with try-catch
- **DOM manipulation** for interactivity
- **Local storage** for persistence
- **Fetch API** for HTTP requests
- **Classes** for OOP
- **Closures** for data encapsulation
- **Higher-order functions** for abstraction
- **Modules** for code organization
- **Type coercion** understanding
- **OOP principles** implementation
- **Data structures** usage
