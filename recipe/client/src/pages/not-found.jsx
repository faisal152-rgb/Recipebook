import { useLocation } from 'wouter';
import { AlertCircle, Home, Search, ChefHat, ArrowLeft } from 'lucide-react';
import '../styles/not-found.css';

export default function NotFound() {
  const [, setLocation] = useLocation();

  const handleGoHome = () => {
    setLocation('/');
  };

  const handleGoBack = () => {
    window.history.back();
  };

  const suggestedLinks = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Explore Recipes', path: '/explore', icon: Search },
    { label: 'Join Community', path: '/join-community', icon: ChefHat },
  ];

  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <div className="not-found-header">
          <div className="error-code">404</div>
          <h1 className="error-title">Page Not Found</h1>
          <p className="error-subtitle">
            Oops! The page you're looking for doesn't exist or has been moved.
          </p>
        </div>

        <div className="error-icon">
          <AlertCircle size={64} />
        </div>

        <div className="error-actions">
          <button 
            onClick={handleGoBack}
            className="btn btn-outline"
            style={{ borderRadius: '99px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
          <button 
            onClick={handleGoHome}
            className="btn btn-primary"
            style={{ borderRadius: '99px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <Home size={18} />
            Back to Home
          </button>
        </div>

        <div className="suggested-links">
          <h3>Suggested Pages</h3>
          <div className="links-grid">
            {suggestedLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => setLocation(link.path)}
                className="suggested-link"
              >
                <link.icon size={24} />
                <span>{link.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="error-info">
          <p>
            If you believe this is an error, please <a href="mailto:support@smartrecipe.com">contact support</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
