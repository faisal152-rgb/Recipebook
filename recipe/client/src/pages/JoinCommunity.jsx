import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { ChefHat, Mail, Lock, User, Loader2, Heart, Users, Zap, ArrowRight, Check, Star, Flame, Clock, TrendingUp, Award, Globe } from 'lucide-react';
import { authAPI, communityAPI } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import '../styles/join-community.css';

export default function JoinCommunity() {
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('register');
  const [, setLocation] = useLocation();
  const { login } = useAuth();
  const [error, setError] = useState('');
  const [communityStats, setCommunityStats] = useState({
    active_members: '50K+',
    recipes_shared: '100K+',
    community_rating: '4.9',
    countries: '150+'
  });
  const [statsLoading, setStatsLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);

  // Fetch community stats on component mount
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await communityAPI.getStats();
        setCommunityStats({
          active_members: data.active_members || '50K+',
          recipes_shared: data.recipes_shared || '100K+',
          community_rating: data.community_rating || '4.9',
          countries: data.countries || '150+'
        });
      } catch (error) {
        console.error('Failed to fetch community stats:', error);
        // Keep default mock data on error
      } finally {
        setStatsLoading(false);
      }
    };
    fetchStats();
  }, []);

  const handlePasswordChange = (e) => {
    const pwd = e.target.value;
    setFormData({ ...formData, password: pwd });
    
    let strength = 0;
    if (pwd.length >= 8) strength++;
    if (/[A-Z]/.test(pwd)) strength++;
    if (/[0-9]/.test(pwd)) strength++;
    if (/[^A-Za-z0-9]/.test(pwd)) strength++;
    setPasswordStrength(strength);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      const email = e.target.elements.namedItem('email').value;
      const password = e.target.elements.namedItem('password').value;
      
      const response = await authAPI.login(email, password);
      
      // Use AuthContext to store user
      login(response.user, response.token);
      
      // Redirect based on role
      if (response.user.role === 'admin') {
        setLocation('/admin');
      } else {
        setLocation('/');
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
      setIsLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      if (formData.password !== formData.confirmPassword) {
        throw new Error('Passwords do not match');
      }
      
      const response = await authAPI.register(formData.name, formData.email, formData.password);
      
      if (response.token) {
        // Use AuthContext to store user
        login(response.user, response.token);
        alert("Account created! Welcome to the community!");
        setLocation('/');
      } else {
        throw new Error('Registration successful but no token received');
      }
    } catch (err) {
      console.error('Registration error:', err);
      setError(err.message || 'Registration failed. Please try again.');
      setIsLoading(false);
    }
  };

  const stats = [
    { icon: Users, label: 'Active Members', value: '50K+' },
    { icon: TrendingUp, label: 'Recipes Shared', value: '100K+' },
    { icon: Award, label: 'Community Rating', value: '4.9★' },
    { icon: Globe, label: 'Countries', value: '150+' }
  ];

  const features = [
    {
      icon: Heart,
      title: 'Save & Organize',
      description: 'Create personalized collections and save your favorite recipes for quick access anytime.',
      color: '#ef4444'
    },
    {
      icon: Users,
      title: 'Connect & Share',
      description: 'Share your culinary creations with food lovers worldwide and get instant feedback.',
      color: '#d97706'
    },
    {
      icon: Zap,
      title: 'AI Powered',
      description: 'Get intelligent recipe recommendations based on your ingredients and preferences.',
      color: '#198754'
    },
    {
      icon: TrendingUp,
      title: 'Trending Recipes',
      description: 'Discover what\'s trending in the community and stay updated with popular dishes.',
      color: '#8b5cf6'
    },
    {
      icon: Award,
      title: 'Earn Badges',
      description: 'Unlock achievements and badges as you contribute to the community.',
      color: '#06b6d4'
    },
    {
      icon: Globe,
      title: 'Global Community',
      description: 'Connect with food enthusiasts from over 150 countries around the world.',
      color: '#ec4899'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah ',
      role: 'Food Blogger',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      text: 'SmartRecipe transformed how I discover and organize recipes. The community is incredibly supportive!',
      rating: 5
    },
    {
      name: 'Maria',
      role: 'Home Chef',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed',
      text: 'The AI recommendations are spot-on! I\'ve discovered so many amazing recipes I would never have found.',
      rating: 5
    },
    {
      name: 'Ahmed',
      role: 'Culinary Student',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria',
      text: 'Best platform for sharing my recipes and learning from other passionate cooks worldwide.',
      rating: 5
    }
  ];

  return (
    <div className="join-community-container">
      {/* Animated Background */}
      <div className="animated-bg">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Hero Section */}
      <section className="join-hero-advanced">
        <div className="hero-content-wrapper">
          <div className="hero-text-section">
            <div className="hero-badge-group">
              <span className="badge badge-secondary" style={{ fontSize: '0.9rem', padding: '0.5rem 1.5rem' }}>
                🎉 Join 50K+ Food Lovers
              </span>
            </div>
            <h1 className="hero-title-advanced">
              Join the <span className="gradient-text">Culinary Revolution</span>
            </h1>
            <p className="hero-subtitle-advanced">
              Connect with passionate food enthusiasts, share your recipes, and discover culinary inspiration from around the world. Your kitchen, amplified.
            </p>
            
            <div className="hero-stats">
              {stats.map((stat, idx) => (
                <div key={idx} className="stat-item">
                  <stat.icon size={24} />
                  <div>
                    <div className="stat-value">{stat.value}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="floating-card card-1">
              <div className="card-icon">🍝</div>
              <div className="card-text">Classic Pasta</div>
            </div>
            <div className="floating-card card-2">
              <div className="card-icon">🥗</div>
              <div className="card-text">Fresh Salad</div>
            </div>
            <div className="floating-card card-3">
              <div className="card-icon">🍰</div>
              <div className="card-text">Dessert</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Join SmartRecipe?</h2>
            <p>Everything you need to become a culinary master</p>
          </div>

          <div className="features-grid-advanced">
            {features.map((feature, idx) => (
              <div key={idx} className="feature-card-advanced">
                <div className="feature-icon-wrapper" style={{ background: `${feature.color}20`, borderColor: feature.color }}>
                  <feature.icon size={28} color={feature.color} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <div className="feature-arrow">
                  <ArrowRight size={18} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2>What Our Community Says</h2>
            <p>Real stories from real food lovers</p>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="testimonial-card">
                <div className="testimonial-header">
                  <img src={testimonial.image} alt={testimonial.name} className="testimonial-avatar" />
                  <div>
                    <div className="testimonial-name">{testimonial.name}</div>
                    <div className="testimonial-role">{testimonial.role}</div>
                  </div>
                </div>
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="var(--secondary)" color="var(--secondary)" />
                  ))}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Auth Section */}
      <section className="join-auth-section-advanced">
        <div className="container">
          <div className="auth-wrapper-advanced">
            {/* Left Side - Benefits */}
            <div className="auth-benefits-section">
              <h2>Get Started in Seconds</h2>
              <p>Join thousands of food enthusiasts and start your culinary journey today.</p>
              
              <div className="benefits-checklist">
                {[
                  'Access to 100K+ recipes',
                  'Create and share your recipes',
                  'AI-powered recommendations',
                  'Build recipe collections',
                  'Connect with food lovers',
                  'Exclusive community features'
                ].map((benefit, idx) => (
                  <div key={idx} className="benefit-item">
                    <div className="benefit-check">
                      <Check size={18} />
                    </div>
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="trust-badges">
                <div className="trust-badge">
                  <Award size={20} />
                  <span>Trusted by 50K+</span>
                </div>
                <div className="trust-badge">
                  <Flame size={20} />
                  <span>4.9★ Rating</span>
                </div>
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="auth-form-section">
              <div className="form-header">
                <div className="form-logo">
                  <ChefHat size={32} />
                </div>
                <h3>Join SmartRecipe</h3>
                <p>Start your culinary adventure</p>
              </div>

              <div className="form-tabs-advanced">
                <button 
                  className={`tab-btn ${activeTab === 'register' ? 'active' : ''}`}
                  onClick={() => setActiveTab('register')}
                >
                  Create Account
                </button>
                <button 
                  className={`tab-btn ${activeTab === 'login' ? 'active' : ''}`}
                  onClick={() => setActiveTab('login')}
                >
                  Sign In
                </button>
              </div>

              {error && (
                <div style={{ padding: '1rem', background: '#fee2e2', color: '#991b1b', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.9rem' }}>
                  {error}
                </div>
              )}

              <div className="form-content">
                {activeTab === 'register' ? (
                  <form onSubmit={handleRegister} className="auth-form">
                    <div className="form-group-advanced">
                      <label className="label">Full Name</label>
                      <div className="input-wrapper">
                        <User size={18} />
                        <input 
                          type="text" 
                          name="name" 
                          placeholder="John Doe" 
                          className="input-advanced" 
                          required 
                        />
                      </div>
                    </div>

                    <div className="form-group-advanced">
                      <label className="label">Email Address</label>
                      <div className="input-wrapper">
                        <Mail size={18} />
                        <input 
                          type="email" 
                          name="email" 
                          placeholder="john@example.com" 
                          className="input-advanced" 
                          required 
                        />
                      </div>
                    </div>

                    <div className="form-group-advanced">
                      <label className="label">Password</label>
                      <div className="input-wrapper">
                        <Lock size={18} />
                        <input 
                          type={showPassword ? 'text' : 'password'}
                          name="password" 
                          placeholder="••••••" 
                          className="input-advanced" 
                          onChange={handlePasswordChange}
                          required 
                        />
                        <button 
                          type="button"
                          className="password-toggle"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? '👁️' : '👁️‍🗨️'}
                        </button>
                      </div>
                      {formData.password && (
                        <div className="password-strength">
                          <div className="strength-bar">
                            <div 
                              className={`strength-fill strength-${passwordStrength}`}
                              style={{ width: `${(passwordStrength / 4) * 100}%` }}
                            ></div>
                          </div>
                          <span className={`strength-text strength-${passwordStrength}`}>
                            {passwordStrength === 0 && 'Very Weak'}
                            {passwordStrength === 1 && 'Weak'}
                            {passwordStrength === 2 && 'Fair'}
                            {passwordStrength === 3 && 'Good'}
                            {passwordStrength === 4 && 'Strong'}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="form-group-advanced">
                      <label className="label">Confirm Password</label>
                      <div className="input-wrapper">
                        <Lock size={18} />
                        <input 
                          type="password" 
                          name="confirmPassword" 
                          placeholder="••••••" 
                          className="input-advanced" 
                          required 
                        />
                      </div>
                    </div>

                    <div className="form-checkbox">
                      <input type="checkbox" id="terms" required />
                      <label htmlFor="terms">
                        I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
                      </label>
                    </div>

                    <button 
                      type="submit" 
                      className="btn-submit-advanced" 
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="animate-spin" size={18} />
                          Creating Account...
                        </>
                      ) : (
                        <>
                          Create Account
                          <ArrowRight size={18} />
                        </>
                      )}
                    </button>

                    <div className="form-divider">
                      <span>or continue with</span>
                    </div>

                    <div className="social-buttons">
                      <button type="button" className="social-btn">
                        <span>Google</span>
                      </button>
                      <button type="button" className="social-btn">
                        <span>GitHub</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  <form onSubmit={handleLogin} className="auth-form">
                    <div className="form-group-advanced">
                      <label className="label">Email Address</label>
                      <div className="input-wrapper">
                        <Mail size={18} />
                        <input 
                          type="email" 
                          name="email" 
                          placeholder="john@example.com" 
                          className="input-advanced" 
                          required 
                        />
                      </div>
                    </div>

                    <div className="form-group-advanced">
                      <div className="label-row">
                        <label className="label">Password</label>
                        <a href="#" className="forgot-link">Forgot?</a>
                      </div>
                      <div className="input-wrapper">
                        <Lock size={18} />
                        <input 
                          type="password" 
                          name="password" 
                          placeholder="••••••" 
                          className="input-advanced" 
                          required 
                        />
                      </div>
                    </div>

                    <div className="form-checkbox">
                      <input type="checkbox" id="remember" />
                      <label htmlFor="remember">Remember me</label>
                    </div>

                    <button 
                      type="submit" 
                      className="btn-submit-advanced" 
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="animate-spin" size={18} />
                          Signing In...
                        </>
                      ) : (
                        <>
                          Sign In
                          <ArrowRight size={18} />
                        </>
                      )}
                    </button>

                    <div className="form-divider">
                      <span>or continue with</span>
                    </div>

                    <div className="social-buttons">
                      <button type="button" className="social-btn">
                        <span>Google</span>
                      </button>
                      <button type="button" className="social-btn">
                        <span>GitHub</span>
                      </button>
                    </div>

                    <div className="demo-info">
                      <p><strong>Demo Account:</strong> admin@example.com</p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Transform Your Cooking?</h2>
            <p>Join our community and unlock a world of culinary possibilities</p>
            <button 
              className="btn-cta-primary"
              onClick={() => setActiveTab('register')}
            >
              Get Started Now <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
