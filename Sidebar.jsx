import { NavLink } from 'react-router-dom';
import { useAuth } from '../features/auth/AuthContext';
import {
  LayoutDashboard,
  Calendar,
  Bell,
  Search,
  Briefcase,
  Bus,
  Percent,
  BookOpen,
  CalendarDays,
  UtensilsCrossed,
  ShieldCheck,
  LogOut,
  GraduationCap
} from 'lucide-react';
import './sidebar.css';

export default function Sidebar({ isOpen, toggleSidebar }) {
  const { user, logout } = useAuth();

  const menuItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Class Schedule', path: '/timetable', icon: Calendar },
    { name: 'Notifications', path: '/notifications', icon: Bell },
    { name: 'Lost & Found', path: '/lost-found', icon: Search },
    { name: 'Placements', path: '/placements', icon: Briefcase },
    { name: 'Bus Tracking', path: '/bus-tracking', icon: Bus },
    { name: 'Attendance', path: '/attendance', icon: Percent },
    { name: 'Study Notes', path: '/notes', icon: BookOpen },
    { name: 'Events', path: '/events', icon: CalendarDays },
    { name: 'Canteen Order', path: '/canteen', icon: UtensilsCrossed },
  ];

  // If user is admin, add Admin panel link
  if (user?.role === 'admin') {
    menuItems.push({ name: 'Admin Panel', path: '/admin', icon: ShieldCheck });
  }

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <GraduationCap size={28} className="logo-icon" />
          <span className="logo-text">Campus Companion</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={() => {
                if (window.innerWidth <= 768) {
                  toggleSidebar();
                }
              }}
            >
              <Icon size={20} className="link-icon" />
              <span className="link-text">{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="user-profile-summary">
          <div className="user-avatar">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div className="user-info">
            <div className="user-name">{user?.name || 'Student'}</div>
            <div className="user-reg">{user?.registerNo || 'Reg No'}</div>
          </div>
        </div>
        <button onClick={logout} className="sidebar-link btn-logout" style={{ width: '100%' }}>
          <LogOut size={20} className="link-icon" />
          <span className="link-text">Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
