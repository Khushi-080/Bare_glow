import { Link, useLocation } from 'react-router-dom';

const NavMenu = () => {
  const location = useLocation();
  
  const isActive = (path) => location.pathname === path;
  
  return (
    <ul className="nav-menu">
      <li>
        <Link to="/" style={isActive('/') ? { color: 'var(--pink)' } : {}}>
          Home
        </Link>
      </li>
      <li>
        <Link to="/skincare" style={isActive('/skincare') ? { color: 'var(--pink)' } : {}}>
          Skincare
        </Link>
      </li>
      <li>
        <Link to="/haircare" style={isActive('/haircare') ? { color: 'var(--pink)' } : {}}>
          Haircare
        </Link>
      </li>
      <li>
        <Link to="/about" style={isActive('/about') ? { color: 'var(--pink)' } : {}}>
          About
        </Link>
      </li>
      <li>
        <Link to="/review" style={isActive('/review') ? { color: 'var(--pink)' } : {}}>
          Reviews
        </Link>
      </li>
      <li>
        <Link to="/extra-tips" style={isActive('/extra-tips') ? { color: 'var(--pink)' } : {}}>
          Extra Tips
        </Link>
      </li>
    </ul>
  );
};

export default NavMenu;