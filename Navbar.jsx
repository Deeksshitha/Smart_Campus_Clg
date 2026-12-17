import { useState, useEffect } from 'react';
import { Menu, Bell, Search, GraduationCap } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '../features/auth/AuthContext';
import api from '../lib/api';
import './navbar.css';

export default function Navbar({ toggleSidebar, onSearch }) {
  const { user } = useAuth();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const fetchUnreadCount = async () => {
      try {
        const res = await api.get('/notifications/unread/count');
        setUnreadCount(res.data.count);
      } catch (err) {
        console.error('Failed to fetch unread notification count:', err);
      }
    };

    if (user) {
      fetchUnreadCount();
      // Polling or Socket.io handles real-time updates later.
    }
  }, [user]);

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button onClick={toggleSidebar} className="btn btn-ghost btn-icon sidebar-toggle" aria-label="Toggle navigation">
          <Menu size={22} />
        </button>
        <div className="navbar-brand-mobile">
          <GraduationCap size={24} className="logo-icon" />
          <span className="logo-text">Campus</span>
        </div>
        <div className="navbar-search">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search campus features, resources..."
            className="search-input"
            onChange={(e) => onSearch && onSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="navbar-right">
        <ThemeToggle />
        <a href="/notifications" className="btn btn-secondary btn-icon relative-badge" aria-label="View notifications">
          <Bell size={20} className="text-secondary" />
          {unreadCount > 0 && (
            <span className="badge-count animate-pulse">{unreadCount}</span>
          )}
        </a>
        <div className="navbar-user">
          <div className="navbar-avatar">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <span className="navbar-username">{user?.name?.split(' ')[0] || 'User'}</span>
        </div>
      </div>
    </header>
  );
}
