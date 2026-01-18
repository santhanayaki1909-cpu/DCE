import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ userName, userRole, onClose }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { path: '/home', label: 'Home', icon: '🏠' },
    { path: '/inventory', label: 'Inventory', icon: '📦' },
    { path: '/menu-planning', label: 'Menu Planning', icon: '🍽️' },
    { path: '/alerts', label: 'Alerts', icon: '🚨' },
    { path: '/reports', label: 'Reports', icon: '📊' }
  ];

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('rememberMe');
    navigate('/');
  };

  const displayRole = userRole || 'Admin';
  const avatarLetter = displayRole.charAt(0).toUpperCase();

  return (
    <div className="sidebar">

      {/* ===== USER INFO ===== */}
      <div className="sidebar-header">
        <div className="sidebar-user-simple">
          <div className="sidebar-avatar-circle">
            {avatarLetter}
          </div>
          <div className="sidebar-user-role-text">
            {displayRole}
          </div>
        </div>
      </div>

      {/* ===== NAV ===== */}
      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={onClose}   // 🔥 CLOSE SIDEBAR ON MOBILE CLICK
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* ===== FOOTER ===== */}
      <div className="sidebar-footer">
        <button className="logout-button" onClick={handleLogout}>
          <span className="nav-icon">🚪</span>
          <span className="nav-label">Logout</span>
        </button>
      </div>

    </div>
  );
};

export default Sidebar;
