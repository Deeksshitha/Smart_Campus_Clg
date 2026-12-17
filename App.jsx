import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';

// Auth Components
import LoginPage from './features/auth/LoginPage';
import SignupPage from './features/auth/SignupPage';
import ProtectedRoute from './features/auth/ProtectedRoute';

// Layout Components
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

// Page Placeholders for other Modules
const PlaceholderPage = ({ title, icon, phase }) => (
  <div className="animate-fade-in">
    <div className="page-header">
      <h1 className="page-title">{title}</h1>
      <p className="page-subtitle">Part of the Smart Campus Companion system</p>
    </div>
    <div className="glass-card" style={{ padding: 'var(--space-8)', textAlign: 'center', marginTop: 'var(--space-8)' }}>
      <div className="empty-state-icon" style={{ margin: '0 auto var(--space-6) auto' }}>
        {icon}
      </div>
      <h2 className="empty-state-title">{title} Module</h2>
      <p className="empty-state-desc" style={{ margin: '0 auto var(--space-4) auto' }}>
        This module is currently being finalized. It will be fully functional in {phase} of the implementation plan.
      </p>
      <div className="badge badge-primary">Coming Soon</div>
    </div>
  </div>
);

// We will replace these placeholders as we build out the modules in later phases.
const TimetablePlaceholder = () => <PlaceholderPage title="Class Schedule" phase="Phase 2" icon="📅" />;
const NotificationsPlaceholder = () => <PlaceholderPage title="Notifications Hub" phase="Phase 2" icon="🔔" />;
const LostFoundPlaceholder = () => <PlaceholderPage title="Lost & Found Feed" phase="Phase 3" icon="🔍" />;
const PlacementsPlaceholder = () => <PlaceholderPage title="Placement Drive updates" phase="Phase 3" icon="💼" />;
const BusTrackingPlaceholder = () => <PlaceholderPage title="Live Bus Tracking" phase="Phase 4" icon="🚌" />;
const AttendancePlaceholder = () => <PlaceholderPage title="Attendance Tracker" phase="Phase 3" icon="📊" />;
const NotesPlaceholder = () => <PlaceholderPage title="Study Materials & Notes" phase="Phase 4" icon="📚" />;
const EventsPlaceholder = () => <PlaceholderPage title="Campus Events" phase="Phase 4" icon="🏆" />;
const CanteenPlaceholder = () => <PlaceholderPage title="Canteen Pre-Order Menu" phase="Phase 4" icon="🍽️" />;
const AdminPlaceholder = () => <PlaceholderPage title="Admin Panel" phase="Phase 5" icon="🛡️" />;

// Let's make a dashboard placeholder as well for now
const DashboardPage = () => (
  <div className="animate-fade-in">
    <div className="page-header">
      <h1 className="page-title">Welcome to Smart Campus</h1>
      <p className="page-subtitle">Your personalized campus dashboard</p>
    </div>
    <div className="grid-3 stagger-children">
      <div className="glass-card" style={{ padding: 'var(--space-6)' }}>
        <h3 className="section-title">Schedule</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Today's classes will appear here once Timetable module is live.</p>
      </div>
      <div className="glass-card" style={{ padding: 'var(--space-6)' }}>
        <h3 className="section-title">Notifications</h3>
        <p style={{ color: 'var(--text-secondary)' }}>No new alerts. All real-time updates will show here.</p>
      </div>
      <div className="glass-card" style={{ padding: 'var(--space-6)' }}>
        <h3 className="section-title">Live Tracking</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Track your transit routes and arrival ETAs in real-time.</p>
      </div>
    </div>
  </div>
);

// Master Layout for authenticated pages
function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="app-layout">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      <div className={`app-main ${sidebarOpen ? '' : 'sidebar-collapsed'}`}>
        <Navbar toggleSidebar={toggleSidebar} />
        <main className="app-content">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/timetable" element={<TimetablePlaceholder />} />
            <Route path="/notifications" element={<NotificationsPlaceholder />} />
            <Route path="/lost-found" element={<LostFoundPlaceholder />} />
            <Route path="/placements" element={<PlacementsPlaceholder />} />
            <Route path="/bus-tracking" element={<BusTrackingPlaceholder />} />
            <Route path="/attendance" element={<AttendancePlaceholder />} />
            <Route path="/notes" element={<NotesPlaceholder />} />
            <Route path="/events" element={<EventsPlaceholder />} />
            <Route path="/canteen" element={<CanteenPlaceholder />} />
            <Route path="/admin" element={<AdminPlaceholder />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Protected Application Routes */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}
