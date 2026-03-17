import { useState, useRef, useEffect } from 'react';
import { Link } from 'wouter';
import {
  Sparkles,
  ChefHat,
  Send,
  Loader,
  Heart,
  Clock,
  Flame,
  Users,
  TrendingUp,
  Zap,
  BookOpen,
  Lightbulb,
  ArrowRight,
  Plus,
  X,
  Copy,
  Share2,
  Download,
  Bookmark,
  AlertCircle,
  CheckCircle,
  Mic,
  Image as ImageIcon,
  Award,
  Globe,
} from 'lucide-react';
import { aiChefAPI } from '../lib/api';
import '../styles/ai-chef.css';

export default function AIChef() {
  const [activeTab, setActiveTab] = useState('chat');
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Hello! 👋 I\'m your AI Chef. Tell me what ingredients you have, your dietary preferences, or what you\'re in the mood for, and I\'ll suggest the perfect recipe for you!',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [suggestedRecipes, setSuggestedRecipes] = useState([]);
  const [showRecipeDetail, setShowRecipeDetail] = useState(null);
  const [favorites, setFavorites] = useState({});
  const messagesEndRef = useRef(null);
  const [voiceActive, setVoiceActive] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const fileInputRef = useRef(null);
  const recognitionRef = useRef(null);

  
  const commonIngredients = [
    'Chicken', 'Beef', 'Fish', 'Eggs', 'Milk', 'Cheese',
    'Tomatoes', 'Onions', 'Garlic', 'Carrots', 'Potatoes', 'Broccoli',
    'Rice', 'Pasta', 'Bread', 'Olive Oil', 'Butter', 'Salt',
    'Pepper', 'Basil', 'Oregano', 'Lemon', 'Lime', 'Ginger'
  ];

  
  const scrollToBottom = () => {
    const messagesContainer = document.querySelector('.ai-messages');
    if (messagesContainer) {
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
  };

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    // Only scroll to bottom when a new message is added
    scrollToBottom();
  }, [messages.length]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Extract ingredients from user input - split by comma first, then clean up
      const ingredients = inputValue
        .split(',')
        .map(item => item.trim())
        .filter(item => item.length > 0);
      
      console.log('Sending ingredients to API:', ingredients);
      
      // Call AI Chef API
      const response = await aiChefAPI.suggestRecipes(ingredients);
      console.log('API Response:', response);
      
      const suggestions = response.suggestions || [];

      const botMessage = {
        id: messages.length + 2,
        type: 'bot',
        content: suggestions.length > 0 
          ? `Great! Based on "${inputValue}", I found ${suggestions.length} amazing recipes for you. Let me show you the best matches!`
          : `I couldn't find recipes matching "${inputValue}". Try different ingredients!`,
        timestamp: new Date(),
        recipes: suggestions.map(recipe => ({
          id: recipe.id || Math.random(),
          title: recipe.title,
          description: recipe.description,
          prepTime: recipe.prep_time,
          cookTime: recipe.cook_time,
          servings: recipe.servings,
          difficulty: recipe.difficulty,
          calories: recipe.calories,
          rating: recipe.rating || 3.0,
          reviews: recipe.likes || 0,
          matchPercentage: recipe.match_percentage || 85,
          ingredients: recipe.ingredients || [],
          instructions: recipe.steps || [],
          image: recipe.image
        }))
      };
      
      setMessages(prev => [...prev, botMessage]);
      setSuggestedRecipes(suggestions);
    } catch (error) {
      console.error('Error getting AI suggestions:', error);
      console.error('Error details:', error.response?.data || error.message);
      const botMessage = {
        id: messages.length + 2,
        type: 'bot',
        content: `Sorry, I encountered an error: ${error.message}. Please try again with different ingredients.`,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleIngredient = (ingredient) => {
    setSelectedIngredients(prev =>
      prev.includes(ingredient)
        ? prev.filter(i => i !== ingredient)
        : [...prev, ingredient]
    );
  };

  const toggleFavorite = (recipeId) => {
    setFavorites(prev => ({
      ...prev,
      [recipeId]: !prev[recipeId]
    }));
  };

  // Initialize speech recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onstart = () => {
        setIsListening(true);
        setVoiceActive(true);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
        setVoiceActive(false);
      };

      recognitionRef.current.onresult = async (event) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;

          if (event.results[i].isFinal) {
            finalTranscript += transcript + ' ';
          } else {
            interimTranscript += transcript;
          }
        }

        if (finalTranscript) {
          try {
            // Call backend API to process voice input
            const response = await aiChefAPI.processVoiceInput(finalTranscript.trim());

            if (response.success && response.ingredients.length > 0) {
              // Add user message with voice transcript
              const userMessage = {
                id: messages.length + 1,
                type: 'user',
                content: `🎤 "${response.transcript}"`,
                timestamp: new Date(),
              };
              setMessages(prev => [...prev, userMessage]);

              // Add bot response with extracted ingredients
              const botMessage = {
                id: messages.length + 2,
                type: 'bot',
                content: `I heard: ${response.ingredients.join(', ')}. Let me find recipes for you!`,
                timestamp: new Date(),
              };
              setMessages(prev => [...prev, botMessage]);

              // Auto-suggest recipes
              const recipes = await aiChefAPI.suggestRecipes(response.ingredients);
              const recipeMessage = {
                id: messages.length + 3,
                type: 'bot',
                content: `Here are the best recipes based on your voice input:`,
                timestamp: new Date(),
                recipes: recipes.suggestions.map(recipe => ({
                  id: recipe.id || Math.random(),
                  title: recipe.title,
                  description: recipe.description,
                  prepTime: recipe.prep_time,
                  cookTime: recipe.cook_time,
                  servings: recipe.servings,
                  difficulty: recipe.difficulty,
                  calories: recipe.calories,
                  rating: recipe.rating || 3.0,
                  reviews: recipe.likes || 0,
                  matchPercentage: recipe.match_percentage || 85,
                  ingredients: recipe.ingredients || [],
                  instructions: recipe.steps || [],
                  image: recipe.image
                }))
              };
              setMessages(prev => [...prev, recipeMessage]);
            }
          } catch (error) {
            console.error('Voice processing error:', error);
            // Fallback: just add transcript to input
            setInputValue(prev => prev + (prev ? ' ' : '') + finalTranscript);
          }
        }
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        setVoiceActive(false);
      };
    }
  }, [messages]);

  const handleVoiceInput = () => {
    if (!recognitionRef.current) {
      alert('Speech recognition is not supported in your browser. Please use Chrome, Edge, or Safari.');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Image size must be less than 5MB');
      return;
    }

    // Check file type
    if (!file.type.startsWith('image/')) {
      alert('Please upload a valid image file');
      return;
    }

    try {
      setIsLoading(true);

      // Add user message with image
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64Image = event.target?.result;
        const userMessage = {
          id: messages.length + 1,
          type: 'user',
          content: '📸 [Image uploaded - analyzing ingredients...]',
          timestamp: new Date(),
          image: base64Image,
        };
        setMessages(prev => [...prev, userMessage]);
      };
      reader.readAsDataURL(file);

      // Call backend API to analyze image
      const response = await aiChefAPI.uploadImage(file);

      if (response.success && response.ingredients.length > 0) {
        // Add bot response with extracted ingredients
        const botMessage = {
          id: messages.length + 2,
          type: 'bot',
          content: `Great! I found these ingredients in your image: ${response.ingredients.join(', ')}. Let me suggest some recipes!`,
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, botMessage]);

        // Auto-suggest recipes based on extracted ingredients
        const recipes = await aiChefAPI.suggestRecipes(response.ingredients);
        const recipeMessage = {
          id: messages.length + 3,
          type: 'bot',
          content: `Here are the best recipes for you:`,
          timestamp: new Date(),
          recipes: recipes.suggestions.map(recipe => ({
            id: recipe.id || Math.random(),
            title: recipe.title,
            description: recipe.description,
            prepTime: recipe.prep_time,
            cookTime: recipe.cook_time,
            servings: recipe.servings,
            difficulty: recipe.difficulty,
            calories: recipe.calories,
            rating: recipe.rating || 3.0,
            reviews: recipe.likes || 0,
            matchPercentage: recipe.match_percentage || 85,
            ingredients: recipe.ingredients || [],
            instructions: recipe.steps || [],
            image: recipe.image
          }))
        };
        setMessages(prev => [...prev, recipeMessage]);
      } else {
        const errorMessage = {
          id: messages.length + 2,
          type: 'bot',
          content: 'I couldn\'t detect any ingredients in the image. Please try another image or describe the ingredients manually.',
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, errorMessage]);
      }
    } catch (error) {
      console.error('Image upload error:', error);
      const errorMessage = {
        id: messages.length + 1,
        type: 'bot',
        content: `Sorry, I couldn't analyze the image: ${error.message}. Please try again or describe the ingredients manually.`,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <div className="ai-chef-container">
      {/* Animated Background */}
      <div className="animated-bg">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Hero Section */}
      <section className="ai-hero-advanced">
        <div className="ai-hero-content-wrapper">
          <div className="ai-hero-text-section">
            <div className="ai-hero-badge-group">
              <span className="badge badge-secondary" style={{ fontSize: '0.9rem', padding: '0.5rem 1.5rem' }}>
                🤖 Powered by Advanced AI
              </span>
            </div>
            <h1 className="ai-hero-title-advanced">
              Meet Your <span className="gradient-text">AI Chef</span>
            </h1>
            <p className="ai-hero-subtitle-advanced">
              Intelligent recipe suggestions powered by machine learning. Tell us what you have, and we'll create the perfect meal for you instantly.
            </p>
          </div>

          <div className="ai-hero-visual">
            <div className="ai-chef-animation">
              <div className="chef-container">
                <div className="chef-head">
                  <div className="chef-hat"></div>
                  <div className="chef-face">
                    <div className="chef-eye left"></div>
                    <div className="chef-eye right"></div>
                    <div className="chef-smile"></div>
                  </div>
                </div>
                <div className="chef-body">
                  <div className="chef-arm left"></div>
                  <div className="chef-arm right"></div>
                  <div className="chef-torso"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="ai-main-section">
        <div className="container">
          <div className="ai-layout">
            {/* Sidebar - Features */}
            <aside className="ai-sidebar">
              <div className="ai-features">
                <h3>AI Capabilities</h3>
                <div className="ai-features-list">
                  <div className="ai-feature-item">
                    <div className="ai-feature-icon-wrapper" style={{ background: '#22c55e20', borderColor: '#22c55e' }}>
                      <Zap size={20} color="#22c55e" />
                    </div>
                    <div>
                      <h4>Instant Suggestions</h4>
                      <p>Get recipe ideas in seconds</p>
                    </div>
                  </div>
                  <div className="ai-feature-item">
                    <div className="ai-feature-icon-wrapper" style={{ background: '#f97316' + '20', borderColor: '#f97316' }}>
                      <TrendingUp size={20} color="#f97316" />
                    </div>
                    <div>
                      <h4>Smart Matching</h4>
                      <p>98% ingredient accuracy</p>
                    </div>
                  </div>
                  <div className="ai-feature-item">
                    <div className="ai-feature-icon-wrapper" style={{ background: '#8b5cf6' + '20', borderColor: '#8b5cf6' }}>
                      <Lightbulb size={20} color="#8b5cf6" />
                    </div>
                    <div>
                      <h4>Creative Ideas</h4>
                      <p>Discover new combinations</p>
                    </div>
                  </div>
                  <div className="ai-feature-item">
                    <div className="ai-feature-icon-wrapper" style={{ background: '#06b6d4' + '20', borderColor: '#06b6d4' }}>
                      <BookOpen size={20} color="#06b6d4" />
                    </div>
                    <div>
                      <h4>Detailed Guidance</h4>
                      <p>Step-by-step instructions</p>
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Chat Area */}
            <main className="ai-chat-section">
              {/* Tabs */}
              <div className="ai-tabs">
                <button
                  className={`ai-tab ${activeTab === 'chat' ? 'active' : ''}`}
                  onClick={() => setActiveTab('chat')}
                >
                  <Sparkles size={18} />
                  Chat with AI
                </button>
                <button
                  className={`ai-tab ${activeTab === 'ingredients' ? 'active' : ''}`}
                  onClick={() => setActiveTab('ingredients')}
                >
                  <Plus size={18} />
                  Select Ingredients
                </button>
              </div>

              {/* Chat Tab */}
              {activeTab === 'chat' && (
                <div className="ai-chat-wrapper">
                  <div className="ai-messages">
                    {messages.map((message) => (
                      <div key={message.id} className={`ai-message ${message.type}`}>
                        <div className="ai-message-avatar">
                          {message.type === 'bot' ? (
                            <div className="ai-bot-avatar">
                              <ChefHat size={20} />
                            </div>
                          ) : (
                            <div className="ai-user-avatar">U</div>
                          )}
                        </div>
                        <div className="ai-message-content">
                          <p>{message.content}</p>
                          {message.recipes && (
                            <div className="ai-recipe-suggestions">
                              {message.recipes.map((recipe) => (
                                <div
                                  key={recipe.id}
                                  className="ai-recipe-card"
                                  onClick={() => setShowRecipeDetail(recipe)}
                                >
                                  <div className="ai-recipe-card-image">
                                    <img src={recipe.image} alt={recipe.title} />
                                    <div className="ai-recipe-match-badge">
                                      {recipe.matchPercentage}% Match
                                    </div>
                                  </div>
                                  <div className="ai-recipe-card-content">
                                    <h4>{recipe.title}</h4>
                                    <p>{recipe.description}</p>
                                    <div className="ai-recipe-card-meta">
                                      <span className="ai-meta-item">
                                        <Clock size={14} /> {recipe.prepTime}
                                      </span>
                                      <span className="ai-meta-item">
                                        <Flame size={14} /> {recipe.calories} kcal
                                      </span>
                                      <span className="ai-meta-item">
                                        <Heart size={14} fill="currentColor" /> {recipe.rating}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                    {isLoading && (
                      <div className="ai-message bot">
                        <div className="ai-message-avatar">
                          <div className="ai-bot-avatar">
                            <ChefHat size={20} />
                          </div>
                        </div>
                        <div className="ai-message-content">
                          <div className="ai-typing-indicator">
                            <span></span>
                            <span></span>
                            <span></span>
                          </div>
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Input Area */}
                  <div className="ai-input-area">
                    <div className="ai-input-wrapper">
                      <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder="Tell me what ingredients you have or what you're craving..."
                        className="ai-input"
                      />
                      <div className="ai-input-actions">
                        <button
                          className="ai-action-btn"
                          onClick={handleVoiceInput}
                          title="Voice input"
                        >
                          <Mic size={18} className={voiceActive ? 'active' : ''} />
                        </button>
                        <button
                          className="ai-action-btn"
                          title="Upload image"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          <ImageIcon size={18} />
                        </button>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          style={{ display: 'none' }}
                        />
                        <button
                          className="ai-send-btn"
                          onClick={handleSendMessage}
                          disabled={!inputValue.trim() || isLoading}
                        >
                          {isLoading ? (
                            <Loader size={18} className="ai-spinner" />
                          ) : (
                            <Send size={18} />
                          )}
                        </button>
                      </div>
                    </div>
                    <p className="ai-input-hint">
                      💡 Try: "I have chicken and tomatoes" or "Quick dinner for 2"
                    </p>
                  </div>
                </div>
              )}

              {/* Ingredients Tab */}
              {activeTab === 'ingredients' && (
                <div className="ai-ingredients-section">
                  <div className="ai-ingredients-header">
                    <h3>Select Your Ingredients</h3>
                    <p>Choose what you have available</p>
                  </div>

                  <div className="ai-ingredients-grid">
                    {commonIngredients.map((ingredient) => (
                      <button
                        key={ingredient}
                        className={`ai-ingredient-chip ${selectedIngredients.includes(ingredient) ? 'selected' : ''}`}
                        onClick={() => toggleIngredient(ingredient)}
                      >
                        {selectedIngredients.includes(ingredient) && (
                          <CheckCircle size={16} />
                        )}
                        {ingredient}
                      </button>
                    ))}
                  </div>

                  {selectedIngredients.length > 0 && (
                    <div className="ai-ingredients-actions">
                      <div className="ai-selected-ingredients">
                        <h4>Selected ({selectedIngredients.length})</h4>
                        <div className="ai-selected-tags">
                          {selectedIngredients.map((ingredient) => (
                            <div key={ingredient} className="ai-selected-tag">
                              {ingredient}
                              <button
                                onClick={() => toggleIngredient(ingredient)}
                                className="ai-tag-remove"
                              >
                                <X size={14} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                      <button
                        className="btn btn-primary"
                        onClick={() => {
                          setInputValue(`${selectedIngredients.join(', ')}`);
                          setActiveTab('chat');
                          setTimeout(() => handleSendMessage(), 100);
                        }}
                      >
                        <Sparkles size={18} />
                        Find Recipes
                      </button>
                    </div>
                  )}
                </div>
              )}

                          </main>
          </div>
        </div>
      </section>

      {/* Recipe Detail Modal */}
      {showRecipeDetail && (
        <div className="ai-recipe-modal-overlay" onClick={() => setShowRecipeDetail(null)}>
          <div className="ai-recipe-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="ai-modal-close"
              onClick={() => setShowRecipeDetail(null)}
            >
              <X size={24} />
            </button>

            <div className="ai-recipe-modal-header">
              <img src={showRecipeDetail.image} alt={showRecipeDetail.title} />
              <button
                className="ai-recipe-modal-badge"
                style={{
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  transform: 'scale(1)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(139, 92, 246, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
                title="AI Recommended Recipe"
              >
                <Sparkles size={16} />
                AI Recommended
              </button>
            </div>

            <div className="ai-recipe-modal-content">
              <div className="ai-recipe-modal-title">
                <div>
                  <h2>{showRecipeDetail.title}</h2>
                  <p>{showRecipeDetail.description}</p>
                </div>
                <button
                  className={`ai-favorite-btn ${favorites[showRecipeDetail.id] ? 'active' : ''}`}
                  onClick={() => toggleFavorite(showRecipeDetail.id)}
                >
                  <Bookmark size={24} fill={favorites[showRecipeDetail.id] ? 'currentColor' : 'none'} />
                </button>
              </div>

              <div className="ai-recipe-modal-stats">
                <div className="ai-stat">
                  <Clock size={18} />
                  <div>
                    <div className="ai-stat-label">Prep Time</div>
                    <div className="ai-stat-value">{showRecipeDetail.prepTime}</div>
                  </div>
                </div>
                <div className="ai-stat">
                  <Flame size={18} />
                  <div>
                    <div className="ai-stat-label">Calories</div>
                    <div className="ai-stat-value">{showRecipeDetail.calories}</div>
                  </div>
                </div>
                <div className="ai-stat">
                  <Users size={18} />
                  <div>
                    <div className="ai-stat-label">Servings</div>
                    <div className="ai-stat-value">{showRecipeDetail.servings}</div>
                  </div>
                </div>
                <div className="ai-stat">
                  <Heart size={18} />
                  <div>
                    <div className="ai-stat-label">Rating</div>
                    <div className="ai-stat-value">{showRecipeDetail.rating}</div>
                  </div>
                </div>
              </div>

              <div className="ai-recipe-modal-section">
                <h3>Ingredients</h3>
                <ul className="ai-ingredients-list">
                  {showRecipeDetail.ingredients.map((ingredient, idx) => (
                    <li key={idx}>
                      <CheckCircle size={16} />
                      {ingredient}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="ai-recipe-modal-section">
                <h3>Instructions</h3>
                <ol className="ai-instructions-list">
                  {showRecipeDetail.instructions.map((instruction, idx) => (
                    <li key={idx}>{instruction}</li>
                  ))}
                </ol>
              </div>

              <div className="ai-recipe-modal-actions">
                <button className="btn btn-outline">
                  <Copy size={18} />
                  Copy
                </button>
                <button className="btn btn-outline">
                  <Share2 size={18} />
                  Share
                </button>
                <button className="btn btn-outline">
                  <Download size={18} />
                  Download
                </button>
                <Link href={`/recipe/${showRecipeDetail.id}`} className="btn btn-primary">
                  <ArrowRight size={18} />
                  Full Recipe
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="ai-cta-section">
        <div className="container">
          <div className="ai-cta-content">
            <h2>Ready to Cook Something Amazing?</h2>
            <p>Start chatting with your AI Chef now and discover recipes tailored to your taste</p>
            <button
              className="btn-cta-primary"
              onClick={() => {
                document.querySelector('.ai-input')?.focus();
              }}
            >
              <Sparkles size={20} />
              Start Cooking
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
