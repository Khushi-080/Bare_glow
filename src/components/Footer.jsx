import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <div>
            <div className="footer-logo">Bare Glow</div>
            <p className="footer-tagline">Glow everyday, naturally.</p>
          </div>
          
          <div>
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/skincare">Skincare</Link></li>
              <li><Link to="/haircare">Haircare</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/review">Reviews</Link></li>
            </ul>
          </div>
          
          <div>
            <h4>Connect With Us</h4>
            <div className="social-icons">
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-pinterest"></i></a>
              <a href="#"><i className="fab fa-youtube"></i></a>
            </div>
          </div>
        </div>
        
        <div className="copyright">
          <p>© 2025 Bare Glow. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
