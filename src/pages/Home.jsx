
               import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Button from '../components/Button';
import '../styles/base.css';
import '../styles/Home.css';

const Home = () => {
  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Discover Your Natural Glow</h1>
          <p>Personalized skincare and haircare routines tailored just for you. Take our quiz to get started on your beauty journey.</p>
          <div className="hero-buttons">
            <Link to="/hairquiz">
              <Button>Take the Quiz</Button>
            </Link>
            <Link to="/skincare">
              <Button variant="secondary">Explore Products</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose Bare Glow</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-leaf"></i>
              </div>
              <h3>Natural Ingredients</h3>
              <p>All our recommendations focus on natural, sustainable beauty solutions.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-user-check"></i>
              </div>
              <h3>Personalized Care</h3>
              <p>Get customized routines based on your unique skin and hair type.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-heart"></i>
              </div>
              <h3>Expert Guidance</h3>
              <p>Access professional beauty tips and routines from certified experts.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories">
        <div className="container">
          <h2 className="section-title">Explore Our Guides</h2>
          <div className="categories-grid">
            <Link to="/skincare" className="category-card">
              <div className="category-icon" style={{ color: 'var(--pink)' }}>
                <i className="fas fa-spa"></i>
              </div>
              <h3>Skincare</h3>
              <p>Discover the perfect skincare routine for your skin type</p>
            </Link>
            <Link to="/haircare" className="category-card">
              <div className="category-icon" style={{ color: 'var(--lavender)' }}>
                <i className="fas fa-cut"></i>
              </div>
              <h3>Haircare</h3>
              <p>Learn how to care for your unique hair texture and concerns</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <h2>Ready to Transform Your Beauty Routine?</h2>
          <p>Join thousands of others who have discovered their perfect skincare and haircare routines with Bare Glow.</p>
          <Link to="/signup">
            <Button>Get Started Free</Button>
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;
