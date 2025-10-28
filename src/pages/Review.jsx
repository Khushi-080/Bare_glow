import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Button from '../components/Button';
import '../styles/base.css';
import '../styles/Review.css';

const Review = () => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    review: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Review submitted:', { ...formData, rating });
    // Reset form
    setFormData({ name: '', review: '' });
    setRating(0);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const reviews = [
    {
      name: "Sarah Johnson",
      rating: 5,
      date: "2 days ago",
      text: "Bare Glow completely transformed my skincare routine! The personalized recommendations were spot-on and my skin has never looked better."
    },
    {
      name: "Emily Chen",
      rating: 5,
      date: "1 week ago",
      text: "The quiz helped me understand my skin type better. I love all the natural product recommendations and the detailed routines."
    },
    {
      name: "Maria Garcia",
      rating: 4,
      date: "2 weeks ago",
      text: "Great resource for skincare and haircare tips! The guides are easy to follow and really effective. Highly recommend!"
    },
    {
      name: "Jessica Williams",
      rating: 5,
      date: "3 weeks ago",
      text: "I've tried so many products over the years, but Bare Glow's recommendations finally gave me the results I was looking for. My skin is glowing!"
    }
  ];

  return (
    <>
      <Header />
      
      <section className="review-hero">
        <div className="container">
          <h1>Customer Reviews</h1>
          <p>See what others are saying about their Bare Glow experience</p>
        </div>
      </section>

      <section className="review-form-section">
        <div className="container">
          <h2 className="section-title">Share Your Experience</h2>
          
          <div className="review-form-container">
            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="rating-input">
                {[1, 2, 3, 4, 5].map((star) => (
                  <i
                    key={star}
                    className={`fas fa-star star ${star <= (hoverRating || rating) ? 'active' : ''}`}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                  ></i>
                ))}
              </div>

              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Jane Doe"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="review">Your Review</label>
                <textarea
                  id="review"
                  name="review"
                  value={formData.review}
                  onChange={handleChange}
                  placeholder="Tell us about your experience with Bare Glow..."
                  rows={5}
                  style={{
                    padding: '12px 16px',
                    border: '2px solid var(--beige)',
                    borderRadius: '12px',
                    fontFamily: 'Montserrat, sans-serif',
                    fontSize: '1rem',
                    resize: 'vertical'
                  }}
                  required
                />
              </div>

              <Button type="submit">Submit Review</Button>
            </form>
          </div>
        </div>
      </section>

      <section className="reviews-list">
        <div className="container">
          <h2 className="section-title">What Our Customers Say</h2>
          
          <div className="reviews-grid">
            {reviews.map((review, index) => (
              <div key={index} className="review-card">
                <div className="review-header">
                  <span className="reviewer-name">{review.name}</span>
                  <span className="review-rating">
                    {'★'.repeat(review.rating)}
                  </span>
                </div>
                <div className="review-date">{review.date}</div>
                <p className="review-text">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Review;

