import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import ThemeToggle from './ThemeToggle';
import { FiLogOut, FiList } from 'react-icons/fi';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const handleLogout = async () => {
    await logout();
    addToast('Logged out successfully', 'success');
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to={user ? '/dashboard' : '/'} className="navbar-brand">
          <FiList className="navbar-logo" />
          <span>TaskFlow</span>
        </Link>

        <div className="navbar-right">
          <ThemeToggle />
          {user ? (
            <>
              <span className="navbar-user">{user.name}</span>
              <button className="btn-icon" onClick={handleLogout} title="Logout">
                <FiLogOut />
              </button>
            </>
          ) : (
            <div className="navbar-auth">
              <Link to="/login" className="btn btn-ghost">Login</Link>
              <Link to="/register" className="btn btn-primary">Register</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
