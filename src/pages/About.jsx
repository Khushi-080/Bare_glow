import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/base.css';

const About = () => {
  return (
    <>
      <Header />
      
      <section style={{ background: 'linear-gradient(135deg, var(--beige), var(--cream))' }}>
        <div className="container">
          <h1 className="section-title">About Bare Glow</h1>
          <p style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto', fontSize: '1.2rem' }}>
            Your trusted companion for natural beauty and personalized skincare
          </p>
        </div>
      </section>

      <section style={{ background: 'var(--white)' }}>
        <div className="container">
          <h2 className="section-title">Our Mission</h2>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', textAlign: 'center' }}>
              At Bare Glow, we believe that everyone deserves to feel confident in their natural beauty. 
              Our mission is to provide personalized, science-backed skincare and haircare guidance that 
              empowers you to make informed decisions about your beauty routine.
            </p>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', textAlign: 'center', marginTop: '20px' }}>
              We focus on natural ingredients, sustainable practices, and routines that work with your 
              unique skin and hair type, not against it.
            </p>
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--cream)' }}>
        <div className="container">
          <h2 className="section-title">Our Values</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', padding: '30px', background: 'var(--white)', borderRadius: '20px' }}>
              <div style={{ fontSize: '3rem', color: 'var(--pink)', marginBottom: '15px' }}>
                <i className="fas fa-leaf"></i>
              </div>
              <h3>Natural First</h3>
              <p>We prioritize natural, sustainable ingredients that are kind to your skin and the planet.</p>
            </div>

            <div style={{ textAlign: 'center', padding: '30px', background: 'var(--white)', borderRadius: '20px' }}>
              <div style={{ fontSize: '3rem', color: 'var(--lavender)', marginBottom: '15px' }}>
                <i className="fas fa-flask"></i>
              </div>
              <h3>Science-Backed</h3>
              <p>Our recommendations are based on dermatological research and proven skincare science.</p>
            </div>

            <div style={{ textAlign: 'center', padding: '30px', background: 'var(--white)', borderRadius: '20px' }}>
              <div style={{ fontSize: '3rem', color: 'var(--peach)', marginBottom: '15px' }}>
                <i className="fas fa-users"></i>
              </div>
              <h3>Personalized</h3>
              <p>Every skin type is unique. We provide customized routines tailored to your specific needs.</p>
            </div>

            <div style={{ textAlign: 'center', padding: '30px', background: 'var(--white)', borderRadius: '20px' }}>
              <div style={{ fontSize: '3rem', color: 'var(--pink)', marginBottom: '15px' }}>
                <i className="fas fa-heart"></i>
              </div>
              <h3>Community</h3>
              <p>Join thousands of others on their journey to healthier, happier skin and hair.</p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--white)' }}>
        <div className="container">
          <h2 className="section-title">Our Story</h2>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', textAlign: 'center' }}>
              Bare Glow was born from a simple idea: skincare and haircare shouldn't be complicated. 
              After years of trying countless products and following generic advice, our founders realized 
              that what works for one person doesn't work for everyone.
            </p>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', textAlign: 'center', marginTop: '20px' }}>
              That's why we created a platform that helps you understand your unique beauty needs and 
              provides personalized recommendations based on your skin type, concerns, and lifestyle. 
              Today, we're proud to help thousands of people discover their natural glow.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default About;
