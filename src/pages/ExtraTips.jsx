import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/base.css';
import '../styles/ExtraTips.css';

const ExtraTips = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const tips = [
    {
      category: "Skincare",
      icon: "✨",
      title: "Sunscreen is Essential",
      description: "Always apply SPF 30+ sunscreen daily, even on cloudy days. UV damage is the leading cause of premature aging."
    },
    {
      category: "Skincare",
      icon: "💧",
      title: "Double Cleanse at Night",
      description: "Remove makeup with an oil-based cleanser first, then follow with your regular cleanser for deeply clean skin."
    },
    {
      category: "Skincare",
      icon: "🌙",
      title: "Night is for Repair",
      description: "Use retinol or vitamin C serums at night when skin naturally repairs itself. Start slow to avoid irritation."
    },
    {
      category: "Haircare",
      icon: "💆",
      title: "Scalp Massage Benefits",
      description: "Massage your scalp for 5 minutes daily to improve blood circulation and promote healthier hair growth."
    },
    {
      category: "Haircare",
      icon: "🌡️",
      title: "Cool Water Rinse",
      description: "Rinse hair with cool water after conditioning to seal the cuticle and add extra shine."
    },
    {
      category: "Haircare",
      icon: "🛏️",
      title: "Silk Pillowcase",
      description: "Sleep on a silk pillowcase to reduce friction, prevent frizz, and minimize hair breakage."
    },
    {
      category: "Lifestyle",
      icon: "💤",
      title: "Beauty Sleep is Real",
      description: "Get 7-9 hours of quality sleep. Your skin repairs and regenerates most effectively during sleep."
    },
    {
      category: "Lifestyle",
      icon: "💦",
      title: "Hydration is Key",
      description: "Drink at least 8 glasses of water daily. Hydrated skin looks plumper, more radiant, and healthier."
    },
    {
      category: "Lifestyle",
      icon: "🥗",
      title: "Eat for Beauty",
      description: "Include foods rich in omega-3s, vitamins A, C, E, and antioxidants for glowing skin and strong hair."
    },
    {
      category: "Skincare",
      icon: "👁️",
      title: "Eye Cream Matters",
      description: "The eye area is delicate and ages faster. Use a dedicated eye cream to prevent fine lines and dark circles."
    },
    {
      category: "Skincare",
      icon: "🧊",
      title: "Ice Therapy",
      description: "Apply ice cubes wrapped in cloth to reduce puffiness, tighten pores, and improve blood circulation."
    },
    {
      category: "Haircare",
      icon: "🔥",
      title: "Heat Protection Always",
      description: "Never use heat styling tools without a heat protectant spray. Aim for 300-350°F maximum temperature."
    },
    {
      category: "Lifestyle",
      icon: "🧘",
      title: "Stress Management",
      description: "Practice stress-reducing activities like yoga or meditation. Stress shows on your skin and hair."
    },
    {
      category: "Skincare",
      icon: "🍯",
      title: "Natural Face Masks",
      description: "Try honey and yogurt masks for hydration, or oatmeal for soothing irritated skin. DIY can be effective!"
    },
    {
      category: "Haircare",
      icon: "✂️",
      title: "Regular Trims",
      description: "Trim your hair every 8-12 weeks to prevent split ends from traveling up the hair shaft."
    }
  ];

  const filteredTips = tips.filter(tip => 
    tip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tip.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tip.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Header />
      
      <section className="tips-hero">
        <div className="container">
          <h1>Extra Beauty Tips</h1>
          <p>Expert advice for your skincare, haircare, and lifestyle</p>
        </div>
      </section>

      <section className="tips-search-section">
        <div className="container">
          <div className="search-container">
            <i className="fas fa-search search-icon"></i>
            <input
              type="text"
              className="search-input"
              placeholder="Search tips by keyword, category, or topic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          {searchQuery && (
            <p className="search-results-count">
              Found {filteredTips.length} tip{filteredTips.length !== 1 ? 's' : ''}
            </p>
          )}
        </div>
      </section>

      <section className="tips-content">
        <div className="container">
          <div className="tips-grid">
            {filteredTips.map((tip, index) => (
              <div key={index} className="tip-card">
                <div className="tip-icon">{tip.icon}</div>
                <span className="tip-category">{tip.category}</span>
                <h3>{tip.title}</h3>
                <p>{tip.description}</p>
              </div>
            ))}
          </div>
          
          {filteredTips.length === 0 && (
            <div className="no-results">
              <i className="fas fa-search" style={{ fontSize: '3rem', color: 'var(--light-text)', marginBottom: '20px' }}></i>
              <p>No tips found matching "{searchQuery}"</p>
              <p style={{ color: 'var(--light-text)', marginTop: '10px' }}>Try searching for skincare, haircare, or lifestyle tips</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default ExtraTips;
