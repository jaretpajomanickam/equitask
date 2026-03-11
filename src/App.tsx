import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { EquitaskProvider } from './context/EquitaskContext';

// Layout
import { Layout } from './components/layout/Layout';

// Pages
import { LandingPage } from './pages/LandingPage';
import { SignInPage } from './pages/SignInPage';
import { Dashboard } from './pages/Dashboard';
import { ScrumBoard } from './pages/ScrumBoard';
import { MemberOverview } from './pages/MemberOverview';
import { Analytics } from './pages/Analytics';
import { Settings } from './pages/Settings';

function App() {
  return (
    <Router>
      <EquitaskProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/landing" element={<LandingPage />} />
          <Route path="/signin" element={<SignInPage />} />

          {/* Protected Application Routes (Mocked) */}
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/board" element={<ScrumBoard />} />
            <Route path="/members" element={<MemberOverview />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<Settings />} />
          </Route>

          {/* Fallback routing */}
          <Route path="*" element={<Navigate to="/landing" replace />} />
        </Routes>
      </EquitaskProvider>
    </Router>
  );
}

export default App;
