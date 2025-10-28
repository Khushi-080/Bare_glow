import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/Haircare.css";

const Haircare = () => {
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  const questions = [
    {
      question: "How does your scalp feel by the end of the day?",
      options: [
        { value: "dry", label: "Tight and flaky" },
        { value: "oily", label: "Greasy and heavy" },
        { value: "normal", label: "Comfortable and balanced" },
      ],
    },
    {
      question: "How often do you need to wash your hair?",
      options: [
        { value: "dry", label: "Every 3-4 days or less" },
        { value: "oily", label: "Daily or every other day" },
        { value: "normal", label: "Every 2-3 days" },
      ],
    },
    {
      question: "What's your main hair concern?",
      options: [
        { value: "dry", label: "Dryness and brittleness" },
        { value: "oily", label: "Excess oil and greasiness" },
        { value: "normal", label: "Maintaining balance" },
      ],
    },
  ];

  const recommendations = {
    dry: {
      title: "Dry Scalp",
      description: "Your scalp needs extra moisture and gentle care.",
      tips: [
        "Use a moisturizing shampoo with natural oils",
        "Apply a hydrating hair mask weekly",
        "Avoid hot water when washing your hair",
        "Use a leave-in conditioner",
      ],
    },
    oily: {
      title: "Oily Scalp",
      description: "Your scalp produces excess oil and needs balance.",
      tips: [
        "Use a clarifying shampoo 2-3 times a week",
        "Avoid heavy conditioners on the scalp",
        "Try dry shampoo between washes",
        "Use lukewarm or cool water for rinsing",
      ],
    },
    normal: {
      title: "Normal Scalp",
      description: "Your scalp is well-balanced. Maintain your routine!",
      tips: [
        "Use a gentle, sulfate-free shampoo",
        "Condition mid-length to ends",
        "Maintain a regular washing schedule",
        "Protect hair from heat styling",
      ],
    },
  };

  const handleAnswer = (value) => {
    const newAnswers = [...answers, value];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResult(newAnswers);
    }
  };

  const calculateResult = (finalAnswers) => {
    const counts = finalAnswers.reduce((acc, answer) => {
      acc[answer] = (acc[answer] || 0) + 1;
      return acc;
    }, {});

    const dominantType = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
    setResult(dominantType);
  };

  const resetQuiz = () => {
    setQuizStarted(false);
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
  };

  return (
    <div className="haircare-page">
      <Header />

      {/* Hero Section */}
      <section className="haircare-hero">
        <div className="hero-bg">
          <img src="https://i.pinimg.com/736x/6a/e5/42/6ae5423e3fcb93ba68f85a481f0c4abb.jpg" alt="Haircare Background" />
        </div>
        <div className="container hero-content">
          <h1>Healthy Hair Starts with Care</h1>
          <p>Discover routines, product guides, and expert tips for luscious locks every day.</p>
          <div className="hero-buttons">
            <a href="#routine" className="btn btn-primary">Explore Routines</a>
            <a href="#blogs" className="btn btn-secondary">Read Blogs</a>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="intro">
        <div className="container">
          <h2 className="section-title">Why Haircare Matters</h2>
          <div className="intro-content">
            <div>
              <p>Haircare is an essential part of self-expression and confidence. It's not about following trends, but about understanding your hair's unique needs and keeping it healthy. BeautyHub brings routines, reviews, and natural tips that adapt to your lifestyle.</p>
              <p>Whether you're dealing with dryness, damage, or just want to enhance your natural texture, we believe that everyone deserves to feel confident with their hair.</p>
            </div>
            <div className="intro-image">Haircare Products Collection</div>
          </div>
        </div>
      </section>

      {/* Quiz Section */}
      <section className="hair-types">
        <div className="container">
          <h2 className="section-title">Discover Your Scalp Type</h2>
          
          {!quizStarted && !result && (
            <div className="quiz-intro">
              <p className="quiz-description">Take our quick 3-question quiz to get personalized haircare recommendations tailored to your needs.</p>
              <div className="hair-quiz">
                <button onClick={() => setQuizStarted(true)} className="btn btn-primary">
                  Take Our Quiz to Know Your Scalp Type
                </button>
              </div>
            </div>
          )}

          {quizStarted && !result && (
            <div className="quiz-container">
              <div className="quiz-progress">
                <div className="progress-info">
                  <span>Question {currentQuestion + 1} of {questions.length}</span>
                  <span>{Math.round(((currentQuestion + 1) / questions.length) * 100)}% Complete</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                  />
                </div>
              </div>
              
              <div className="quiz-question">
                <h3>{questions[currentQuestion].question}</h3>
                <div className="quiz-options">
                  {questions[currentQuestion].options.map((option, index) => (
                    <button
                      key={index}
                      className="quiz-option"
                      onClick={() => handleAnswer(option.value)}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {result && (
            <div className="quiz-result">
              <div className="result-header">
                <div className="result-icon">✨</div>
                <h3>{recommendations[result].title}</h3>
                <p className="result-description">{recommendations[result].description}</p>
              </div>
              
              <div className="result-content">
                <h4>Recommended Routine:</h4>
                <ul className="routine-steps">
                  {recommendations[result].tips.map((tip, index) => (
                    <li key={index}>
                      <span className="number">{index + 1}</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
                <button onClick={resetQuiz} className="btn btn-secondary">
                  Take Quiz Again
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Routine Section */}
      <section className="routine" id="routine">
        <div className="container">
          <h2 className="section-title">Weekly Routine Breakdown</h2>
          <div className="routine-container">
            <div className="routine-card">
              <h3><i className="fas fa-shower"></i> Wash Day Routine</h3>
              <ul className="routine-steps">
                <li><span className="number">1</span> Pre-shampoo treatment - Protect and prepare</li>
                <li><span className="number">2</span> Shampoo - Cleanse scalp and roots</li>
                <li><span className="number">3</span> Conditioner - Detangle and moisturize</li>
                <li><span className="number">4</span> Treatment mask - Weekly deep conditioning</li>
                <li><span className="number">5</span> Leave-in products - Style and protect</li>
              </ul>
            </div>
            
            <div className="routine-card">
              <h3><i className="fas fa-calendar"></i> Maintenance Routine</h3>
              <ul className="routine-steps">
                <li><span className="number">1</span> Refresh styles - Revive between washes</li>
                <li><span className="number">2</span> Scalp care - Massage and treatments</li>
                <li><span className="number">3</span> Protective styling - Minimize damage</li>
                <li><span className="number">4</span> Night care - Silk protection</li>
                <li><span className="number">5</span> Trims - Regular maintenance</li>
              </ul>
            </div>
          </div>
          
          <div className="routine-cta">
            <p>Consistency is key — proper care creates long-term hair health.</p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="products">
        <div className="container">
          <h2 className="section-title">Haircare Essentials</h2>
          <div className="product-grid">
            <div className="product-card">
              <div className="product-image">Shampoos</div>
              <div className="product-content">
                <h3>Shampoos</h3>
                <p>Gentle cleansing for your scalp. Find the perfect shampoo for your hair type without stripping natural oils.</p>
              </div>
            </div>
            
            <div className="product-card">
              <div className="product-image">Conditioners</div>
              <div className="product-content">
                <h3>Conditioners</h3>
                <p>Lock in moisture. From lightweight formulas to rich masks, find your perfect hydration match.</p>
              </div>
            </div>
            
            <div className="product-card">
              <div className="product-image">Treatments</div>
              <div className="product-content">
                <h3>Hair Treatments</h3>
                <p>Targeted solutions for concerns. Deep conditioning and repair formulas for specific hair needs.</p>
              </div>
            </div>
            
            <div className="product-card">
              <div className="product-image">Styling</div>
              <div className="product-content">
                <h3>Styling Products</h3>
                <p>Style with protection. Essential for creating looks while minimizing damage and frizz.</p>
              </div>
            </div>
            
            <div className="product-card">
              <div className="product-image">Oils & Serums</div>
              <div className="product-content">
                <h3>Oils & Serums</h3>
                <p>Boost shine and health. Treatments to address specific concerns and enhance natural beauty.</p>
              </div>
            </div>
            
            <div className="product-card">
              <div className="product-image">Scalp Care</div>
              <div className="product-content">
                <h3>Scalp Care</h3>
                <p>Healthy scalp, healthy hair. Specialized formulas that address scalp concerns for better growth.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="blogs" id="blogs">
        <div className="container">
          <h2 className="section-title">From the Blog</h2>
          <div className="blog-grid">
            <div className="blog-card">
              <div className="blog-image">Hair Growth Journey</div>
              <div className="blog-content">
                <h3>5 Steps for Healthy Hair Growth</h3>
                <p>Learn the essential steps for achieving longer, stronger hair, from scalp care to protection.</p>
                <Link to="/extra-tips" className="read-more">Read More →</Link>
              </div>
            </div>
            
            <div className="blog-card">
              <div className="blog-image">Curly Hair Methods</div>
              <div className="blog-content">
                <h3>Curly Girl Method: Simplified</h3>
                <p>Discover how to enhance your natural curls with this beginner-friendly guide to the CGM.</p>
                <Link to="/extra-tips" className="read-more">Read More →</Link>
              </div>
            </div>
            
            <div className="blog-card">
              <div className="blog-image">Heat Protection</div>
              <div className="blog-content">
                <h3>The Truth About Heat Protection</h3>
                <p>Debunking myths and understanding what really works in protecting your hair from heat damage.</p>
                <Link to="/extra-tips" className="read-more">Read More →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="tips">
        <div className="container">
          <h2 className="section-title">Hair Tips You'll Love</h2>
          <div className="tips-grid">
            <div className="tip-card">
              <div className="tip-icon">💇</div>
              <p>Get regular trims every 6-8 weeks to prevent split ends and maintain healthy hair.</p>
            </div>
            
            <div className="tip-card">
              <div className="tip-icon">🌡</div>
              <p>Use heat protectant always before styling and try to limit heat tools to 2-3 times weekly.</p>
            </div>
            
            <div className="tip-card">
              <div className="tip-icon">🧴</div>
              <p>Focus shampoo on your scalp and conditioner on your ends for balanced cleansing and moisture.</p>
            </div>
            
            <div className="tip-card">
              <div className="tip-icon">🌙</div>
              <p>Sleep on a silk or satin pillowcase to reduce friction, prevent breakage and maintain moisture.</p>
            </div>
            
            <div className="tip-card">
              <div className="tip-icon">🥑</div>
              <p>DIY avocado + honey mask: Mash 1 ripe avocado with 2 tbsp honey for deep hydration.</p>
            </div>
            
            <div className="tip-card">
              <div className="tip-icon">💆</div>
              <p>Scalp massage for 5 minutes daily to stimulate blood flow and promote hair growth.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <h2>Join the BeautyHub Community</h2>
          <p>Want personalized haircare routines and exclusive product guides?</p>
          <div className="cta-buttons">
            <Link to="/signup" className="cta-btn">Create Account</Link>
            <Link to="/reviews" className="cta-btn">Read Reviews</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Haircare;
