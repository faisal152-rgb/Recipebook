import { Link } from 'wouter';
import { ChefHat, Users, Zap, Heart, Award, ArrowRight } from 'lucide-react';
import '../styles/about.css';

export default function About() {
  // Static content for About page
  const features = [
    {
      icon: <ChefHat size={32} />,
      title: 'Recipe Library',
      description: 'Access thousands of recipes from cuisines around the world'
    },
    {
      icon: <Users size={32} />,
      title: 'Community',
      description: 'Connect with food enthusiasts and share your creations'
    },
    {
      icon: <Zap size={32} />,
      title: 'AI-Powered',
      description: 'Smart ingredient matching and personalized recommendations'
    },
    {
      icon: <Heart size={32} />,
      title: 'Save & Organize',
      description: 'Create collections and save your favorite recipes'
    }
  ];

  return (
    <div>
      {/* Mission Section */}
      <section className="container" style={{ marginBottom: '4rem', marginTop: '3rem' }}>
        <div className="flex items-center gap-8 flex-col lg:flex-row" style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ flex: 1 }}>
            <span className="badge badge-secondary" style={{ marginBottom: '1rem' }}>Our Mission</span>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
              Making Cooking Accessible to Everyone
            </h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: '1.8' }}>
              We believe that cooking should be enjoyable, accessible, and inspiring. Our platform brings together food enthusiasts from around the world to share recipes, techniques, and culinary stories. Whether you're a seasoned chef or just starting your cooking journey, Smart Recipe Book is your companion in the kitchen.
            </p>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.8' }}>
              With our AI-powered features and vibrant community, discovering your next favorite recipe has never been easier.
            </p>
          </div>
          <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
            <div className="card" style={{ padding: '2rem', maxWidth: '400px', width: '100%', textAlign: 'center' }}>
              <div style={{ background: 'var(--primary)', color: 'white', padding: '2rem', borderRadius: '50%', width: '120px', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                <ChefHat size={60} />
              </div>
              <h3 style={{ marginBottom: '1rem' }}>Join Our Community</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                Be part of a global community of food lovers
              </p>
              <Link href="/join-community">
                <button className="btn btn-primary btn-lg" style={{ borderRadius: '99px', width: '100%' }}>
                  Get Started
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      
      {/* Features Section */}
      <section className="container" style={{ marginBottom: '4rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ marginBottom: '1rem' }}>Why Choose Smart Recipe Book?</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
            Discover the features that make us the ultimate recipe platform
          </p>
        </div>

        <div className="grid grid-4">
          {features.map((feature, idx) => (
            <div key={idx} className="card" style={{ padding: '2rem', textAlign: 'center' }}>
              <div style={{ color: 'var(--primary)', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                {feature.icon}
              </div>
              <h3 style={{ marginBottom: '0.5rem' }}>{feature.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      
      {/* Values Section */}
      <section className="container" style={{ marginBottom: '4rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ marginBottom: '1rem' }}>Our Values</h2>
        </div>

        <div className="grid grid-3">
          <div className="card" style={{ padding: '2rem' }}>
            <div style={{ background: '#ecfdf5', padding: '1rem', borderRadius: '8px', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
              <Award size={32} color="var(--primary)" />
            </div>
            <h3 style={{ marginBottom: '0.5rem' }}>Quality</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              We ensure every recipe is tested and verified for quality and accuracy
            </p>
          </div>

          <div className="card" style={{ padding: '2rem' }}>
            <div style={{ background: '#fef3c7', padding: '1rem', borderRadius: '8px', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
              <Users size={32} color="var(--secondary)" />
            </div>
            <h3 style={{ marginBottom: '0.5rem' }}>Community</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              We foster a supportive community where everyone's voice is heard and valued
            </p>
          </div>

          <div className="card" style={{ padding: '2rem' }}>
            <div style={{ background: '#fce7f3', padding: '1rem', borderRadius: '8px', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
              <Zap size={32} color="var(--secondary)" />
            </div>
            <h3 style={{ marginBottom: '0.5rem' }}>Innovation</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              We continuously innovate to bring cutting-edge features to our platform
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '4rem 0', marginBottom: '2rem' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ marginBottom: '1rem', color: 'white' }}>Ready to Start Cooking?</h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '2rem', opacity: 0.9 }}>
            Join thousands of food enthusiasts and discover your next favorite recipe
          </p>
          <button className="btn btn-outline btn-lg" style={{ borderRadius: '99px', color: 'white', borderColor: 'white' }}>
            Join Now <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
          </button>
        </div>
      </section>

      {/* Contact Section */}
      <section className="container" style={{ marginBottom: '4rem' }}>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ marginBottom: '1rem' }}>Get in Touch</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.1rem' }}>
            Have questions or feedback? We'd love to hear from you!
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary btn-lg" style={{ borderRadius: '99px' }}>
              Contact Us
            </button>
            <button className="btn btn-outline btn-lg" style={{ borderRadius: '99px' }}>
              Follow on Social
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
