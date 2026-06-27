import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { SectionView } from './pages/SectionView';
import { Profile } from './pages/Profile';
import { ReviewTest } from './pages/ReviewTest';
import { AdminPanel } from './pages/AdminPanel';

// Component για προστασία των σελίδων (αν δεν είναι συνδεδεμένος, τον πετάει στο /login)
const ProtectedRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
};

// Ένα μικρό wrapper για να πιάνουμε το ID της ενότητας από το URL
const SectionWrapper: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  return <SectionView sectionId={Number(id)} onBack={() => navigate('/dashboard')} />;
};

const NavigationLayout: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#f4f7f6' }}>
      {/* Κοινό Navbar */}
      <nav style={{ background: '#1a202c', color: 'white', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
        <span 
          style={{ fontWeight: 'bold', fontSize: '1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
          onClick={() => navigate('/dashboard')}
        >
          📍 Famagusta: History, Culture & Heritage
        </span>
        {user && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <span style={{ fontSize: '0.95rem', color: '#cbd5e0' }}> Γεια σου, <strong>{user.name}</strong></span>
          {user.role === 'ADMIN' && (
            <button
              onClick={() => navigate('/admin')}
              style={{ padding: '8px 16px', background: '#d69e2e', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
            >
               Admin
            </button>
          )}
          <button 
            onClick={() => { logout(); navigate('/'); }} 
            style={{ padding: '8px 16px', background: '#e53e3e', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            Αποσύνδεση
          </button>
        </div>
      )}
      </nav>

      {/* Εδώ εμφανίζεται η εκάστοτε σελίδα */}
      <div style={{ flexGrow: 1, paddingBottom: '40px' }}>
        {children}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <div style={{ fontFamily: '"Segoe UI", Roboto, sans-serif', margin: 0, padding: 0 }}>
      <Router>
        <Routes>
          {/* Δημόσιες Σελίδες */}
          <Route path="/" element={<HomeWrapper />} />
          <Route path="/login" element={<LoginWrapper />} />

          {/* Προστατευμένες Σελίδες (Μόνο για συνδεδεμένους) */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <NavigationLayout>
                <DashboardWrapper />
              </NavigationLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/section/:id" element={
            <ProtectedRoute>
              <NavigationLayout>
                <SectionWrapper />
              </NavigationLayout>
            </ProtectedRoute>
          } />

          <Route path="/stats" element={
            <ProtectedRoute>
              <NavigationLayout>
                <ProfileWrapper />
              </NavigationLayout>
            </ProtectedRoute>
          } />

          <Route path="/admin" element={
            <ProtectedRoute>
              <NavigationLayout>
                <AdminPanelWrapper />
              </NavigationLayout>
            </ProtectedRoute>
          } />

          <Route path="/review/:testNumber" element={
          <ProtectedRoute>
            <NavigationLayout>
              <ReviewTestWrapper />
            </NavigationLayout>
          </ProtectedRoute>
        } />

          {/* Fallback για οποιοδήποτε λάθος URL */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </div>
  );
}

// Μικρά βοηθητικά wrappers για καθαρό κώδικα και σωστά redirects/navigation
const HomeWrapper = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  if (user) return <Navigate to="/dashboard" replace />;
  return <Home onEnter={() => navigate('/login')} onViewFeatures={() => {}} />;
};

const LoginWrapper = () => {
  const { user } = useAuth();
  if (user) return <Navigate to="/dashboard" replace />;
  return <Login />;
};

const DashboardWrapper = () => {
  const navigate = useNavigate();
  return (
    <Dashboard 
      onSelectSection={(id) => navigate(`/section/${id}`)} 
      onViewStats={() => navigate('/stats')}
      onSelectReview={(testNumber) => navigate(`/review/${testNumber}`)}
    />
  );
};

const ReviewTestWrapper = () => {
  const { testNumber } = useParams<{ testNumber: string }>();
  const navigate = useNavigate();
  return <ReviewTest testNumber={Number(testNumber)} onBack={() => navigate('/dashboard')} />;
};

const ProfileWrapper = () => {
  const navigate = useNavigate();
  return <Profile onBack={() => navigate('/dashboard')} />;
};

const AdminPanelWrapper = () => {
  const navigate = useNavigate();
  return <AdminPanel onBack={() => navigate('/dashboard')} />;
};