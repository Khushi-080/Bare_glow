import { Link } from 'react-router-dom';

const AuthButtons = () => {
  return (
    <div className="auth-buttons">
      <Link to="/login">Sign In</Link>
      <Link to="/signup" className="signup-btn">Sign Up</Link>
    </div>
  );
};

export default AuthButtons;
