import { Link } from 'react-router-dom';
import NavMenu from './NavMenu';
import AuthButtons from './AuthButtons';

const Header = () => {
  return (
    <header>
      <div className="container header-container">
        <Link to="/" className="logo">Bare Glow</Link>
        <NavMenu />
        <AuthButtons />
      </div>
    </header>
  );
};

export default Header;
