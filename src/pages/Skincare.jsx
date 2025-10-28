import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Button from '../components/Button';
import '../styles/base.css';
import '../styles/Skincare.css';

const Skincare = () => {
  return (
    <>
      <Header />
      
      <section className="skincare-hero">
        <div className="container">
          <h1>Skincare Guide</h1>
          <p>Everything you need to know about taking care of your skin</p>
        </div>
      </section>

      <section className="routine-section">
        <div className="container">
          <h2 className="section-title">Daily Skincare Routine</h2>
          <div className="routine-grid">
            <div className="routine-card">
              <div className="routine-icon">
                <i className="fas fa-sun"></i>
              </div>
              <h3>Morning Routine</h3>
              <ul>
                <li>Gentle Cleanser</li>
                <li>Toner</li>
                <li>Vitamin C Serum</li>
                <li>Moisturizer</li>
                <li>Sunscreen (SPF 30+)</li>
              </ul>
            </div>

            <div className="routine-card">
              <div className="routine-icon">
                <i className="fas fa-moon"></i>
              </div>
              <h3>Evening Routine</h3>
              <ul>
                <li>Oil Cleanser / Makeup Remover</li>
                <li>Gentle Cleanser</li>
                <li>Toner</li>
                <li>Treatment Serum</li>
                <li>Night Cream</li>
              </ul>
            </div>

            <div className="routine-card">
              <div className="routine-icon">
                <i className="fas fa-calendar-week"></i>
              </div>
              <h3>Weekly Treatments</h3>
              <ul>
                <li>Exfoliation (2-3x/week)</li>
                <li>Face Mask (1-2x/week)</li>
                <li>Deep Hydration Treatment</li>
                <li>Facial Massage</li>
                <li>Extra TLC for problem areas</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="tips-section">
        <div className="container">
          <h2 className="section-title">Skincare Tips & Best Practices</h2>
          <div className="tips-grid">
            <div className="tip-card">
              <div className="tip-icon">
                <i className="fas fa-hand-sparkles"></i>
              </div>
              <div className="tip-content">
                <h3>Always Cleanse Twice</h3>
                <p>Double cleansing ensures all makeup, sunscreen, and impurities are removed without stripping your skin.</p>
              </div>
            </div>

            <div className="tip-card">
              <div className="tip-icon">
                <i className="fas fa-sun-plant-wilt"></i>
              </div>
              <div className="tip-content">
                <h3>Never Skip Sunscreen</h3>
                <p>Sun protection is the single most important anti-aging step. Apply daily, even on cloudy days.</p>
              </div>
            </div>

            <div className="tip-card">
              <div className="tip-icon">
                <i className="fas fa-droplet"></i>
              </div>
              <div className="tip-content">
                <h3>Stay Hydrated</h3>
                <p>Drink plenty of water and use hydrating products to keep your skin plump and healthy from inside out.</p>
              </div>
            </div>

            <div className="tip-card">
              <div className="tip-icon">
                <i className="fas fa-clock"></i>
              </div>
              <div className="tip-content">
                <h3>Be Patient & Consistent</h3>
                <p>Skincare results take time. Stick with your routine for at least 6-8 weeks before making changes.</p>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <Link to="/hairquiz">
              <Button>Take the Skin Type Quiz</Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Skincare;
